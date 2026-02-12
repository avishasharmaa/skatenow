# 🚀 AI Engine Quick Reference

## What's New

The SkateNow chatbot now uses a **rule-based AI engine** to provide intelligent responses without external APIs.

## How It Works

```
User types message
    ↓
AIResponseEngine detects intent (pricing, booking, etc.)
    ↓
Check for escalation keywords
    ↓
Generate appropriate response
    ↓
Save to localStorage with redaction
    ↓
Display in chat with history
```

## The 7 Intent Categories

1. **Pricing** - "How much?" → Pricing info
2. **Booking** - "How do I book?" → Booking instructions
3. **Coach Onboarding** - "Can I teach?" → Coach signup guide
4. **Trust & Safety** - "Is it safe?" → Security assurance
5. **Find Rinks** - "Where are rinks?" → Location finder
6. **Cancellation** - "Can I reschedule?" → Policy info
7. **Account Help** - "Password reset?" → Account guidance

## When to Escalate

**Automatic escalation for**:
- 🚨 Payment issues: refund, charged, payment failed
- 🚨 Booking problems: double booked, wrong time
- 🚨 Legal/complaints: lawsuit, fraud, complaint
- 🚨 Security: suspicious activity, hacked account
- ❓ Unknown: Unclear or unusual questions

**Also shows admin button**:
- After 2+ user messages (offer support option)

## Privacy

**Auto-redacted**:
- Emails → `[EMAIL REDACTED]`
- Phones → `[PHONE REDACTED]`  
- SSN → `[SSN REDACTED]`
- Cards → `[CARD REDACTED]`

**Stored**:
- localStorage only
- Up to 100 messages
- User can clear anytime

## Console Testing

```javascript
// Test an intent
AIResponseEngine.detectIntent("How much?")

// Test escalation
AIResponseEngine.detectIntent("I need a refund")

// View history
ChatHistory.getAll()

// Clear history
ChatHistory.clear()
```

## Widget Features

| Feature | Status |
|---------|--------|
| 💬 Chat bubble | ✅ Always visible |
| 🤖 Intent detection | ✅ Automatic |
| 📞 Admin button | ✅ Shows when needed |
| 💾 Chat history | ✅ Persists in browser |
| 🔒 PII redaction | ✅ Automatic |
| ⚡ No APIs | ✅ 100% client-side |

## Files Modified

- `script.js` - Added AIResponseEngine + ChatHistory (187 new lines)

## Files Created

- `AI_ENGINE_SUMMARY.md` - Full documentation
- `AI_ENGINE_TESTING.md` - Testing guide
- `IMPLEMENTATION_SUMMARY.md` - Implementation details
- This file - Quick reference

## Key Numbers

| Metric | Value |
|--------|-------|
| Intent categories | 7 |
| Escalation keywords | 15+ |
| Max chat messages | 100 per session |
| Response simulation | 50-200ms |
| Redaction patterns | 4 types |
| Confidence threshold | 0.3 (below = escalate) |

## Live Status

✅ Active on all pages  
✅ No errors  
✅ Ready to test  
✅ Privacy compliant  
✅ No external dependencies  

---

**Questions?** See `AI_ENGINE_SUMMARY.md` for detailed documentation.  
**Want to test?** See `AI_ENGINE_TESTING.md` for console examples.
