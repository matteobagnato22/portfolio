import { useEffect, useState } from 'react';

type UseTypewriterOptions = {
  phrases: string[];
  startDelay?: number;
  typingDelay?: number;
  deletingDelay?: number;
  holdDelay?: number;
};

export function useTypewriter({
  phrases,
  startDelay = 1400,
  typingDelay = 68,
  deletingDelay = 42,
  holdDelay = 2000,
}: UseTypewriterOptions) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (phrases.length === 0) {
      return;
    }

    const currentPhrase = phrases[phraseIndex];
    const delay =
      phraseIndex === 0 && charIndex === 0 && !isDeleting
        ? startDelay
        : isDeleting
          ? deletingDelay
          : typingDelay;

    const timeoutId = window.setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentPhrase.length) {
          setCharIndex((current) => current + 1);
          return;
        }

        window.setTimeout(() => {
          setIsDeleting(true);
        }, holdDelay);
        return;
      }

      if (charIndex > 0) {
        setCharIndex((current) => current - 1);
        return;
      }

      setIsDeleting(false);
      setPhraseIndex((current) => (current + 1) % phrases.length);
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [charIndex, deletingDelay, holdDelay, isDeleting, phraseIndex, phrases, startDelay, typingDelay]);

  return phrases[phraseIndex]?.slice(0, charIndex) ?? '';
}
