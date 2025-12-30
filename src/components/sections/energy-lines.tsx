'use client';

import { cn } from "@/lib/utils";
import { useEffect, useMemo, useState } from "react";

export function EnergyLines({ className }: { className?: string }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Use a memoized version of the paths to prevent re-generation on every render,
  // which was the cause of the hydration issue. The paths are now stable.
  const paths = useMemo(() => {
    if (!isMounted) return [];

    const generatedPaths = [];
    const numPaths = 24; // Increased number of lines
    const center = 200;
    const radius = 190;

    for (let i = 0; i < numPaths; i++) {
      const angle = (i / numPaths) * 2 * Math.PI;
      
      const startRadius = 20;
      const startX = center + startRadius * Math.cos(angle);
      const startY = center + startRadius * Math.sin(angle);

      const endX = center + radius * Math.cos(angle);
      const endY = center + radius * Math.sin(angle);

      // Straight line path
      const d = `M ${startX} ${startY} L ${endX} ${endY}`;
      
      const animationDelay = `${Math.random() * 3}s`;
      const animationDuration = `${Math.random() * 2 + 2}s`;
      
      // Randomize stroke widths
      const bgStrokeWidth = Math.random() * 0.5 + 0.2;
      const pulseStrokeWidth = Math.random() * 1.5 + 1;

      generatedPaths.push(
        <path
          key={`path-bg-${i}`}
          d={d}
          stroke="currentColor"
          strokeWidth={bgStrokeWidth}
          strokeOpacity="0.2"
          fill="none"
        />,
        <path
          key={`path-pulse-${i}`}
          d={d}
          stroke="currentColor"
          strokeWidth={pulseStrokeWidth}
          fill="none"
          className="animate-pulse-along"
          style={{
            strokeDasharray: '20 280', 
            animationDelay,
            animationDuration,
            animationIterationCount: 'infinite',
          }}
        />
      );
    }
    return generatedPaths;
  }, [isMounted]);
  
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
        {paths}
      </g>
    </svg>
  );
}
