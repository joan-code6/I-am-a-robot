import React, { useState } from 'react';
import RobotCaptcha from '../src/RobotCaptcha';
import '../src/RobotCaptcha.css';

export default function Demo() {
  const [result, setResult] = useState<string>('');
  const [attempts, setAttempts] = useState(0);

  return (
        <RobotCaptcha
          onSuccess={() => {
            setResult('✓ SUCCESS! You passed! You\'re definitely a robot! 🤖');
            setAttempts((a) => a + 1);
          }}
          onFailure={() => {
            setResult('✕ FAILED! Wrong answer. Too human of you. 👤');
            setAttempts((a) => a + 1);
          }}
          onTimeExpired={() => {
            setResult('✕ TIMEOUT! Too slow. Confirmed human. ⏰');
            setAttempts((a) => a + 1);
          }}
          debug={true}
          dark={true}
        />
  );
}
