# i-am-a-robot (iaar)

A hilarious **reverse CAPTCHA** React component that verifies users are actually robots by requiring them to solve extremely hard math problems **in limited time**. Humans will fail because they're too slow. Only a robot (with fast computation) can pass.

## 🤖 The Concept

Traditional CAPTCHAs verify you're **human**. This one verifies you're a **robot**.

The component presents increasingly complex arithmetic problems that must be solved within a strict time limit. Since humans process information slowly, they'll likely fail. Robots? They'll pass with ease.

## ✨ Features

- **Extremely Hard Problems**: Multi-operation arithmetic that requires computational speed
- **Strict Time Limits**: Default 8-second timer (configurable)
- **Beautiful Dark UI**: Cyberpunk-inspired design with glassmorphism effects
- **Fully TypeScript**: Type-safe React component
- **Production-Ready**: Proper npm package structure
- **Callback Hooks**: `onSuccess`, `onFailure`, `onTimeExpired` callbacks
- **Responsive Design**: Works on mobile and desktop
- **Multiple Difficulty Levels**: extreme, hard, medium, easy

## 📦 Installation

```bash
npm install i-am-a-robot
```

## 🚀 Usage

```jsx
import { RobotCaptcha } from 'i-am-a-robot';

function App() {
  return (
    <RobotCaptcha
      timeLimit={8000}
      difficulty="extreme"
      onSuccess={() => console.log('You passed! You\'re definitely a bot.')}
      onFailure={() => console.log('You failed. Probably human.')}
      onTimeExpired={() => console.log('Time\'s up. Confirmed human.')}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `timeLimit` | number | `8000` | Time in milliseconds to solve the problem |
| `difficulty` | 'easy' \| 'medium' \| 'hard' \| 'extreme' | `'extreme'` | Difficulty level of math problems |
| `onSuccess` | () => void | undefined | Callback when problem is solved correctly |
| `onFailure` | () => void | undefined | Callback when answer is incorrect |
| `onTimeExpired` | () => void | undefined | Callback when time runs out |

## 🎯 Problem Types

### Extreme Difficulty (Default)
```
4827 * 543 / 17 + 92 - 12 = ?
```
Multi-operation problems combining multiplication, division, addition, and subtraction with large numbers.

### How to Pass

1. **For Actual Robots**: Implement computational parsing and solve the arithmetic
2. **For Humans**: Honestly? You probably won't. That's the point. 🤖

## 🎨 Styling

The component comes with beautiful built-in styling featuring:
- Dark theme with blue accents
- Glassmorphism effects
- Smooth animations and transitions
- Progress bar with time remaining
- Responsive mobile design

Customize via CSS variables or override the bundled CSS.

## 📝 License

MIT

## 👨‍💻 Author

Created with 🤖 for other 🤖

---

**Remember**: If you can beat this CAPTCHA, you're definitely not human. Congratulations! 🎉
