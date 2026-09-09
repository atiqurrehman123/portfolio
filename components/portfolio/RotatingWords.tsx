'use client';

import { useEffect, useRef, useState } from 'react';

interface RotatingWordsProps {
  words: readonly string[];
  /** ms per character while typing */
  typeSpeed?: number;
  /** ms per character while deleting */
  deleteSpeed?: number;
  /** ms to hold a fully typed word before deleting */
  holdDuration?: number;
  className?: string;
}

/**
 * Self-contained typewriter that cycles a list of words.
 *
 * The whole animation runs on one interval driving a ref-held phase, so the
 * effect never calls setState during its own body and React only re-renders
 * when the visible text actually changes.
 */
export const RotatingWords: React.FC<RotatingWordsProps> = ({
  words,
  typeSpeed = 70,
  deleteSpeed = 35,
  holdDuration = 1800,
  className,
}) => {
  const [text, setText] = useState('');

  // Animation phase lives in refs: changing it must not trigger a render.
  const indexRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);
  const pauseRef = useRef(0);

  useEffect(() => {
    if (words.length === 0) return;

    // Respect users who asked for reduced motion   show the first word
    // without animating. Deferred so it runs in a callback, not the body.
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduceMotion) {
      const timer = window.setTimeout(() => setText(words[0]), 0);
      return () => window.clearTimeout(timer);
    }

    // One fast tick drives everything; each step decides what to do next.
    const TICK = 25;
    const interval = window.setInterval(() => {
      // Still holding a finished word.
      if (pauseRef.current > 0) {
        pauseRef.current -= TICK;
        return;
      }

      const current = words[indexRef.current % words.length];

      if (!deletingRef.current) {
        if (charRef.current < current.length) {
          charRef.current += 1;
          setText(current.slice(0, charRef.current));
          pauseRef.current = typeSpeed;
        } else {
          // Fully typed   hold, then delete.
          deletingRef.current = true;
          pauseRef.current = holdDuration;
        }
        return;
      }

      if (charRef.current > 0) {
        charRef.current -= 1;
        setText(current.slice(0, charRef.current));
        pauseRef.current = deleteSpeed;
      } else {
        // Fully deleted   move to the next word.
        deletingRef.current = false;
        indexRef.current = (indexRef.current + 1) % words.length;
        pauseRef.current = 220;
      }
    }, TICK);

    return () => window.clearInterval(interval);
  }, [words, typeSpeed, deleteSpeed, holdDuration]);

  return (
    <span className={className}>
      {/* Non-breaking space keeps the line height before the first character */}
      {text || ' '}
      <span
        className="ml-1 inline-block w-[3px] animate-pulse rounded-sm align-middle"
        style={{ background: 'var(--accent-2)', height: '0.85em' }}
        aria-hidden="true"
      />
      <span className="sr-only">{words.join(', ')}</span>
    </span>
  );
};
