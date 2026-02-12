# AI Engine Testing Guide

## Quick Test in Browser Console

Open any SkateNow page and use the browser console (F12) to test:

### Test 1: Basic Intent Detection
```javascript
// Test pricing intent
const result1 = AIResponseEngine.detectIntent("How much does coaching cost?");
console.log(result1);
// Expected: pricing intent with 0.9+ confidence

// Test booking intent
const result2 = AIResponseEngine.detectIntent("How do I book a session?");
console.log(result2);
// Expected: booking intent

// Test coach onboarding
const result3 = AIResponseEngine.detectIntent("Can I become a coach on SkateNow?");
console.log(result3);
// Expected: coach_onboarding intent
```

### Test 2: Escalation Detection
```javascript
// These should trigger escalation (needsEscalation = true)
AIResponseEngine.detectIntent("I need a refund!");
// Should show: needsEscalation: true

AIResponseEngine.detectIntent("There was a payment error");
// Should show: needsEscalation: true

AIResponseEngine.detectIntent("Double booking happened to me");
// Should show: needsEscalation: true
```

### Test 3: Personal Info Redaction
```javascript
// Test email redaction
AIResponseEngine.redactPersonalInfo("Contact me at john@example.com");
// Output: "Contact me at [EMAIL REDACTED]"

// Test phone redaction
AIResponseEngine.redactPersonalInfo("Call me at 555-123-4567");
// Output: "Call me at [PHONE REDACTED]"

// Test credit card redaction
AIResponseEngine.redactPersonalInfo("My card is 1234-5678-9012-3456");
// Output: "My card is [CARD REDACTED]"
```

### Test 4: Chat History
```javascript
// Get all stored messages
const allMsgs = ChatHistory.getAll();
console.log(allMsgs);
// Shows array of {timestamp, user, ai, needsEscalation}

// Clear history
ChatHistory.clear();
console.log("History cleared");

// Verify it's empty
console.log(ChatHistory.getAll());
// Should return empty array
```

## Widget Functionality Test

1. **Open Chat Widget**
   - Click the 💬 bubble in bottom right
   - Should show welcome message with 7 topics
   - Input field should focus automatically

2. **Test Intent Responses**
   - Type "How much is coaching?" → Should get pricing response
   - Type "How do I book?" → Should get booking response
   - Type "Can I be a coach?" → Should get coach onboarding response
   - Type "Is it safe?" → Should get trust/safety response

3. **Test Escalation Display**
   - Type "I need a refund" → Should show admin button and "Flagged for admin review"
   - Type "I was double-booked" → Should escalate
   - Click "📞 Talk to Admin" → Should navigate to contact page

4. **Test History Persistence**
   - Type 2-3 messages in the chat
   - Close the widget (X button)
   - Reopen the widget
   - Should show previous messages
   - Admin button should appear after 2 user messages

5. **Test Typing Indicator**
   - Send a message
   - Should see "..." typing indicator
   - AI response should appear after 50-200ms

## Expected Behaviors

### Intent Detection
| Input | Expected Intent | Confidence |
|-------|-----------------|-----------|
| "price" | pricing | 0.9 |
| "book a session" | booking | 0.9 |
| "become a coach" | coach_onboarding | 0.9 |
| "is it safe" | trust_safety | 0.9 |
| "where's the rink" | find_rinks | 0.9 |
| "cancel my lesson" | cancellation | 0.85 |
| "login help" | account_help | 0.85 |
| "random text" | unknown | 0.2 (escalates) |

### Escalation Triggers
```
- "refund"
- "charged" or "payment failed"
- "double booked"
- "wrong time" or "wrong amount"
- "legal" or "complaint"
- "security" or "fraud"
- Unknown intents (< 0.3 confidence)
- After 2+ messages in conversation
```

### Admin Button Appears When
- Escalation keyword detected → immediately
- Unknown intent → immediately
- Normal conversation → after 2 user messages
- Click → navigates to /contact.html

## localStorage Structure

**Storage Key**: `skatenow_chat_threads`

**Format**:
```json
[
  {
    "timestamp": "2024-01-15T10:30:00.000Z",
    "user": "[EMAIL REDACTED] please fix this",
    "ai": "I understand this needs special attention...",
    "needsEscalation": true
  },
  {
    "timestamp": "2024-01-15T10:31:00.000Z",
    "user": "How much does it cost?",
    "ai": "Great question! SkateNow pricing...",
    "needsEscalation": false
  }
]
```

**Max Storage**: 100 messages per browser session
**Auto-Redaction**: Email, phone, SSN, credit cards

## Performance Metrics

| Metric | Expected | Actual |
|--------|----------|--------|
| Intent detection latency | <50ms | ⏳ Test: `console.time()` |
| Response simulation | 50-200ms | Random delay built-in |
| Storage write | <10ms | ⏳ Test localStorage performance |
| Widget load time | <100ms | ⏳ Check DevTools timeline |

## Debugging Commands

```javascript
// View all intents
Object.keys(AIResponseEngine.intents).forEach(k => console.log(k));

// Test scoring for specific message
const msg = "How much for lessons?";
const intents = AIResponseEngine.intents;
for (const [name, data] of Object.entries(intents)) {
  const matches = data.keywords.filter(k => msg.includes(k)).length;
  const score = (matches / data.keywords.length) * data.confidence;
  console.log(`${name}: ${score.toFixed(2)}`);
}

// View escalation keywords
console.log("Escalation triggers:", AIResponseEngine.escalationKeywords);

// Simulate full user message flow
const userMsg = "I can't log in";
const result = AIResponseEngine.detectIntent(userMsg);
ChatHistory.saveMessage(userMsg, result.response, result.needsEscalation);
console.log("Saved message:", ChatHistory.getAll().pop());
```

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Chat not showing | Check if browser is blocking localStorage |
| Escalation not triggered | Verify keyword is in `escalationKeywords` array |
| History not persisting | Check localStorage quota (usually 5-10MB) |
| Redaction not working | Verify regex patterns match format |
| Admin button missing | Check response count and needsEscalation flag |

## Browser Compatibility

| Browser | localStorage | Works? |
|---------|-------------|--------|
| Chrome | ✅ Yes | ✅ |
| Firefox | ✅ Yes | ✅ |
| Safari | ✅ Yes | ✅ |
| Edge | ✅ Yes | ✅ |
| IE11 | ⚠️ Limited | ⚠️ Basic |

## Data Privacy Checklist

- ✅ No external API calls
- ✅ All processing local to browser
- ✅ Automatic PII redaction
- ✅ User can clear history anytime
- ✅ Session-based storage
- ✅ No tracking/analytics

---

**Last Updated**: Based on integrated AI Engine v1.0  
**Test Environment**: All modern browsers  
**Note**: localStorage persists until user clears browser data
