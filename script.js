/**
 * SkateNow Global Script
 * - Mobile menu toggle
 * - Global image fallback handler with improved logging
 * - Auth state management and role-based UI
 */

// ============================================
// Mobile Menu Toggle
// ============================================

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const hamburger = document.querySelector('.hamburger');
    menu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('mobileMenu').classList.remove('active');
        document.querySelector('.hamburger').classList.remove('active');
    });
});

// ============================================
// Auth State Management
// ============================================

/**
 * Get current auth state from localStorage
 * @returns {Object|null} Auth object with role, email, isLoggedIn, sessionId, or null if not logged in
 */
function getAuthState() {
    const isLoggedIn = localStorage.getItem('skatenow_logged_in') === 'true';

    if (!isLoggedIn) {
        return null;
    }

    return {
        role: localStorage.getItem('skatenow_role'),
        email: localStorage.getItem('skatenow_email'),
        isLoggedIn: true,
        sessionId: localStorage.getItem('skatenow_session_id'),
        loginTime: localStorage.getItem('skatenow_login_time')
    };
}

/**
 * Logout - clear auth state and update UI
 */
function logout() {
    // Clear all auth-related localStorage keys
    localStorage.removeItem('skatenow_logged_in');
    localStorage.removeItem('skatenow_role');
    localStorage.removeItem('skatenow_email');
    localStorage.removeItem('skatenow_session_id');
    localStorage.removeItem('skatenow_login_time');

    console.log('[SkateNow Auth] User logged out');

    // Update navbar UI
    updateNavbarForRole(null);

    // Redirect to home
    window.location.href = 'index.html';
}

/**
 * Update navbar to reflect logged-in state and role
 * @param {string|null} role - User role (admin, coach, user) or null if not logged in
 */
function updateNavbarForRole(role) {
    const adminLink = document.getElementById('admin-link');
    const auth = getAuthState();

    if (!adminLink) return; // Link doesn't exist on this page


    if (auth && role === auth.role) {
        // User is logged in
        const roleLabel = auth.role.charAt(0).toUpperCase() + auth.role.slice(1);

        if (auth.role === 'admin') {
            adminLink.textContent = 'Admin Inbox';
            adminLink.href = 'admin.html';
        } else {
            adminLink.textContent = roleLabel;
            adminLink.href = 'dashboard.html'; // or wherever
        }

        adminLink.classList.add('logged-in');
        // We still need a way to logout? 
        // Maybe append a logout button elsewhere or let this be simple.
        // The user said "visible to everyone... requires login step in next task".
    } else {

        // User is not logged in
        adminLink.textContent = 'Admin';
        adminLink.classList.remove('logged-in');
        adminLink.href = 'javascript:void(0)';
        adminLink.addEventListener('click', function (e) {
            e.preventDefault();
            window.location.href = 'login.html';
        }, { once: true });
    }
}

/**
 * Check if user has required role access
 * @param {string} requiredRole - Role required (admin, coach, user)
 * @returns {boolean} True if user has access, false otherwise
 */
function checkRouteAccess(requiredRole) {
    const auth = getAuthState();

    if (!auth || auth.role !== requiredRole) {
        return false;
    }

    return true;
}

/**
 * Initialize auth UI on page load
 */
function initAuthUI() {
    const auth = getAuthState();
    updateNavbarForRole(auth ? auth.role : null);

    // Setup Admin link click handler if not already set
    const adminLink = document.getElementById('admin-link');
    if (adminLink && !auth) {
        adminLink.addEventListener('click', function (e) {
            e.preventDefault();
            window.location.href = 'login.html';
        });
    }
}

// Initialize auth UI when DOM loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthUI);
} else {
    initAuthUI();
}

/**
 * Local fallback image - lightweight SVG with RED + PURPLE theme
 * Served from /assets/fallback.svg
 */
const FALLBACK_IMAGE = '/assets/fallback.svg';

/**
 * Track failed images for debugging
 */
const failedImages = new Set();

/**
 * Initialize image error handlers
 * Attaches error listeners to all images on page load
 * Prevents infinite fallback loops with 'data-fallback-attempted' flag
 */
function initImageFallbacks() {
    const images = document.querySelectorAll('img');

    console.log(`[SkateNow Images] Initializing ${images.length} images with fallback handler`);

    images.forEach((img, index) => {
        // Add error handler
        img.addEventListener('error', function (event) {
            const originalSrc = this.src;

            // Log failed URL immediately
            console.warn(`[SkateNow Images] Image ${index + 1} failed to load:`, originalSrc);
            failedImages.add(originalSrc);

            // Prevent infinite fallback loop - only fallback once per image
            if (this.getAttribute('data-fallback-attempted') === 'true') {
                console.error(`[SkateNow Images] Fallback also failed for:`, originalSrc);
                this.classList.add('image-error');
                return;
            }

            // Mark that we've attempted a fallback
            this.setAttribute('data-fallback-attempted', 'true');

            console.warn(`[SkateNow Images] Switching to fallback (${FALLBACK_IMAGE}) for:`, originalSrc);

            // Switch to local fallback image
            this.src = FALLBACK_IMAGE;
            this.classList.add('image-fallback-applied');
        });

        // Log image src on initialization for debugging
        console.log(`[SkateNow Images] Image ${index + 1}:`, img.src);
    });
}

/**
 * Log all failed images (call from console if needed)
 */
function logFailedImages() {
    console.log('[SkateNow Images] Failed image URLs:', Array.from(failedImages));
}

/**
 * Run initialization when DOM is ready
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initImageFallbacks);
} else {
    // DOM is already ready
    initImageFallbacks();
}

// Make logFailedImages available in console
window.logFailedImages = logFailedImages;

// ============================================
// Escalation Badge Management
// ============================================

/**
 * Update the escalation badge counter in navbar
 */
function updateEscalationBadge() {
    const badge = document.getElementById('escalation-badge');
    if (!badge) return;

    const threads = ChatHistory.getAll();
    const escalatedCount = threads.filter(msg => msg.needsEscalation).length;

    if (escalatedCount > 0) {
        badge.textContent = escalatedCount;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
}

// Update badge on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateEscalationBadge);
} else {
    updateEscalationBadge();
}

// ============================================
// Rule-Based AI Response Engine
// ============================================

/**
 * AI Response Engine - Rule-based intent detection
 * No external APIs, uses keyword matching and escalation rules
 */
const AIResponseEngine = {
    // Intent keywords mapping
    intents: {
        pricing: {
            keywords: ['price', 'cost', 'fee', 'payment', 'plan', 'how much', 'expensive', 'affordable', 'subscription'],
            response: 'Great question! SkateNow pricing is flexible. Coach rates vary based on experience and location. Most sessions range from $30-80/hour. Would you like to learn more about our pricing structure or find a coach in your area?',
            confidence: 0.9
        },
        booking: {
            keywords: ['book', 'booking', 'reserve', 'schedule', 'session', 'when', 'available', 'how do i book', 'sign up'],
            response: 'Booking is easy! Browse available coaches, check their schedules, and book instantly. You\'ll get a confirmation right away. Our AI prevents double bookings, so you\'re always safe. Want to see available coaches in your area?',
            confidence: 0.9
        },
        coach_onboarding: {
            keywords: ['coach', 'become coach', 'teach', 'offer coaching', 'coach signup', 'onboard', 'create profile', 'register coach'],
            response: 'Ready to start coaching? Our coach onboarding takes minutes. You\'ll set your availability, expertise, and rates. Then you\'re live and can accept bookings. Visit the "For Coaches" section to get started!',
            confidence: 0.9
        },
        trust_safety: {
            keywords: ['double booking', 'conflict', 'error', 'safe', 'verify', 'check', 'prevent', 'protection', 'trust', 'reliable'],
            response: 'SkateNow uses AI to prevent double bookings and scheduling conflicts. Every session is verified by the coach. Our system catches conflicts before they happen. You can book with confidence knowing we\'ve got your back!',
            confidence: 0.9
        },
        find_rinks: {
            keywords: ['rink', 'rinks', 'location', 'where', 'canada', 'new brunswick', 'ice rink', 'find', 'near me', 'facility'],
            response: 'We serve hockey families across Canada, with a focus on New Brunswick. Use our Rinks page to find ice rinks in your area. Each listing shows hours, contact info, and available coaches. Looking for a specific region?',
            confidence: 0.9
        },
        cancellation: {
            keywords: ['cancel', 'reschedule', 'change', 'postpone', 'cancellation policy', 'modify'],
            response: 'Need to reschedule? No problem! You can cancel or reschedule sessions up to 24 hours before. Coaches have their own policies, so check the booking details. Contact our support team for special cases.',
            confidence: 0.85
        },
        account_help: {
            keywords: ['account', 'login', 'sign in', 'password', 'reset', 'email', 'profile', 'help', 'forgot'],
            response: 'Need account help? You can reset your password on the login page. Check your email for password reset links. If you\'re still stuck, our team can help - let me connect you with an admin!',
            confidence: 0.85
        }
    },

    /**
     * Escalation keywords that require admin review
     */
    escalationKeywords: [
        'refund', 'charged', 'payment failed', 'double booked', 'wrong time', 'legal', 'complaint',
        'personal info', 'security', 'fraud', 'scam', 'lawsuit', 'sue', 'wrong amount', 'missing payment'
    ],

    /**
     * Patterns to redact (personal info)
     */
    redactionPatterns: {
        email: /[\w\.-]+@[\w\.-]+\.\w+/g,
        phone: /(\d{3}[-.\s]?\d{3}[-.\s]?\d{4}|\d{10})/g,
        ssn: /\d{3}-\d{2}-\d{4}/g,
        creditcard: /\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}/g
    },

    /**
     * Detect user intent from message
     * @param {string} message - User message
     * @returns {Object} Intent detection result {intent, response, needsEscalation, confidence}
     */
    detectIntent(message) {
        const lowerMessage = message.toLowerCase();

        // Check for escalation keywords first
        const needsEscalation = this.checkEscalation(lowerMessage);
        if (needsEscalation) {
            return {
                intent: 'escalation',
                response: 'I understand this needs special attention. I\'m flagging this for an admin to review. They\'ll get back to you shortly.',
                needsEscalation: true,
                confidence: 1.0
            };
        }

        // Check each intent
        let bestMatch = null;
        let highestScore = 0;

        for (const [intentName, intentData] of Object.entries(this.intents)) {
            const keywordMatches = intentData.keywords.filter(keyword => lowerMessage.includes(keyword)).length;

            if (keywordMatches > 0) {
                const score = (keywordMatches / intentData.keywords.length) * intentData.confidence;

                if (score > highestScore) {
                    highestScore = score;
                    bestMatch = {
                        intent: intentName,
                        response: intentData.response,
                        needsEscalation: false,
                        confidence: score
                    };
                }
            }
        }

        // If no good match, mark for escalation (low confidence)
        if (!bestMatch || highestScore < 0.3) {
            return {
                intent: 'unknown',
                response: 'That\'s a great question! I\'m not quite sure how to help with that. Let me get an admin to assist you properly.',
                needsEscalation: true,
                confidence: 0.2
            };
        }

        return bestMatch;
    },

    /**
     * Check if message contains escalation triggers
     * @param {string} message - User message (lowercase)
     * @returns {boolean} True if escalation needed
     */
    checkEscalation(message) {
        return this.escalationKeywords.some(keyword => message.includes(keyword.toLowerCase()));
    },

    /**
     * Redact personal information from text
     * @param {string} text - Text to redact
     * @returns {string} Text with personal info replaced
     */
    redactPersonalInfo(text) {
        let redacted = text;
        redacted = redacted.replace(this.redactionPatterns.email, '[EMAIL REDACTED]');
        redacted = redacted.replace(this.redactionPatterns.phone, '[PHONE REDACTED]');
        redacted = redacted.replace(this.redactionPatterns.ssn, '[SSN REDACTED]');
        redacted = redacted.replace(this.redactionPatterns.creditcard, '[CARD REDACTED]');
        return redacted;
    }
};

/**
 * Chat History Management
 * Persists messages to localStorage with privacy protection
 */
const ChatHistory = {
    storageKey: 'skatenow_chat_threads',

    /**
     * Get all chat threads
     */
    getAll() {
        const stored = localStorage.getItem(this.storageKey);
        return stored ? JSON.parse(stored) : [];
    },

    /**
     * Save a new message
     */
    saveMessage(userMessage, aiResponse, needsEscalation) {
        const threads = this.getAll();
        const redactedUserMsg = AIResponseEngine.redactPersonalInfo(userMessage);

        const newMessage = {
            timestamp: new Date().toISOString(),
            user: redactedUserMsg,
            ai: aiResponse,
            needsEscalation: needsEscalation
        };

        threads.push(newMessage);

        // Keep only last 100 messages per session
        if (threads.length > 100) {
            threads.shift();
        }

        localStorage.setItem(this.storageKey, JSON.stringify(threads));
        return newMessage;
    },

    /**
     * Clear chat history
     */
    clear() {
        localStorage.removeItem(this.storageKey);
    }
};

// ============================================
// Modern Floating Chat Widget (Intercom Style)
// ============================================

const ChatWidget = {
    isOpen: false,

    init() {
        // Ensure session ID exists
        if (typeof PayloadSchema !== 'undefined') {
            PayloadSchema.buildPayload('init', {});
        }

        this.renderWidget();
        this.attachListeners();
        this.loadHistory();

        // Auto-refresh messages
        setInterval(() => this.checkForNewMessages(), 3000);
    },

    renderWidget() {
        // Create container
        const container = document.createElement('div');
        container.className = 'skatenow-chat-widget-container';

        container.innerHTML = `
            <div class="skatenow-chat-panel" id="chatPanel">
                <div class="chat-header">
                    <div class="header-info">
                        <h3>SkateNow Assist</h3>
                        <div class="status-indicator">
                            <span class="status-dot"></span>
                            <span>Online</span>
                        </div>
                    </div>
                    <button class="close-btn" id="closeChatBtn">&times;</button>
                </div>
                
                <div class="quick-replies" id="quickReplies">
                    <button class="reply-chip" onclick="ChatWidget.handleQuickReply('Find rinks near me')">Find rinks near me</button>
                    <button class="reply-chip" onclick="ChatWidget.handleQuickReply('Book a coach')">Book a coach</button>
                    <button class="reply-chip" onclick="ChatWidget.handleQuickReply('Pricing & plans')">Pricing & plans</button>
                </div>

                <div class="chat-messages" id="chatMessages">
                    <div class="message ai">
                        Hi! 👋 I'm SkateNow Assist. How can I help you today?
                        <span class="message-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                </div>

                <div class="chat-input-area">
                    <input type="text" class="chat-input" id="chatInput" placeholder="Type a message..." />
                    <button class="send-btn" id="sendMessageBtn">
                        <svg class="send-icon" viewBox="0 0 24 24">
                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
                        </svg>
                    </button>
                </div>
            </div>

            <button class="skatenow-chat-btn" id="toggleChatBtn">
                <svg class="chat-btn-icon" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"></path>
                </svg>
            </button>
        `;

        document.body.appendChild(container);

        // References
        this.panel = document.getElementById('chatPanel');
        this.messagesContainer = document.getElementById('chatMessages');
        this.input = document.getElementById('chatInput');
    },

    attachListeners() {
        document.getElementById('toggleChatBtn').addEventListener('click', () => this.toggleChat());
        document.getElementById('closeChatBtn').addEventListener('click', () => this.toggleChat(false));
        document.getElementById('sendMessageBtn').addEventListener('click', () => this.handleUserSend());

        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleUserSend();
        });

        // Click outside to close
        document.addEventListener('click', (e) => {
            const container = document.querySelector('.skatenow-chat-widget-container');
            if (this.isOpen && container && !container.contains(e.target)) {
                this.toggleChat(false);
            }
        });
    },

    toggleChat(forceState) {
        this.isOpen = forceState !== undefined ? forceState : !this.isOpen;
        this.panel.classList.toggle('open', this.isOpen);

        if (this.isOpen) {
            this.input.focus();
            this.scrollToBottom();
        }
    },

    handleUserSend() {
        const text = this.input.value.trim();
        if (!text) return;

        this.input.value = '';
        this.addMessage('user', text);
        this.handleBotReply(text);
    },

    handleQuickReply(text) {
        this.addMessage('user', text);
        this.handleBotReply(text);
    },

    handleBotReply(userText) {
        // Special Admin Escalation Command (Demo)
        if (userText.toLowerCase().includes('admin') || userText.toLowerCase().includes('human')) {
            this.escalateToAdmin();
            return;
        }

        // 1. Build Payload
        const payload = PayloadSchema.buildPayload('user_message', {
            message: userText,
            context: {
                role: getAuthState() ? getAuthState().role : 'Visitor',
                page: window.location.pathname
            }
        });

        // 2. Build Prompts (Simulated - in real app would go to LLM)
        const prompts = PromptBuilder.build(payload);

        // 3. Detect Intent (Existing Logic acting as "LLM")
        const intentResult = AIResponseEngine.detectIntent(userText);

        // 4. Check HITL Rules
        const hitlCheck = HITLRules.check(intentResult, { message: userText });

        setTimeout(() => {
            if (hitlCheck.required) {
                // Queue for Review
                ReviewQueue.add(payload, intentResult.response, hitlCheck.reason);
                this.addSystemMessage(`AI Draft (${hitlCheck.reason}): "${intentResult.response}"`);
                this.addSystemMessage('⚠ Response queued for Admin Review (Digital Handshake)');

                // Save placeholder in history
                ChatHistory.saveMessage(userText, "[Pending Admin Review]", true);
                updateEscalationBadge(); // Triggers badge on admin side too if they are viewing
            } else {
                // Auto-send
                this.addMessage('ai', intentResult.response);
                ChatHistory.saveMessage(userText, intentResult.response, false);
            }
        }, 600);
    },

    escalateToAdmin() {
        this.addSystemMessage('Connecting to Admin support (Demo)...');

        setTimeout(() => {
            this.addMessage('ai', 'An admin has been notified and will join shortly.');

            // Log conversation to console
            const history = ChatHistory.getAll().slice(-10); // Last 10
            console.group('🚨 ADMIN ESCALATION TRIGGERED');
            console.log('Timestamp:', new Date().toISOString());
            console.log('Conversation History (Last 10):', history);
            console.groupEnd();

            // Show banner in chat
            const banner = document.createElement('div');
            banner.className = 'admin-banner';
            banner.textContent = 'Admin notified (Demo Mode)';
            this.panel.insertBefore(banner, this.panel.querySelector('.chat-messages'));

        }, 1000);
    },

    addMessage(type, text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${type}`;
        msgDiv.innerHTML = `
            ${this.escapeHtml(text)}
            <span class="message-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        `;
        this.messagesContainer.appendChild(msgDiv);
        this.scrollToBottom();
    },

    addSystemMessage(text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message system';
        msgDiv.textContent = text;
        this.messagesContainer.appendChild(msgDiv);
        this.scrollToBottom();
    },

    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    },

    // Simple load that rebuilds UI from ChatHistory
    loadHistory() {
        const history = ChatHistory.getAll();
        // Clear except greeting - actually let's just clear for simplicity of rendering
        this.messagesContainer.innerHTML = `
            <div class="message ai">
                Hi! 👋 I'm SkateNow Assist. How can I help you today?
                <span class="message-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
        `;

        history.forEach(msg => {
            if (msg.user) this.addMessage('user', msg.user);
            if (msg.ai) this.addMessage('ai', msg.ai);
            if (msg.type === 'admin') this.addMessage('admin', msg.content);
            if (msg.aiFollowUp) this.addMessage('ai', msg.aiFollowUp);
        });

        this.lastHistoryLength = history.length;
    },

    // Poll for HITL approvals
    checkReviewStatus() {
        // We need the current session ID
        const sessionId = localStorage.getItem('skatenow_session_id');
        if (!sessionId) return;

        // Check for completed reviews (Approved/Edited/Rejected)
        // In a real app, the server would push this or we'd mark as 'displayed'
        // Here we just look for status changes in our local mock queue
        const completed = ReviewQueue.getCompletedForSession(sessionId);

        completed.forEach(item => {
            // Check if we've already displayed this using a local tracker or attribute
            // Since this is a simple mock, let's just use a processed flag in localStorage
            if (localStorage.getItem('displayed_' + item.id)) return;

            // Mark displayed
            localStorage.setItem('displayed_' + item.id, 'true');

            if (item.status === 'approved' || item.status === 'edited') {
                const response = item.admin_edits || item.ai_draft;
                this.addMessage('ai', response);
                ChatHistory.saveMessage("[System: Response Approved]", response, false);
            } else if (item.status === 'rejected') {
                const response = "I'm sorry, I couldn't process that request at this time. Please try rephrasing or contact support.";
                this.addMessage('ai', response);
                ChatHistory.saveMessage("[System: Response Rejected]", response, false);
            }
        });
    },

    checkForNewMessages() {
        const history = ChatHistory.getAll();
        if (history.length > (this.lastHistoryLength || 0)) {
            this.loadHistory();
            if (!this.isOpen) {
                // Subtle shake animation could go here
                document.getElementById('toggleChatBtn').style.transform = 'scale(1.1)';
                setTimeout(() => document.getElementById('toggleChatBtn').style.transform = 'scale(1)', 200);
            }
        }

        // Also check review status
        this.checkReviewStatus();
    }
};

// Start Widget
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => ChatWidget.init());
} else {
    ChatWidget.init();
}

// Helpers from previous code (kept for compatibility)
ChatWidget.escapeHtml = function (text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};

