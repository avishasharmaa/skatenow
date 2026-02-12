# AI Response Engine - Architecture & Flow Diagrams

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      SkateNow Website                            │
│  (index.html, pricing.html, coaches.html, etc.)                 │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ↓
         ┌───────────────────────────────┐
         │   Floating Chat Widget (UI)   │
         │  - Chat bubble (💬)            │
         │  - Message display            │
         │  - Input field                │
         │  - Admin button               │
         └────────────┬────────────────┬─┘
                      │                │
                      ↓                ↓
            ┌─────────────────┐  ┌──────────────┐
            │  AIResponseEngine│  │  ChatHistory │
            ├─────────────────┤  ├──────────────┤
            │ detectIntent()  │  │ getAll()     │
            │ checkEscalation │  │ saveMessage()│
            │ redactPersonalInfo  │ clear()     │
            └────────┬────────┘  └──────┬───────┘
                     │                  │
                     └──────┬───────────┘
                            ↓
                   ┌─────────────────────┐
                   │   localStorage      │
                   │  skatenow_chat_     │
                   │  threads            │
                   └─────────────────────┘
```

## Intent Detection Flow

```
User Message Input
        │
        ↓
┌──────────────────────────┐
│ Convert to lowercase     │
│ Tokenize message         │
└────────────┬─────────────┘
             │
             ↓
┌──────────────────────────────────────┐
│ Check for Escalation Keywords        │
│ - refund, fraud, payment failed      │
│ - double booked, legal, complaint    │
│ - security, etc.                     │
└────────────┬─────────────────────────┘
             │
        ┌────┴────┐
        ↓         ↓
      YES        NO
        │         │
        ↓         ↓
   ┌─────────┐  ┌──────────────────────────┐
   │ESCALATE │  │ Match against 7 intents  │
   │         │  │ - pricing                │
   │ Confidence  │ - booking                │
   │    = 1.0│  │ - coach_onboarding       │
   └─────────┘  │ - trust_safety           │
                │ - find_rinks             │
                │ - cancellation           │
                │ - account_help           │
                └────────┬─────────────────┘
                         │
                         ↓
              ┌────────────────────┐
              │ Calculate Score    │
              │ for each intent    │
              │ (keyword matches % │
              │ × confidence)      │
              └────────┬───────────┘
                       │
                       ↓
            ┌──────────────────────┐
            │ Find Best Match      │
            │ Score threshold: 0.3 │
            └────────┬─────────────┘
                     │
              ┌──────┴──────┐
              ↓             ↓
            YES            NO
             │              │
             ↓              ↓
        ┌─────────┐    ┌──────────┐
        │ Return  │    │ESCALATE  │
        │ Intent  │    │ Unknown  │
        │Response │    │ Intent   │
        └─────────┘    └──────────┘
```

## Confidence Scoring Example

```
Message: "How much does coaching cost?"

Pricing Intent Keywords: 
  price ✓, cost ✓, fee ✗, payment ✗, plan ✗, 
  how much ✓, expensive ✗, affordable ✗, subscription ✗

Matching: 3 out of 9 = 33% match
Base Confidence: 0.9
Score = 0.33 × 0.9 = 0.30 ✓ (meets threshold)

→ Returns pricing intent response
```

## Chat History Flow

```
User types message
        │
        ↓
┌──────────────────────────────┐
│ Detect Intent & Generate     │
│ AI Response                  │
└────────────┬─────────────────┘
             │
             ↓
┌──────────────────────────────────┐
│ Redact Personal Information      │
│ - Mask emails                    │
│ - Mask phone numbers             │
│ - Mask SSN                       │
│ - Mask credit cards              │
└────────────┬─────────────────────┘
             │
             ↓
┌──────────────────────────────────┐
│ Create Message Object:           │
│ {                                │
│   timestamp: ISO string,         │
│   user: redacted message,        │
│   ai: response text,             │
│   needsEscalation: boolean       │
│ }                                │
└────────────┬─────────────────────┘
             │
             ↓
┌──────────────────────────────────┐
│ Add to Array                     │
│ Keep last 100 messages           │
│ (auto-shift if > 100)            │
└────────────┬─────────────────────┘
             │
             ↓
┌──────────────────────────────────┐
│ Save to localStorage             │
│ Key: 'skatenow_chat_threads'     │
│ JSON.stringify(array)            │
└────────────┬─────────────────────┘
             │
             ↓
┌──────────────────────────────────┐
│ Display in Chat UI               │
│ Show typing indicator            │
│ Scroll to bottom                 │
└──────────────────────────────────┘
```

## Escalation Decision Tree

```
                    User Message
                          │
                          ↓
              ┌─────────────────────────┐
              │ Contains Escalation     │
              │ Keywords?               │
              └────┬────────────────────┘
                   │
            ┌──────┴──────┐
            ↓             ↓
           YES            NO
            │              │
            ↓              ↓
      ┌─────────┐     ┌──────────────┐
      │ESCALATE │     │Check Intent  │
      │ ASAP    │     │Confidence    │
      └────┬────┘     └────┬─────────┘
           │               │
           │          ┌────┴────┐
           │          ↓         ↓
           │       >0.3       ≤0.3
           │          │         │
           │          ↓         ↓
           │      ┌───────┐ ┌─────────┐
           │      │Return │ │ESCALATE │
           │      │Intent │ │ Unknown │
           │      └───┬───┘ └────┬────┘
           │          │         │
           └──────────┼─────────┘
                      │
                      ↓
        ┌─────────────────────────────┐
        │ If Escalation Needed:       │
        │ - Set needsEscalation=true  │
        │ - Save to history           │
        │ - Show admin button         │
        └─────────────────────────────┘
```

## Widget State Management

```
Page Load
    │
    ↓
┌─────────────────────────┐
│ Initialize Chatbot      │
│ - Create widget DOM     │
│ - Attach event listeners│
└────────────┬────────────┘
             │
             ↓
    ┌────────────────┐
    │ Chat Closed    │
    │ (default)      │
    └────────┬───────┘
             │
             ↓
    ┌─────────────────────────┐
    │ User clicks chat bubble │
    └────────┬────────────────┘
             │
             ↓
    ┌────────────────────────────┐
    │ Load chat history from     │
    │ localStorage               │
    └────────┬───────────────────┘
             │
             ↓
    ┌────────────────────────────┐
    │ Display previous messages  │
    │ Focus input field          │
    └────────┬───────────────────┘
             │
             ↓
    ┌────────────────────────────┐
    │ Chat Open                  │
    │ - User can type            │
    │ - Send messages            │
    └────────┬───────────────────┘
             │
        ┌────┴────┐
        ↓         ↓
    [Input]   [Admin button]
        │         │
        ↓         ↓
    Process   Navigate to
    Message   contact.html
```

## Redaction Process

```
Original User Message:
"My email is john@example.com and phone is 555-123-4567"
        │
        ↓
┌──────────────────────────────────────┐
│ Apply Redaction Patterns:            │
│                                      │
│ Email regex finds: john@example.com  │
│ → Replace with [EMAIL REDACTED]      │
│                                      │
│ Phone regex finds: 555-123-4567      │
│ → Replace with [PHONE REDACTED]      │
└──────────────────────────────────────┘
        │
        ↓
Redacted Message:
"My email is [EMAIL REDACTED] and phone is [PHONE REDACTED]"
        │
        ↓
Save to localStorage (redacted version only)
```

## Intent Matching Matrix

```
User Query: "Can I become a skating coach on your platform?"

Intent      │ Matching Keywords    │ Score      │ Result
────────────┼──────────────────────┼────────────┼────────────
pricing     │ None (0/9)           │ 0.0        │ ✗ No match
booking     │ None (0/8)           │ 0.0        │ ✗ No match
coach_onb.  │ coach (1/7)           │ 0.13 × 0.9 │ ⚠ Weak
trust_safe  │ None (0/8)           │ 0.0        │ ✗ No match
find_rinks  │ None (0/7)           │ 0.0        │ ✗ No match
cancellation│ None (0/6)           │ 0.0        │ ✗ No match
account_help│ None (0/6)           │ 0.0        │ ✗ No match

Best Match: coach_onboarding (0.13, below 0.3 threshold)
Action: ESCALATE (unknown intent)
```

## Data Flow Diagram

```
┌────────────────────────────────────────────────────────────────┐
│                  Browser (Client-Side)                          │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐                                              │
│  │ User Input   │                                              │
│  └──────┬───────┘                                              │
│         │                                                      │
│         ↓                                                      │
│  ┌────────────────────┐      ┌─────────────────────┐          │
│  │ AIResponseEngine   │      │ Window Object       │          │
│  │                    │      │                     │          │
│  │ - detectIntent()   │──────│ - Access intent     │          │
│  │ - checkEscalation()│      │   results           │          │
│  │ - redactPersonalInfo       │ - Store globals     │          │
│  └────────┬───────────┘      └─────────────────────┘          │
│           │                                                    │
│           ↓                                                    │
│  ┌────────────────────────────────────────┐                  │
│  │ ChatHistory                            │                  │
│  │ - saveMessage()                        │                  │
│  │ - getAll()                             │                  │
│  │ - clear()                              │                  │
│  └────────┬─────────────────────────────┬─┘                  │
│           │                             │                     │
│           ↓                             ↓                     │
│  ┌──────────────────┐      ┌─────────────────────┐           │
│  │ localStorage     │      │ DOM Update          │           │
│  │                  │      │                     │           │
│  │ skatenow_chat_   │      │ - Display messages  │           │
│  │ threads          │      │ - Show admin button │           │
│  │ (JSON array)     │      │ - Scroll view       │           │
│  └──────────────────┘      └─────────────────────┘           │
│                                                               │
└───────────────────────────────────────────────────────────────┘

NOTE: No data leaves the browser!
      No external APIs called!
      All processing is local!
```

## Error Handling Flow

```
Process User Input
        │
        ↓
    Try
    {
        ├─ Check for null/empty → return if empty
        │
        ├─ Lowercase message
        │
        ├─ detectIntent()
        │  ├─ checkEscalation() → may return escalation
        │  └─ Score matching intents
        │
        ├─ Generate response
        │
        ├─ redactPersonalInfo()
        │
        ├─ ChatHistory.saveMessage()
        │
        └─ Display in UI
    }
    Catch (error)
    {
        → Log error to console
        → Show generic response
        → Escalate to admin
    }
```

## Performance Timeline

```
User Action Timeline:

0ms   ─ User types message and clicks send
      │
5ms   ─ detectIntent() runs
      │ └─ Keyword matching on 7 intents
      │ └─ Score calculation
      │
25ms  ─ Response generated
      │ └─ Select appropriate text
      │
30ms  ─ redactPersonalInfo() runs
      │ └─ Regex pattern matching (4 patterns)
      │
35ms  ─ ChatHistory.saveMessage()
      │ └─ JSON.stringify()
      │ └─ localStorage.setItem()
      │
40ms  ─ DOM updated with user message
      │
50ms  ─ Typing indicator shown
      │ └─ Natural delay begins (50-200ms)
      │
150ms ─ Typing indicator hidden
      │
155ms ─ AI response displayed
      │ └─ Message scrolls into view
      │
160ms ─ Admin button shown (if needed)
      │
Total: ~160ms from send to full display
```

---

These diagrams visualize how the AI engine works internally and how data flows through the system. All processing happens locally in the user's browser!
