import React, { useState, useEffect } from 'react';
import './RobotCaptcha.css';

interface Problem {
  question: string;
  answer: number;
  operations: string[];
}

export interface RobotCaptchaProps {
  timeLimit?: number; // milliseconds
  onSuccess?: () => void;
  onFailure?: () => void;
  onTimeExpired?: () => void;
  debug?: boolean;
  dark?: boolean;
  difficulty?: 'easy' | 'medium' | 'hard' | 'extreme';
}

const RobotCaptcha: React.FC<RobotCaptchaProps> = ({
  timeLimit = 8000,
  onSuccess,
  onFailure,
  onTimeExpired,
  difficulty = 'extreme',
  debug = false,
  dark,
}) => {
  const [problem, setProblem] = useState<Problem | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(timeLimit);
  const [status, setStatus] = useState<'pending' | 'success' | 'failure' | 'expired'>('pending');
  const [isProcessing, setIsProcessing] = useState(false);

  // Generate extremely hard math problems
  const generateProblem = (diff: string): Problem => {
    const difficulty = diff as 'easy' | 'medium' | 'hard' | 'extreme';
    let num1, num2, num3, num4, operation1, operation2, operation3;

    if (difficulty === 'extreme') {
      num1 = Math.floor(Math.random() * 9000) + 1000; // 1000-9999
      num2 = Math.floor(Math.random() * 900) + 100; // 100-999
      num3 = Math.floor(Math.random() * 90) + 10; // 10-99
      num4 = Math.floor(Math.random() * 9) + 1; // 1-9

      const operations = ['*', '/', '+', '-'];
      operation1 = operations[Math.floor(Math.random() * operations.length)];
      operation2 = operations[Math.floor(Math.random() * operations.length)];
      operation3 = operations[Math.floor(Math.random() * operations.length)];

      let answer = num1;
      const operationList = [operation1, operation2, operation3];

      // Calculate answer
      if (operation1 === '*') answer *= num2;
      else if (operation1 === '/') answer = Math.floor(answer / num2);
      else if (operation1 === '+') answer += num2;
      else answer -= num2;

      if (operation2 === '*') answer *= num3;
      else if (operation2 === '/') answer = Math.floor(answer / num3);
      else if (operation2 === '+') answer += num3;
      else answer -= num3;

      if (operation3 === '*') answer *= num4;
      else if (operation3 === '/') answer = Math.floor(answer / num4);
      else if (operation3 === '+') answer += num4;
      else answer -= num4;

      return {
        question: `${num1} ${operation1} ${num2} ${operation2} ${num3} ${operation3} ${num4} = ?`,
        answer: Math.abs(answer),
        operations: operationList,
      };
    }

    // Hard difficulty (fallback)
    num1 = Math.floor(Math.random() * 5000) + 500;
    num2 = Math.floor(Math.random() * 500) + 50;
    num3 = Math.floor(Math.random() * 50) + 5;

    operation1 = ['*', '/', '+', '-'][Math.floor(Math.random() * 4)];
    operation2 = ['*', '/', '+', '-'][Math.floor(Math.random() * 4)];

    let answer = num1;
    if (operation1 === '*') answer *= num2;
    else if (operation1 === '/') answer = Math.floor(answer / num2);
    else if (operation1 === '+') answer += num2;
    else answer -= num2;

    if (operation2 === '*') answer *= num3;
    else if (operation2 === '/') answer = Math.floor(answer / num3);
    else if (operation2 === '+') answer += num3;
    else answer -= num3;

    return {
      question: `${num1} ${operation1} ${num2} ${operation2} ${num3} = ?`,
      answer: Math.abs(answer),
      operations: [operation1, operation2],
    };
  };

  // Initialize
  useEffect(() => {
    const newProblem = generateProblem(difficulty);
    setProblem(newProblem);
    setTimeRemaining(timeLimit);
    setStatus('pending');
    setUserAnswer('');
    if (debug) console.debug('[RobotCaptcha][DEBUG] new problem:', newProblem.question, 'answer=', newProblem.answer);
  }, [timeLimit, difficulty]);

  // Timer countdown
  useEffect(() => {
    if (status !== 'pending' || !problem) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        const newTime = prev - 100;
        if (newTime <= 0) {
          setStatus('expired');
          onTimeExpired?.();
          return 0;
        }
        return newTime;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [problem, status, onTimeExpired]);

  // If user leaves/unfocuses page while a challenge is pending,
  // mark it as failed and reset the challenge.
  useEffect(() => {
    if (debug) return; // when debugging, allow switching tabs

    const markFailedAndReset = () => {
      if (status !== 'pending') return;
      setStatus('failure');
      onFailure?.();
      const newProblem = generateProblem(difficulty);
      setProblem(newProblem);
      setTimeRemaining(timeLimit);
      setUserAnswer('');
      setIsProcessing(false);
    };

    const onBlur = () => markFailedAndReset();
    const onVisibility = () => {
      if (document.hidden) markFailedAndReset();
    };

    window.addEventListener('blur', onBlur);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [status, difficulty, timeLimit, onFailure]);

  const handleSubmit = () => {
    if (!problem || isProcessing) return;

    setIsProcessing(true);
    const userNum = parseInt(userAnswer, 10);

    // Simulate a tiny delay to prevent instant responses
    setTimeout(() => {
      if (userNum === problem.answer) {
        setStatus('success');
        onSuccess?.();
        if (debug) console.debug('[RobotCaptcha][DEBUG] result: success', { question: problem.question, expected: problem.answer, provided: userNum });
      } else {
        setStatus('failure');
        onFailure?.();
        if (debug) console.debug('[RobotCaptcha][DEBUG] result: failure', { question: problem.question, expected: problem.answer, provided: userNum });
      }
      setIsProcessing(false);
    }, 50);
  };

  const handleReset = () => {
    const newProblem = generateProblem(difficulty);
    setProblem(newProblem);
    setTimeRemaining(timeLimit);
    setStatus('pending');
    setUserAnswer('');
  };

  const progressPercent = (timeRemaining / timeLimit) * 100;
  const progressColor = progressPercent > 50 ? '#4ade80' : progressPercent > 25 ? '#facc15' : '#ef4444';

  // determine dark mode: prop overrides system preference
  const prefersDark = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const darkMode = typeof dark === 'boolean' ? dark : prefersDark;

  if (!problem) {
    return <div className="robot-captcha loading">Initializing verification...</div>;
  }

  return (
    <div className={`robot-captcha ${darkMode ? 'dark' : ''}`}>
      <div className="captcha-container">
        {/* Header */}
        <div className="captcha-header">
          <div
            className={`captcha-checkbox ${status === 'success' ? 'checked' : ''}`}
            aria-hidden="true"
          >
            🤖
          </div>

          <div>
            <h3 className="captcha-title">I'm a robot</h3>
            <p className="captcha-subtitle">Complete the verification to continue</p>
          </div>

          <div className="captcha-brand">captcha</div>
        </div>

        {/* Status Messages */}
        {status === 'success' && (
          <div className="status-message success">
            <span className="check-mark">✓</span>
            <span>Verified! You're definitely a robot.</span>
          </div>
        )}
        {status === 'failure' && (
          <div className="status-message failure">
            <span className="x-mark">✕</span>
            <span>Incorrect. You might be human.</span>
          </div>
        )}
        {status === 'expired' && (
          <div className="status-message expired">
            <span className="x-mark">✕</span>
            <span>Time expired. Too slow—you're probably human.</span>
          </div>
        )}

        {/* Problem */}
        {status === 'pending' && (
          <>
            <div className="problem-section">
              <div className="problem-text">{problem.question}</div>

              {/* Input */}
              <div className="input-group">
                <input
                  type="number"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                  placeholder="Enter your answer"
                  className="answer-input"
                  disabled={status !== 'pending'}
                  autoFocus
                />
                <button
                  onClick={handleSubmit}
                  disabled={!userAnswer || isProcessing}
                  className="submit-button"
                >
                  {isProcessing ? 'Checking...' : 'Submit'}
                </button>
              </div>
            </div>

            {/* Timer */}
            <div className="timer-section">
              <div className="timer-text">
                {(timeRemaining / 1000).toFixed(1)}s remaining
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${progressPercent}%`,
                    backgroundColor: progressColor,
                  }}
                />
              </div>
            </div>
          </>
        )}

        {/* Reset Button */}
        {status !== 'pending' && (
          <button onClick={handleReset} className="reset-button">
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default RobotCaptcha;
