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
      let startX, startY;
      const side = Math.floor(Math.random() * 4);

      switch (side) {
        case 0: // Top
          startX = Math.random() * viewBoxWidth;
          startY = 0;
          break;
        case 1: // Right
          startX = viewBoxWidth;
          startY = Math.random() * viewBoxHeight;
          break;
        case 2: // Bottom
          startX = Math.random() * viewBoxWidth;
          startY = viewBoxHeight;
          break;
        case 3: // Left
        default:
          startX = 0;
          startY = Math.random() * viewBoxHeight;
          break;
      }

      // Create intermediate points for a more jagged, circuit-like path
      const midX1 = startX + (center.x - startX) * (0.2 + Math.random() * 0.2);
      const midY1 = startY + (center.y - startY) * (0.2 + Math.random() * 0.2) + (Math.random() - 0.5) * 80;

      const midX2 = startX + (center.x - startX) * (0.6 + Math.random() * 0.2);
      const midY2 = startY + (center.y - startY) * (0.6 + Math.random() * 0.2) + (Math.random() - 0.5) * 50;

      const endRadius = 20; // Converge near the center but not exactly at it
      const endAngle = Math.atan2(startY - center.y, startX - center.x) + Math.PI; // Angle towards center
      const endX = center.x + endRadius * Math.cos(endAngle);
      const endY = center.y + endRadius * Math.sin(endAngle);
      
      const delay = Math.random() * 2;
      const duration = 1.5 + Math.random();

      paths.push(
        <path
          key={`line-${i}`}
          d={`M ${startX} ${startY} L ${midX1} ${midY1} L ${midX2} ${midY2} L ${endX} ${endY}`}
          stroke="currentColor"
          strokeWidth={Math.random() > 0.7 ? "1.5" : "0.5"}
          strokeOpacity={0.2 + Math.random() * 0.4}
          fill="none"
          className="animate-draw [stroke-dasharray:500] [stroke-dashoffset:500]"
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
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.5" />
          <stop offset="70%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Center Glow */}
      <circle cx="200" cy="200" r="50" fill="url(#glow)" />
      
      <g>
        {generatePaths()}
      </g>
    </svg>
  );
}
