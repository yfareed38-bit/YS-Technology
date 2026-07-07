// components/ScrollReveal.tsx
"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

interface ScrollRevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number; // ms
  duration?: number; // ms
  className?: string;
  threshold?: number;
}

const getInitialStyle = (direction: Direction): React.CSSProperties => {
  const offset = 30;
  switch (direction) {
    case "up":    return { opacity: 0, transform: `translateY(${offset}px)` };
    case "down":  return { opacity: 0, transform: `translateY(-${offset}px)` };
    case "left":  return { opacity: 0, transform: `translateX(-${offset}px)` };
    case "right": return { opacity: 0, transform: `translateX(${offset}px)` };
    case "none":  return { opacity: 0 };
    default:      return { opacity: 0, transform: `translateY(${offset}px)` };
  }
};

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 650,
  className = "",
  threshold = 0.12,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  const initialStyle = getInitialStyle(direction);
  const visibleStyle: React.CSSProperties = {
    opacity: 1,
    transform: "translate(0, 0)",
    transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
  };
  const hiddenStyle: React.CSSProperties = {
    ...initialStyle,
    transition: "none",
  };

  return (
    <div
      ref={ref}
      className={className}
      style={visible ? visibleStyle : hiddenStyle}
    >
      {children}
    </div>
  );
}
