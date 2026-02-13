/**
 * Review Queue Manager
 * Manages pending AI responses in localStorage for Admin review.
 */
const ReviewQueue = {
    storageKey: 'skatenow_review_queue',

    /**
     * Add item to review queue
     * @param {Object} payload - The request payload
     * @param {string} aiDraft - The draft response from AI
     * @param {string} reason - Reason for review
     */
    add(payload, aiDraft, reason) {
        const queue = this.getAll();

        const item = {
            id: 'rev_' + Math.random().toString(36).substr(2, 9),
            timestamp: new Date().toISOString(),
            payload: payload,
            ai_draft: aiDraft,
            status: 'pending', // pending, approved, rejected, edited
            review_reason: reason,
            admin_edits: null,
            admin_notes: null
        };

        queue.push(item);
        this.save(queue);
        return item;
    },

    /**
     * Get all queue items
     */
    getAll() {
        const stored = localStorage.getItem(this.storageKey);
        return stored ? JSON.parse(stored) : [];
    },

    /**
     * Save queue to storage
     */
    save(queue) {
        localStorage.setItem(this.storageKey, JSON.stringify(queue));
        // Dispatch event for UI updates
        window.dispatchEvent(new Event('skatenow_queue_updated'));
    },

    /**
     * Update item status (Approve/Reject/Edit)
     * @param {string} id - Item ID
     * @param {string} status - New status
     * @param {string} [finalText] - Final text if edited
     */
    updateStatus(id, status, finalText = null) {
        const queue = this.getAll();
        const index = queue.findIndex(i => i.id === id);

        if (index !== -1) {
            queue[index].status = status;
            queue[index].reviewed_at = new Date().toISOString();

            if (finalText) {
                queue[index].admin_edits = finalText;
            }

            this.save(queue);
            return queue[index];
        }
        return null;
    },

    /**
     * Get pending items for a user session
     */
    getPendingForSession(sessionId) {
        return this.getAll().filter(i =>
            i.payload.session_id === sessionId &&
            i.status === 'pending'
        );
    },

    /**
     * Get approved/rejected items for a user session that haven't been 'delivered' yet
     * (In a real app, we'd mark them as delivered. Here we might just return the last few)
     */
    getCompletedForSession(sessionId) {
        return this.getAll().filter(i =>
            i.payload.session_id === sessionId &&
            (i.status === 'approved' || i.status === 'rejected' || i.status === 'edited')
        );
    }
};

// Export
window.ReviewQueue = ReviewQueue;
