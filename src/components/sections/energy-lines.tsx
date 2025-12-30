'use client';

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function EnergyLines({ className }: { className?: string }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const generatePaths = () => {
    const paths = [];
    const numPaths = 24; 
    const center = { x: 200, y: 200 };

    for (let i = 0; i < numPaths; i++) {
      const angle = (i / numPaths) * 2 * Math.PI;
      const startX = center.x;
      const startY = center.y;
      
      const endX = center.x + Math.cos(angle) * 200;
      const endY = center.y + Math.sin(angle) * 200;
      
      const delay = Math.random() * 2;
      const duration = 1.5 + Math.random() * 1.5; 

      paths.push(
        <path
          key={`line-${i}`}
          d={`M ${startX} ${startY} L ${endX} ${endY}`}
          stroke="currentColor"
          strokeWidth={1 + Math.random() * 2}
          fill="none"
          className="animate-pulse"
          style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s`, animationIterationCount: 'infinite' }}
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
       <defs>
         <radialGradient id="glow">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="40" fill="url(#glow)" />
      <g>
        {generatePaths()}
      </g>
    </svg>
  );
}
