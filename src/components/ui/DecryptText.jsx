import React, { useEffect, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#+';

/**
 * Kinetic scramble/reveal headline text.
 * Inspired by React Bits (DecryptedText).
 */
export default function DecryptText({ text, className = '', speed = 28 }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let iteration = 0;
    const id = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );
      iteration += 0.65;
      if (iteration >= text.length) {
        setDisplay(text);
        clearInterval(id);
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  return <span className={className}>{display}</span>;
}
