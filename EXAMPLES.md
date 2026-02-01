# Advanced Usage Examples

## Example 1: Basic Integration

```jsx
import { RobotCaptcha } from 'i-am-a-robot';

export function BasicExample() {
  return (
    <RobotCaptcha
      onSuccess={() => console.log('Robot verified!')}
      onFailure={() => console.log('Not verified')}
    />
  );
}
```

## Example 2: With Custom Callbacks and State

```jsx
import { useState } from 'react';
import { RobotCaptcha } from 'i-am-a-robot';

export function StatefulExample() {
  const [isVerified, setIsVerified] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleSuccess = () => {
    setIsVerified(true);
    console.log('🤖 User is verified as a robot!');
  };

  const handleFailure = () => {
    setAttempts(prev => prev + 1);
    console.log(`Attempt ${attempts + 1} failed`);
  };

  const handleTimeout = () => {
    setAttempts(prev => prev + 1);
    console.log('Time expired - user too slow');
  };

  return (
    <div>
      {!isVerified ? (
        <RobotCaptcha
          timeLimit={8000}
          difficulty="extreme"
          onSuccess={handleSuccess}
          onFailure={handleFailure}
          onTimeExpired={handleTimeout}
        />
      ) : (
        <div style={{ color: 'green', fontSize: '24px' }}>
          ✓ Successfully verified as robot!
        </div>
      )}

      {attempts > 0 && (
        <p>Failed attempts: {attempts}</p>
      )}
    </div>
  );
}
```

## Example 3: Difficulty Progression

```jsx
import { useState } from 'react';
import { RobotCaptcha } from 'i-am-a-robot';

export function ProgressionExample() {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard' | 'extreme'>('easy');
  const [score, setScore] = useState(0);

  const handleSuccess = () => {
    if (difficulty === 'easy') {
      setDifficulty('medium');
      setScore(prev => prev + 10);
    } else if (difficulty === 'medium') {
      setDifficulty('hard');
      setScore(prev => prev + 25);
    } else if (difficulty === 'hard') {
      setDifficulty('extreme');
      setScore(prev => prev + 50);
    } else {
      setScore(prev => prev + 100);
      alert('🤖 Maximum difficulty passed! Ultimate robot confirmed!');
    }
  };

  return (
    <div>
      <h2>Robot Verification - Progressive Difficulty</h2>
      <p>Score: {score}</p>
      <p>Current Difficulty: {difficulty.toUpperCase()}</p>

      <RobotCaptcha
        difficulty={difficulty}
        timeLimit={difficulty === 'extreme' ? 8000 : difficulty === 'hard' ? 10000 : 15000}
        onSuccess={handleSuccess}
        onFailure={() => alert('Failed! Try again.')}
      />
    </div>
  );
}
```

## Example 4: Form Integration

```jsx
import { useState } from 'react';
import { RobotCaptcha } from 'i-am-a-robot';

export function FormWithCaptcha() {
  const [isRobotVerified, setIsRobotVerified] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isRobotVerified) {
      alert('Please verify you are a robot first');
      return;
    }

    console.log('Form submitted:', formData);
    // Send to server
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '500px' }}>
      <h2>Join Our Bot Community</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          Name:
          <input
            type="text"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          Email:
          <input
            type="email"
            value={formData.email}
            onChange={e => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </label>
      </div>

      {!isRobotVerified && (
        <div style={{ marginBottom: '20px' }}>
          <RobotCaptcha
            onSuccess={() => setIsRobotVerified(true)}
            onFailure={() => alert('Verification failed. Are you really a robot?')}
          />
        </div>
      )}

      {isRobotVerified && (
        <p style={{ color: 'green' }}>✓ Robot verified!</p>
      )}

      <button type="submit" disabled={!isRobotVerified}>
        Submit
      </button>
    </form>
  );
}
```

## Example 5: Custom Styling Override

```jsx
import { RobotCaptcha } from 'i-am-a-robot';
import './custom-robot.css';

export function CustomStyleExample() {
  return (
    <div className="custom-wrapper">
      <RobotCaptcha
        difficulty="hard"
        timeLimit={10000}
      />
    </div>
  );
}

/* custom-robot.css */
.custom-wrapper .robot-captcha {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.custom-wrapper .captcha-container {
  border-color: rgba(255, 255, 255, 0.3);
}

.custom-wrapper .problem-text {
  border-color: rgba(255, 255, 255, 0.4);
  color: white;
  font-weight: 900;
}

.custom-wrapper .submit-button {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}
```

## Example 6: Multiple Captchas on Page

```jsx
import { RobotCaptcha } from 'i-am-a-robot';

export function MultiCaptchaExample() {
  const [verified, setVerified] = useState({
    captcha1: false,
    captcha2: false,
    captcha3: false,
  });

  const handleSuccess = (id: 'captcha1' | 'captcha2' | 'captcha3') => {
    setVerified(prev => ({ ...prev, [id]: true }));
  };

  const allVerified = Object.values(verified).every(v => v);

  return (
    <div>
      <h2>Triple Robot Verification</h2>

      <div style={{ marginBottom: '30px' }}>
        <h3>Challenge 1</h3>
        {verified.captcha1 ? (
          <p style={{ color: 'green' }}>✓ Verified</p>
        ) : (
          <RobotCaptcha
            difficulty="hard"
            onSuccess={() => handleSuccess('captcha1')}
          />
        )}
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h3>Challenge 2</h3>
        {verified.captcha2 ? (
          <p style={{ color: 'green' }}>✓ Verified</p>
        ) : (
          <RobotCaptcha
            difficulty="extreme"
            timeLimit={6000}
            onSuccess={() => handleSuccess('captcha2')}
          />
        )}
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h3>Challenge 3</h3>
        {verified.captcha3 ? (
          <p style={{ color: 'green' }}>✓ Verified</p>
        ) : (
          <RobotCaptcha
            difficulty="extreme"
            timeLimit={5000}
            onSuccess={() => handleSuccess('captcha3')}
          />
        )}
      </div>

      {allVerified && (
        <div style={{
          padding: '20px',
          background: 'green',
          color: 'white',
          borderRadius: '8px',
          textAlign: 'center',
          fontSize: '24px'
        }}>
          🤖 Triple Verified! You're definitely a robot!
        </div>
      )}
    </div>
  );
}
```

## Example 7: With Analytics

```jsx
import { useState } from 'react';
import { RobotCaptcha } from 'i-am-a-robot';

interface CaptchaAnalytics {
  attempts: number;
  successes: number;
  failures: number;
  timeouts: number;
  avgTime?: number;
}

export function AnalyticsExample() {
  const [analytics, setAnalytics] = useState<CaptchaAnalytics>({
    attempts: 0,
    successes: 0,
    failures: 0,
    timeouts: 0,
  });

  const handleSuccess = () => {
    setAnalytics(prev => ({
      ...prev,
      attempts: prev.attempts + 1,
      successes: prev.successes + 1,
    }));
  };

  const handleFailure = () => {
    setAnalytics(prev => ({
      ...prev,
      attempts: prev.attempts + 1,
      failures: prev.failures + 1,
    }));
  };

  const handleTimeout = () => {
    setAnalytics(prev => ({
      ...prev,
      attempts: prev.attempts + 1,
      timeouts: prev.timeouts + 1,
    }));
  };

  const successRate = analytics.attempts > 0
    ? ((analytics.successes / analytics.attempts) * 100).toFixed(1)
    : '0';

  return (
    <div>
      <RobotCaptcha
        onSuccess={handleSuccess}
        onFailure={handleFailure}
        onTimeExpired={handleTimeout}
      />

      <div style={{
        marginTop: '30px',
        padding: '20px',
        background: '#f5f5f5',
        borderRadius: '8px',
        fontFamily: 'monospace',
      }}>
        <h3>Analytics</h3>
        <p>Total Attempts: {analytics.attempts}</p>
        <p>Successes: {analytics.successes}</p>
        <p>Failures: {analytics.failures}</p>
        <p>Timeouts: {analytics.timeouts}</p>
        <p>Success Rate: {successRate}%</p>
      </div>
    </div>
  );
}
```

---

These examples show various ways to integrate `i-am-a-robot` into your application, from basic usage to complex scenarios with state management, form integration, and analytics tracking.
