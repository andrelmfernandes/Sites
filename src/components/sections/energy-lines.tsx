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
    const viewBoxWidth = 400;
    const viewBoxHeight = 400;

    for (let i = 0; i < numPaths; i++) {
      const startX = center.x + (Math.random() - 0.5) * 40;
      const startY = center.y + (Math.random() - 0.5) * 40;

      let path = `M ${startX} ${startY}`;
      let lastX = startX;
      let lastY = startY;
      const segments = 5 + Math.floor(Math.random() * 5); // 5 to 9 segments for a jagged look

      // Determine end point on one of the edges
      let endX, endY;
      const side = Math.floor(Math.random() * 4);
      switch (side) {
        case 0: // Top
          endX = Math.random() * viewBoxWidth;
          endY = 0;
          break;
        case 1: // Right
          endX = viewBoxWidth;
          endY = Math.random() * viewBoxHeight;
          break;
        case 2: // Bottom
          endX = Math.random() * viewBoxWidth;
          endY = viewBoxHeight;
          break;
        case 3: // Left
        default:
          endX = 0;
          endY = Math.random() * viewBoxHeight;
          break;
      }
      
      const mainVector = { x: endX - startX, y: endY - startY };

      for(let j = 1; j <= segments; j++) {
        const progress = j / segments;
        // Point along the main vector
        const pointX = startX + mainVector.x * progress;
        const pointY = startY + mainVector.y * progress;
        
        // Add random perpendicular deviation
        const deviationScale = 50 * (1 - Math.abs(0.5-progress)*2); // More deviation in the middle
        const nextX = pointX + (Math.random() - 0.5) * deviationScale;
        const nextY = pointY + (Math.random() - 0.5) * deviationScale;
        
        path += ` L ${nextX} ${nextY}`;
        lastX = nextX;
        lastY = nextY;
      }
      path += ` L ${endX} ${endY}`;


      const delay = Math.random() * 2;
      const duration = 0.5 + Math.random() * 0.5; // Faster, more flash-like

      paths.push(
        <path
          key={`line-${i}`}
          d={path}
          stroke="currentColor"
          strokeWidth={Math.random() > 0.8 ? "1.5" : "0.5"}
          strokeOpacity={0.3 + Math.random() * 0.4}
          fill="none"
          className="animate-draw [stroke-dasharray:1000] [stroke-dashoffset:1000]"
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
