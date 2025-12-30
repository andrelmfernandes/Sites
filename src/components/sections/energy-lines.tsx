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
    const viewBoxSize = 400;

    for (let i = 0; i < numPaths; i++) {
      // Start near the center
      const startX = center.x + (Math.random() - 0.5) * 40;
      const startY = center.y + (Math.random() - 0.5) * 40;
      
      // Determine end point on one of the edges
      let endX, endY;
      const angle = Math.random() * 2 * Math.PI;
      const rand = Math.random();
      if (rand < 0.25) { // Top
          endX = Math.random() * viewBoxSize;
          endY = 0;
      } else if (rand < 0.5) { // Right
          endX = viewBoxSize;
          endY = Math.random() * viewBoxSize;
      } else if (rand < 0.75) { // Bottom
          endX = Math.random() * viewBoxSize;
          endY = viewBoxSize;
      } else { // Left
          endX = 0;
          endY = Math.random() * viewBoxSize;
      }

      let path = `M ${startX} ${startY}`;
      const segments = 3 + Math.floor(Math.random() * 3);
      let lastX = startX;
      let lastY = startY;

      for (let j = 0; j < segments; j++) {
        const nextX = lastX + (endX - lastX) / (segments - j) + (Math.random() - 0.5) * 80;
        const nextY = lastY + (endY - lastY) / (segments - j) + (Math.random() - 0.5) * 80;
        path += ` L ${nextX} ${nextY}`;
        lastX = nextX;
        lastY = nextY;
      }
      path += ` L ${endX} ${endY}`;
      
      const delay = Math.random() * 3;
      const duration = 1 + Math.random() * 1; 

      paths.push(
        <path
          key={`line-${i}`}
          d={path}
          stroke="currentColor"
          strokeWidth={1 + Math.random() * 2} // Thicker lines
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
