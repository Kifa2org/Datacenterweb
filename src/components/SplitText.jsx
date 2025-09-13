import React, { useEffect, useState } from 'react';

const SplitText = ({ text, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <span className={`split-text ${className}`}>
      {text.split('').map((char, index) => (
        <span
          key={index}
          className={`letter ${isVisible ? 'animate-letter' : ''}`}
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};

export default SplitText;
