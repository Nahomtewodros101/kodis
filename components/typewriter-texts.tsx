"use client";

import { useTypewriter } from "@/hooks/use-typewriter";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

interface TypewriterTextProps {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  ref?: React.RefObject<HTMLDivElement>;
}

export function TypewriterText({
  text,
  className = "",
  speed = 50,
  delay = 500,
}: TypewriterTextProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.3,
    triggerOnce: true,
  });

  const { displayText, isComplete } = useTypewriter({
    text,
    speed,
    delay,
    startAnimation: isIntersecting,
  });

  return (
    <div ref={ref} className={className}>
      {displayText}
      {!isComplete && <span className="animate-pulse text-purple-600">|</span>}
    </div>
  );
}
