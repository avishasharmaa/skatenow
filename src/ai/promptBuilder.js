/**
 * Prompt Builder
 * Converts payload into system and user prompts with guardrails.
 */
const PromptBuilder = {
    /**
     * Build the prompt context
     * @param {Object} payload - The structured payload from Schema.js
     * @returns {Object} { systemPrompt, userPrompt }
     */
    build(payload) {
        // System Prompt with Guardrails
        const systemPrompt = `
You are SkateNow Assist, a helpful AI assistant for a hockey coaching booking platform.
GUIDELINES:
1. Use plain English. Avoid technical jargon.
2. Be friendly, concise, and helpful.
3. DO NOT request or store personal identifiable information (PII) like credit cards, home addresses, or full legal names in this chat.
4. Focus on helping users find rinks, book coaches, and check pricing.
5. If you are unsure, escalate to a human admin rather than guessing.
6. Check for conflicting information before confirming any booking details.
`;

        // User Prompt with Injected Context
        // We use the 'data' field from the payload which should contain the user's message and current context
        const userMessage = payload.data.message || '';
        const context = payload.data.context || {};

        const userPrompt = `
CONTEXT:
- Session ID: ${payload.session_id}
- User Role: ${context.role || 'Visitor'}
- Current Page: ${context.page || 'Unknown'}

USER MESSAGE:
"${userMessage}"

Provide a helpful response based on the above context.
`;

        return {
            systemPrompt,
            userPrompt
        };
    }
};

// Export
window.PromptBuilder = PromptBuilder;
