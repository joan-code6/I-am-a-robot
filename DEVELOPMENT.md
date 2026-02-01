# Development Guide

## Project Structure

```
i-am-a-robot/
├── src/
│   ├── RobotCaptcha.tsx      # Main component
│   ├── RobotCaptcha.css      # Component styles
│   └── index.ts              # Package exports
├── example/
│   └── Demo.tsx              # Usage example
├── dist/                     # Compiled output (gitignored, created by build)
├── package.json              # NPM package metadata
├── tsconfig.json             # TypeScript configuration
├── README.md                 # User documentation
├── NPM_PUBLISHING.md         # NPM publishing guide
├── CHANGELOG.md              # Version history
├── LICENSE                   # MIT License
└── .gitignore                # Git ignore rules
```

## Setup

```bash
# Install dependencies
npm install

# Development mode (watch for changes)
npm run dev

# Build for production
npm run build
```

## Component Props

```typescript
interface RobotCaptchaProps {
  timeLimit?: number;                    // Time to solve (ms), default: 8000
  difficulty?: 'easy' | 'medium' | 'hard' | 'extreme'; // Problem difficulty, default: 'extreme'
  onSuccess?: () => void;                // Called when problem solved correctly
  onFailure?: () => void;                // Called when answer is wrong
  onTimeExpired?: () => void;            // Called when time runs out
}
```

## Problem Generation

The component generates math problems with increasing complexity:

### Extreme (Default)
- 4 operands, 3 operators
- Operands up to 9999
- Operations: `+`, `-`, `*`, `/`
- Example: `8234 * 567 / 12 + 89 = ?`

### Hard
- 3 operands, 2 operators
- Operands up to 5000
- Example: `4567 + 234 * 23 = ?`

### Medium/Easy
- Simpler variations for testing

## Styling

The component uses:
- **CSS Grid/Flexbox**: For layout
- **CSS Variables**: For theming (extendable)
- **Gradients**: For backgrounds
- **Glassmorphism**: Modern frosted glass effect
- **Animations**: Smooth transitions and entrance effects

Override styles by:
1. Including your own CSS after importing
2. Using CSS specificity to override `.robot-captcha` classes
3. Or modify `RobotCaptcha.css` directly

## Key Features

### 1. **Problem Complexity**
   - Problems are intentionally hard to solve manually
   - Designed to require computation
   - Random problem generation each attempt

### 2. **Time Pressure**
   - Default 8-second timer
   - Visual progress bar showing time remaining
   - Color changes (green → yellow → red) as time runs out
   - Strict fail on timeout

### 3. **Accessibility**
   - Keyboard input support (Enter to submit)
   - Responsive design for mobile
   - Clear visual feedback for all states
   - Proper disabled states

### 4. **User Experience**
   - Beautiful dark cyberpunk UI
   - Smooth animations
   - Clear success/failure messages
   - "Try Again" button for retry

## Testing Ideas

```javascript
// Test success case
<RobotCaptcha
  timeLimit={10000}
  difficulty="easy"
  onSuccess={() => console.log('Passed')}
/>

// Test timeout
<RobotCaptcha
  timeLimit={1000}  // Very short
  onTimeExpired={() => console.log('Timed out')}
/>

// Test failure
<RobotCaptcha
  onFailure={() => console.log('Wrong answer')}
/>
```

## Future Enhancements

Possible improvements:
- [ ] Support for other problem types (cryptography, algorithms)
- [ ] Difficulty progression (gets harder with each attempt)
- [ ] Leaderboard for fastest solvers
- [ ] Different themes/color schemes
- [ ] Score calculation based on speed
- [ ] Statistics tracking
- [ ] More complex problem types

## License

MIT - Feel free to use and modify!
