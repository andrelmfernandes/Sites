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
    const numPaths = 24; // Increased number of paths for more density
    const center = { x: 200, y: 200 };
    const radius = 190;

    for (let i = 0; i < numPaths; i++) {
      const angle = (i / numPaths) * 2 * Math.PI;
      const startX = center.x + radius * Math.cos(angle);
      const startY = center.y + radius * Math.sin(angle);

      // Create intermediate points for a more jagged, circuit-like path
      const midRadius1 = radius * (0.6 + Math.random() * 0.2); // Randomness in radius
      const midAngle1 = angle + (Math.random() - 0.5) * 0.2;
      const midX1 = center.x + midRadius1 * Math.cos(midAngle1);
      const midY1 = center.y + midRadius1 * Math.sin(midAngle1);

      const midRadius2 = radius * (0.3 + Math.random() * 0.2);
      const midAngle2 = angle + (Math.random() - 0.5) * 0.3;
      const midX2 = center.x + midRadius2 * Math.cos(midAngle2);
      const midY2 = center.y + midRadius2 * Math.sin(midAngle2);
      
      const endRadius = 20; // Converge near the center but not exactly at it
      const endX = center.x + endRadius * Math.cos(angle);
      const endY = center.y + endRadius * Math.sin(angle);
      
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
          className="animate-draw [stroke-dasharray:300] [stroke-dashoffset:300]"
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
