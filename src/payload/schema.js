/**
 * Payload Schema
 * Builds a standardized JSON structure for the Digital Handshake.
 * @param {string} event_trigger - The event that triggered this payload (e.g., 'user_message', 'system_event')
 * @param {Object} static_data - Additional context data needed for the payload
 * @returns {Object} JSON payload
 */
function buildPayload(event_trigger, static_data = {}) {
    // Generate session ID if not exists
    let sessionId = localStorage.getItem('skatenow_session_id');
    if (!sessionId) {
        sessionId = 'sess_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('skatenow_session_id', sessionId);
    }

    // Generate random User ID (Do not store Zone C data)
    let userId = localStorage.getItem('skatenow_user_id');
    if (!userId) {
        userId = 'user_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('skatenow_user_id', userId);
    }

    return {
        session_id: sessionId,
        timestamp_utc: new Date().toISOString(),
        device_type: /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
        user_id: userId,
        event_trigger: event_trigger,
        data: static_data
    };
}

// Export for global use in this environment
window.PayloadSchema = {
    buildPayload
};
