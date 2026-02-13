/**
 * HITL Rules Engine
 * Decides if Human-In-The-Loop review is required.
 */
const HITLRules = {
    /**
     * Check if HITL is required
     * @param {Object} intentResult - Result from AI intent detection
     * @param {Object} context - Additional context
     * @returns {Object} { required: boolean, reason: string }
     */
    check(intentResult, context = {}) {
        const { intent, confidence, needsEscalation } = intentResult;

        // 1. Explicit Escalation Flag from Intent Detection
        if (needsEscalation) {
            return { required: true, reason: 'Explicit escalation keyword detected' };
        }

        // 2. Intent-specific Rules
        // Critical actions like booking requests or syncing coach calendars need review
        if (intent === 'book_session_request' || intent === 'coach_sync_validate') {
            return { required: true, reason: 'Critical intent: ' + intent };
        }

        // 3. Confidence Threshold
        if (confidence < 0.75) {
            return { required: true, reason: 'Low AI confidence (' + confidence.toFixed(2) + ')' };
        }

        // 4. Sensitive Topics (Keywords check)
        // Redundancy check if not caught by intent
        const sensitiveKeywords = ['refund', 'payment', 'dispute', 'legal', 'injury', 'accident'];
        if (context.message) {
            const lowerMsg = context.message.toLowerCase();
            const foundKeyword = sensitiveKeywords.find(k => lowerMsg.includes(k));
            if (foundKeyword) {
                return { required: true, reason: 'Sensitive topic detected: ' + foundKeyword };
            }
        }

        return { required: false, reason: 'Safe for automated response' };
    }
};

// Export
window.HITLRules = HITLRules;
