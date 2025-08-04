"use client";

import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import type { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: "fadeInUp" | "fadeInLeft" | "fadeInRight" | "scaleIn" | "flipIn";
  delay?: number;
}

export function AnimatedSection({
  children,
  className = "",
  animation = "fadeInUp",
  delay = 0,
}: AnimatedSectionProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true,
  });

  const getAnimationClasses = () => {
    const baseClasses = "transition-all duration-1000 ease-out";

    if (!isIntersecting) {
      switch (animation) {
        case "fadeInUp":
          return `${baseClasses} opacity-0 translate-y-12`;
        case "fadeInLeft":
          return `${baseClasses} opacity-0 -translate-x-12`;
        case "fadeInRight":
          return `${baseClasses} opacity-0 translate-x-12`;
        case "scaleIn":
          return `${baseClasses} opacity-0 scale-95`;
        case "flipIn":
          return `${baseClasses} opacity-0 rotate-y-90 perspective-1000`;
        default:
          return `${baseClasses} opacity-0 translate-y-12`;
      }
    }

    return `${baseClasses} opacity-100 translate-y-0 translate-x-0 scale-100 rotate-y-0`;
  };

  return (
    <div
      ref={ref}
      className={`${getAnimationClasses()} ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  );
}
