/**
 * Admin Dashboard Logic
 * Handles the inbox view of escalated conversations
 */


// Constants
const ADMIN_PASSWORD = "12345678";

document.addEventListener('DOMContentLoaded', () => {
    checkAdminAuth();
});

function checkAdminAuth() {
    const isAuthed = localStorage.getItem('skatenow_admin_authed') === 'true';
    const loginScreen = document.getElementById('admin-login-screen');
    const dashboardScreen = document.getElementById('admin-dashboard-screen');

    if (isAuthed) {
        loginScreen.style.display = 'none';
        // We need to match the CSS display property for admin-container if it depends on it
        // but admin.css sets it as block (default div) or flex via .admin-container definition?
        // .admin-container in CSS has display: flex.
        dashboardScreen.style.display = 'flex';
        initAdminDashboard();
    } else {
        loginScreen.style.display = 'flex';
        dashboardScreen.style.display = 'none';

        // Add enter key listener for password field
        const passInput = document.getElementById('admin-password');
        if (passInput && !passInput.hasAttribute('listener-added')) {
            passInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') attemptAdminLogin();
            });
            passInput.setAttribute('listener-added', 'true');
        }
    }
}

function attemptAdminLogin() {
    const input = document.getElementById('admin-password');
    const errorMsg = document.getElementById('login-error');

    if (input.value === ADMIN_PASSWORD) {
        localStorage.setItem('skatenow_admin_authed', 'true');
        // Also set global role for badge visibility consistency
        localStorage.setItem('skatenow_role', 'admin');
        localStorage.setItem('skatenow_logged_in', 'true');

        location.reload();
    } else {
        errorMsg.style.display = 'block';
        input.style.borderColor = '#ef4444';
    }
}

window.logout = function () {
    localStorage.removeItem('skatenow_admin_authed');
    localStorage.removeItem('skatenow_role');
    localStorage.removeItem('skatenow_logged_in');

    // Check if we are on admin page, refresh to show login
    location.reload();
}

// State
let currentConversation = null;

// ==========================================
// Digital Handshake / HITL Review Logic
// ==========================================

function initAdminDashboard() {
    renderConversationList();
    updateReviewQueue(); // New HITL Queue

    // Set up auto-refresh every 5 seconds
    setInterval(() => {
        renderConversationList();
        updateReviewQueue();
    }, 5000);

    // Listen for queue updates
    window.addEventListener('skatenow_queue_updated', updateReviewQueue);
}

/**
 * Render Review Queue Items
 */
function updateReviewQueue() {
    // Only if we have a container for this - let's reuse the escalation list panel or add a new section
    // For this simple demo, I'll prepend pending reviews to the list container
    const queue = ReviewQueue.getAll().filter(i => i.status === 'pending');
    const container = document.getElementById('escalation-list');

    // We want to keep existing conversations but maybe show a separate section?
    // Let's create a clear section at the top of the list if there are pending reviews

    // First, verify if we already added the header for reviews
    let reviewSection = document.getElementById('review-queue-section');
    if (!reviewSection) {
        reviewSection = document.createElement('div');
        reviewSection.id = 'review-queue-section';
        reviewSection.className = 'review-queue-section';
        reviewSection.style.marginBottom = '20px';
        reviewSection.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
        reviewSection.style.paddingBottom = '10px';

        // Insert at top
        if (container.firstChild) {
            container.insertBefore(reviewSection, container.firstChild);
        } else {
            container.appendChild(reviewSection);
        }
    }

    if (queue.length === 0) {
        reviewSection.innerHTML = ''; // Hide if empty
        reviewSection.style.display = 'none';
        return;
    }

    reviewSection.style.display = 'block';

    let html = `
        <h3 style="color: #fbbf24; font-size: 0.8rem; text-transform: uppercase; margin-bottom: 10px;">
            ⚠️ Pending AI Reviews (${queue.length})
        </h3>
    `;

    queue.forEach(item => {
        html += `
            <div class="review-card" style="background: rgba(251, 191, 36, 0.1); border: 1px solid #fbbf24; border-radius: 6px; padding: 10px; margin-bottom: 10px;">
                <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 5px; color: #fbbf24;">
                    <span>${item.review_reason}</span>
                    <span>${new Date(item.timestamp).toLocaleTimeString()}</span>
                </div>
                <div style="font-size: 0.9rem; color: #e5e7eb; margin-bottom: 8px;">
                    <strong>User:</strong> "${escapeHtml(item.payload.data.message)}"<br>
                    <strong>AI Draft:</strong> "${escapeHtml(item.ai_draft)}"
                </div>
                <div style="display: flex; gap: 5px;">
                    <button onclick="approveReview('${item.id}')" style="flex: 1; background: #059669; border: none; color: white; padding: 5px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">Approve</button>
                    <button onclick="editReview('${item.id}')" style="flex: 1; background: #2563eb; border: none; color: white; padding: 5px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">Edit</button>
                    <button onclick="rejectReview('${item.id}')" style="flex: 1; background: #dc2626; border: none; color: white; padding: 5px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">Reject</button>
                </div>
            </div>
        `;
    });

    reviewSection.innerHTML = html;
}

// Global actions for review buttons
window.approveReview = function (id) {
    ReviewQueue.updateStatus(id, 'approved');
    updateReviewQueue();
};

window.rejectReview = function (id) {
    ReviewQueue.updateStatus(id, 'rejected');
    updateReviewQueue();
};

window.editReview = function (id) {
    const queue = ReviewQueue.getAll();
    const item = queue.find(i => i.id === id);
    if (!item) return;

    const newText = prompt("Edit AI Response:", item.ai_draft);
    if (newText !== null) {
        ReviewQueue.updateStatus(id, 'approved', newText); // Confirming edit acts as approval
        updateReviewQueue();
    }
};

/**
 * Render the list of conversations in the left sidebar
 */
function renderConversationList() {
    const listContainer = document.getElementById('escalation-list');
    const messages = getChatHistory();
    const status = getConversationStatus();

    // Check if there are any messages
    if (!messages || messages.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <p>📭 No active conversations</p>
                <p class="empty-subtitle">Chat history is empty</p>
            </div>
        `;
        return;
    }

    // Determine if escalation is needed
    // A conversation needs escalation if any message has the flag AND it's not resolved
    const needsEscalation = messages.some(m => m.needsEscalation);
    const isResolved = status === 'resolved';

    // For this demo, we treat the single localStorage history as ONE conversation
    // In a real app, this would iterate over multiple session IDs

    const lastMessage = messages[messages.length - 1];
    const timeAgo = new Date(lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Filter logic
    const filter = document.querySelector('.filter-btn.active').textContent.toLowerCase();
    if (filter === 'open' && isResolved) return;
    if (filter === 'resolved' && !isResolved) return;

    // Render the single conversation card
    // We strive to make it look like a list item
    const isActive = currentConversation === 'current_session';

    const html = `
        <div class="conversation-item ${isActive ? 'active' : ''}" onclick="selectConversation('current_session')">
            <div class="conversation-header">
                <span class="user-id">Current Visitor</span>
                <span class="time-ago">${timeAgo}</span>
            </div>
            <div class="conversation-preview">
                ${escapeHtml(lastMessage.user || lastMessage.ai || lastMessage.content || '...')}
            </div>
            <div class="conversation-footer">
                <span class="status-badge ${isResolved ? 'resolved' : 'open'}">
                    ${isResolved ? 'Resolved' : (needsEscalation ? 'Escalated' : 'Active')}
                </span>
            </div>
        </div>
    `;

    listContainer.innerHTML = html;
}

/**
 * Select and display a conversation
 */
function selectConversation(id) {
    currentConversation = id;
    renderConversationList(); // Update active state styling

    const messages = getChatHistory();
    const threadContainer = document.getElementById('thread-messages');
    const header = document.getElementById('thread-header');
    const inputArea = document.getElementById('thread-input-area');

    // Update Header
    header.innerHTML = `
        <div class="thread-info">
            <h2>Current Visitor Session</h2>
            <p class="thread-subtitle">Session ID: local-demo-session</p>
        </div>
        <div class="thread-status">
            ${getConversationStatus() === 'resolved' ? '✅ Resolved' : '🔥 Open'}
        </div>
    `;

    // Render Messages
    threadContainer.innerHTML = '';

    messages.forEach(msg => {
        const div = document.createElement('div');

        // Determine type: user, ai, or admin
        let type = 'user';
        let content = '';

        if (msg.user) {
            type = 'user';
            content = msg.user;
        } else if (msg.ai) {
            type = 'ai';
            content = msg.ai;
        } else if (msg.type === 'admin') {
            type = 'admin';
            content = msg.content;
        }

        // If message object has both user and ai (old format), we need to split them visually?
        // Actually the current format in script.js is { user: "...", ai: "..." } for a single interaction.
        // We really want to show them as separate bubbles.


        if (msg.user && msg.ai) {
            // It's a User -> AI pair
            // User part
            appendBubble(threadContainer, 'user', msg.user, msg.timestamp);
            // AI part
            appendBubble(threadContainer, 'ai', msg.ai, msg.timestamp);
        } else {
            // Single message (e.g. Admin reply)
            appendBubble(threadContainer, type, content, msg.timestamp);

            // Show AI follow-up in admin view too
            if (msg.aiFollowUp) {
                appendBubble(threadContainer, 'ai', msg.aiFollowUp, msg.timestamp);
            }
        }

    });

    // Scroll to bottom
    threadContainer.scrollTop = threadContainer.scrollHeight;

    // Show input area
    inputArea.style.display = 'block';

    // Update resolve button state
    const resolveBtn = document.getElementById('resolve-btn');
    if (getConversationStatus() === 'resolved') {
        resolveBtn.textContent = 'Re-open Conversation';
        resolveBtn.classList.add('resolved');
    } else {
        resolveBtn.textContent = '✓ Mark as Resolved';
        resolveBtn.classList.remove('resolved');
    }
}

function appendBubble(container, type, text, timestamp) {
    const div = document.createElement('div');
    div.className = `message ${type}`;
    div.innerHTML = `
        <div class="message-bubble">${text}</div>
        <div class="message-meta">
            ${type.toUpperCase()} • ${new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
    `;
    container.appendChild(div);
}

/**
 * Send an Admin reply
 */
function sendAdminReply() {
    const input = document.getElementById('admin-reply-input');
    const text = input.value.trim();

    if (!text) return;

    const messages = getChatHistory();


    // Add admin message
    const newMessage = {
        type: 'admin',
        content: text,
        timestamp: new Date().toISOString(),
        needsEscalation: false,
        // Add AI follow-up immediately so it's part of the same transaction
        aiFollowUp: `Got it — here's the confirmed info: ${text}`
    };

    messages.push(newMessage);

    localStorage.setItem('skatenow_chat_threads', JSON.stringify(messages));

    // Clear input
    input.value = '';

    // Refresh view
    selectConversation('current_session');
}

/**
 * Mark conversation as resolved/open
 */
function resolveConversation() {
    const currentStatus = getConversationStatus();
    const newStatus = currentStatus === 'resolved' ? 'open' : 'resolved';

    localStorage.setItem('skatenow_conversation_status', newStatus);

    // Refresh view
    renderConversationList();
    selectConversation('current_session');
}

/**
 * Filter handler
 */
function filterConversations(type) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    renderConversationList();
}

// Helpers
function getChatHistory() {
    const stored = localStorage.getItem('skatenow_chat_threads');
    return stored ? JSON.parse(stored) : [];
}

function getConversationStatus() {
    return localStorage.getItem('skatenow_conversation_status') || 'open';
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
