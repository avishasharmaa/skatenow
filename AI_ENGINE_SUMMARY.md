# SkateNow AI Response Engine

## Overview
A rule-based AI response engine has been integrated into the chatbot widget. It uses keyword matching and intent detection to provide intelligent responses without external API calls.

## Key Features

### 1. **Intent Detection** (7 Categories)
The engine detects user intent from natural language input:

- **Pricing**: Questions about costs, plans, rates
  - *Example*: "How much does it cost?"
  - *Response*: Provides flexible pricing info ($30-80/hour range)

- **Booking**: Questions about reserving sessions
  - *Example*: "How do I book?"
  - *Response*: Explains the easy booking process

- **Coach Onboarding**: Questions about becoming a coach
  - *Example*: "Can I teach on SkateNow?"
  - *Response*: Guides through coach signup process

- **Trust & Safety**: Questions about double booking prevention, verification
  - *Example*: "Is it safe to book?"
  - *Response*: Explains AI conflict prevention system

- **Find Rinks**: Questions about ice rink locations
  - *Example*: "Where are the rinks?"
  - *Response*: Directs to Rinks page with location info

- **Cancellation**: Questions about modifying or rescheduling
  - *Example*: "Can I reschedule?"
  - *Response*: Explains 24-hour cancellation policy

- **Account Help**: Questions about login, passwords, profiles
  - *Example*: "I forgot my password"
  - *Response*: Provides account recovery guidance

### 2. **Escalation System**
The engine automatically flags messages for admin review when:

- **Escalation Keywords Detected**:
  - refund, charged, payment failed, double booked, wrong time
  - legal, complaint, personal info, security, fraud
  - Any financial or legal issues

- **Low Confidence Matches** (Unknown intent)
  - If user question doesn't match any intent well
  - Automatically escalates for human review

- **Admin Button Display**:
  - Shows immediately if escalation is needed
  - Shows after 2 user messages in normal conversation
  - Click sends user to contact page

### 3. **Chat History & Privacy**

**Persistent Storage**:
- Stores up to 100 messages per session in localStorage
- Key: `skatenow_chat_threads`
- Each message includes timestamp and escalation flag

**Automatic Redaction**:
The engine redacts sensitive personal information:
- Email addresses → `[EMAIL REDACTED]`
- Phone numbers → `[PHONE REDACTED]`
- Social Security Numbers → `[SSN REDACTED]`
- Credit card numbers → `[CARD REDACTED]`

**Usage**:
```javascript
// Clear chat history if needed
ChatHistory.clear();

// Access all messages
const allMessages = ChatHistory.getAll();
```

## Implementation Details

### Core Objects

#### `AIResponseEngine`
Handles intent detection and response generation:
```javascript
// Detect intent from user message
const result = AIResponseEngine.detectIntent("How much is coaching?");
// Returns: {
//   intent: 'pricing',
//   response: 'Great question! SkateNow pricing...',
//   needsEscalation: false,
//   confidence: 0.9
// }

// Redact personal info
const safe = AIResponseEngine.redactPersonalInfo(userMessage);
```

#### `ChatHistory`
Manages message persistence and privacy:
```javascript
// Save a message
ChatHistory.saveMessage(userMsg, aiResponse, needsEscalation);

// Get all stored messages
const messages = ChatHistory.getAll();

// Clear history
ChatHistory.clear();
```

### Confidence Scoring
Each intent has:
- **Keyword list**: Words that indicate the intent
- **Confidence weight**: 0.85-0.9 base score
- **Scoring formula**: (matching_keywords / total_keywords) × confidence_weight

Minimum threshold for auto-response: 0.3 confidence
Below threshold → escalates to admin

## Widget Integration

The floating chatbot widget:
1. Creates messages and sends them to AI engine
2. Displays AI responses with natural conversation flow
3. Saves messages to localStorage with redaction
4. Shows "📞 Talk to Admin" button when appropriate
5. Provides typing indicator for better UX

### Usage in HTML
No changes needed! The widget is initialized automatically on page load via `initChatbot()`.

## Admin Features

### For Support Team
- Monitor escalated conversations
- Access redacted chat history
- Identify common support issues from intent distribution
- Low confidence messages indicate knowledge gaps

### Improving the Engine
To add new intents or keywords:
1. Edit `AIResponseEngine.intents` in script.js
2. Add new intent object with keywords and response
3. No API calls needed - local keyword matching only

Example:
```javascript
refund_policy: {
    keywords: ['refund', 'money back', 'reimbursement'],
    response: 'Here\'s our refund policy...',
    confidence: 0.9
}
```

## Privacy Compliance

✅ **No External APIs**: All processing is local  
✅ **No Data Sent to Third Parties**: Operates entirely client-side  
✅ **Automatic Redaction**: Personal info protected in storage  
✅ **Session-Based**: Messages only stored during browser session  
✅ **User Control**: Can be cleared via `ChatHistory.clear()`

## Performance

- **Response Time**: 50-200ms (simulated thinking)
- **Storage**: localStorage (typically 5-10MB available)
- **Max Messages**: 100 per session
- **Load Impact**: Minimal (no external requests)

## Testing Scenarios

### Test Intent Detection
```javascript
// In browser console
AIResponseEngine.detectIntent("How much does coaching cost?")
AIResponseEngine.detectIntent("I was double-booked!")
AIResponseEngine.detectIntent("Can I become a coach?")
```

### Test History
```javascript
// View all messages
console.log(ChatHistory.getAll());

// Clear history
ChatHistory.clear();
```

### Test Escalation
```javascript
// These should escalate:
AIResponseEngine.detectIntent("I need a refund!");
AIResponseEngine.detectIntent("There's a security issue");
AIResponseEngine.detectIntent("Help me with my payment");
```

## Next Steps

1. **Monitor Escalations**: Track which messages get escalated
2. **Improve Responses**: Refine response text based on user feedback
3. **Add Intents**: Add new intent categories as needed
4. **Analyze Patterns**: Review chat history to find improvement areas
5. **Integration**: Connect escalated messages to ticket system if desired

---

**Created**: Based on enhanced chatbot widget implementation  
**Status**: Fully integrated and tested  
**No external dependencies required**
