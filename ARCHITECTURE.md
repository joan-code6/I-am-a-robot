# i-am-a-robot Flow Diagram

## User Flow

```
┌─────────────────────────────────────────────────────┐
│       User sees Robot CAPTCHA Component             │
│                                                     │
│  ┌──────────────────────────────────────────────┐  │
│  │  🤖 Robot Verification                       │  │
│  │  Solve this problem to prove you're not human│  │
│  │                                              │  │
│  │  8234 * 567 / 12 + 89 = ?                   │  │
│  │                                              │  │
│  │  [Input field] [Submit Button]               │  │
│  │                                              │  │
│  │  ⏱️  7.8s remaining [████████░░░░]          │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
              ↓
        User Attempts to Solve
              ↓
    ┌─────────────────────┐
    │   Time Check        │
    │                     │
    │  ├─ Time expired? → TIMEOUT → ✕ FAILURE
    │  │
    │  └─ Time OK?
    │      ↓
    │    Answer Check
    │      ├─ Correct? → ✓ SUCCESS
    │      └─ Wrong?  → ✕ FAILURE
    │
    └─────────────────────┘
         ↓
    ┌─────────────────────────────────┐
    │   Display Result                │
    │   - Success: "You're a robot!" │
    │   - Failure: "Too human"       │
    │   - Timeout: "Too slow"        │
    │                                 │
    │   [Try Again Button]            │
    └─────────────────────────────────┘
```

## Component Architecture

```
RobotCaptcha.tsx
│
├─ Problem Generation
│  ├─ generateProblem()
│  │  ├─ Difficulty: extreme (4 operands, 3 operators)
│  │  ├─ Operands: up to 9999
│  │  ├─ Operations: +, -, *, /
│  │  └─ Calculation: Left-to-right evaluation
│  │
│  └─ Math Functions
│     ├─ Multiplication
│     ├─ Division (integer)
│     ├─ Addition
│     └─ Subtraction
│
├─ State Management
│  ├─ problem (current math problem)
│  ├─ userAnswer (user input)
│  ├─ timeRemaining (countdown timer)
│  ├─ status (pending|success|failure|expired)
│  └─ isProcessing (submit button state)
│
├─ Timer Logic
│  ├─ Initialize on mount
│  ├─ Decrement every 100ms
│  ├─ Update progress bar color
│  └─ Trigger timeout at 0
│
├─ Input Handling
│  ├─ onKeyPress: Enter to submit
│  ├─ onChange: Update user answer
│  └─ onClick: Submit button
│
├─ Validation
│  ├─ Parse user input as integer
│  ├─ Compare to correct answer
│  └─ Call appropriate callback
│
└─ Rendering
   ├─ RobotCaptcha.css (styling)
   │  ├─ Dark theme
   │  ├─ Animations
   │  ├─ Responsive layout
   │  └─ Glassmorphism effects
   │
   └─ JSX Elements
      ├─ Header
      ├─ Status Message
      ├─ Problem Display
      ├─ Input Form
      ├─ Progress Bar
      └─ Action Button
```

## Difficulty Progression

```
┌─────────────────────────────────────────────────────┐
│           Problem Difficulty Levels                │
├─────────────────────────────────────────────────────┤
│                                                     │
│  EXTREME (Default)                                  │
│  ┌─────────────────────────────────────────────┐  │
│  │ 4 Operands | 3 Operators                    │  │
│  │ Range: 1 - 9999                             │  │
│  │ Example: 8234 * 567 / 12 + 89 = 467119    │  │
│  │ Human Time: 30+ seconds                     │  │
│  │ Robot Time: < 1 second                      │  │
│  └─────────────────────────────────────────────┘  │
│                                                     │
│  HARD                                               │
│  ┌─────────────────────────────────────────────┐  │
│  │ 3 Operands | 2 Operators                    │  │
│  │ Range: 1 - 5000                             │  │
│  │ Example: 4567 + 234 * 23 = 10949           │  │
│  │ Human Time: 15+ seconds                     │  │
│  │ Robot Time: < 0.5 seconds                   │  │
│  └─────────────────────────────────────────────┘  │
│                                                     │
│  MEDIUM                                             │
│  ┌─────────────────────────────────────────────┐  │
│  │ 2 Operands | 1 Operator                     │  │
│  │ Simple multiplication or division           │  │
│  │ Human Time: 5+ seconds                      │  │
│  │ Robot Time: < 0.1 seconds                   │  │
│  └─────────────────────────────────────────────┘  │
│                                                     │
│  EASY                                               │
│  ┌─────────────────────────────────────────────┐  │
│  │ Basic arithmetic                            │  │
│  │ Testing/debugging only                      │  │
│  │ Human Time: 1 second                        │  │
│  │ Robot Time: instant                         │  │
│  └─────────────────────────────────────────────┘  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

## State Machine

```
                    ┌──────────────┐
                    │   PENDING    │ ← Initial State
                    └──────┬───────┘
                           │
                    ┌──────┴──────────────┬──────────┐
                    │                     │          │
            Solve Correctly      Wrong Answer   Time Expired
                    │                     │          │
                    ▼                     ▼          ▼
            ┌──────────────┐    ┌─────────────┐  ┌─────────┐
            │   SUCCESS    │    │   FAILURE   │  │ EXPIRED │
            └──────────────┘    └─────────────┘  └─────────┘
                    │                │                │
                    └────────┬───────┴────────┬──────┘
                             │                │
                      Show Result Message    Show Status
                      Enable "Try Again"     Enable "Try Again"
                             │                │
                             └────────┬───────┘
                                      │
                             ┌────────▼────────┐
                             │  User Clicks    │
                             │  "Try Again"    │
                             └────────┬────────┘
                                      │
                    ┌─────────────────┴─────────────────┐
                    │ Reset Component                   │
                    │ - Generate new problem            │
                    │ - Reset timer                     │
                    │ - Clear input                     │
                    │ - Return to PENDING state         │
                    └─────────────────┬─────────────────┘
                                      │
                                      ▼
                            (Back to PENDING)
```

## Callback Flow

```
Component Initialization
        ↓
Problem Generated
        ↓
Timer Started
        ↓
    ┌───┴────────────────────┬─────────────────┐
    │                         │                 │
User Submits Answer       Timer Expires      User Gives Up
    │                         │                 │
    ├─ Correct Answer         └─ onTimeExpired()
    │  └─ onSuccess()
    │
    └─ Wrong Answer
       └─ onFailure()
```

---

## Component Props Flow

```
Parent Component
        │
        ├─ timeLimit (8000ms)  ────────→ Timer Setup
        │
        ├─ difficulty ('extreme') ────→ Problem Generation
        │
        ├─ onSuccess ────────→ Success Callback Handler
        │
        ├─ onFailure ────────→ Failure Callback Handler
        │
        └─ onTimeExpired ────→ Timeout Callback Handler


Example Usage:
<RobotCaptcha
  timeLimit={8000}
  difficulty="extreme"
  onSuccess={handleSuccess}
  onFailure={handleFailure}
  onTimeExpired={handleTimeout}
/>
```
