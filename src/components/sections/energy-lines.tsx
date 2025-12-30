'use client';

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function EnergyLines({ className }: { className?: string }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const generatePaths = () => {
    if (!isMounted) return null;

    const paths = [];
    const numPaths = 24; // Increased number of lines
    const center = 200;
    const radius = 190;

    for (let i = 0; i < numPaths; i++) {
      const angle = (i / numPaths) * 2 * Math.PI + (Math.random() - 0.5) * 0.1;
      
      const startRadius = 20;
      const startX = center + startRadius * Math.cos(angle);
      const startY = center + startRadius * Math.sin(angle);

      const endX = center + radius * Math.cos(angle);
      const endY = center + radius * Math.sin(angle);

      // Create more complex, circuit-like paths
      const midRadius1 = Math.random() * 50 + 80;
      const angle1 = angle + (Math.random() - 0.5) * 0.4;
      const midX1 = center + midRadius1 * Math.cos(angle1);
      const midY1 = center + midRadius1 * Math.sin(angle1);

      const midRadius2 = Math.random() * 60 + 130;
      const angle2 = angle + (Math.random() - 0.5) * 0.3;
      const midX2 = center + midRadius2 * Math.cos(angle2);
      const midY2 = center + midRadius2 * Math.sin(angle2);

      const d = `M ${startX} ${startY} L ${midX1} ${midY1} L ${midX2} ${midY2} L ${endX} ${endY}`;
      
      const animationDelay = `${Math.random() * 3}s`;
      const animationDuration = `${Math.random() * 2 + 2}s`;
      
      // Randomize stroke widths
      const bgStrokeWidth = Math.random() * 0.5 + 0.2;
      const pulseStrokeWidth = Math.random() * 1.5 + 1;

      paths.push(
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
    return paths;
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
        {generatePaths()}
      </g>
    </svg>
  );
}
