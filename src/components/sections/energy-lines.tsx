'use client';

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function EnergyLines({ className }: { className?: string }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const generateSquares = () => {
    const squares = [];
    const numSquares = 4;
    const baseDelay = 2; // Total animation cycle time

    for (let i = 0; i < numSquares; i++) {
      const delay = (i / numSquares) * baseDelay;

      squares.push(
        <rect
          key={`square-${i}`}
          x="0"
          y="0"
          width="400"
          height="400"
          stroke="currentColor"
          strokeWidth={2}
          fill="none"
          className="animate-expand-and-fade origin-center"
          style={{
            animationDelay: `${delay}s`,
            animationDuration: `${baseDelay}s`,
            animationIterationCount: 'infinite',
          }}
        />
      );
    }
    return squares;
  };

  if (!isMounted) {
    return null;
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 400"
      className={cn("w-full h-full opacity-50", className)}
      aria-hidden="true"
    >
      <g>
        {generateSquares()}
      </g>
    </svg>
  );
}
