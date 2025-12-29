import { cn } from "@/lib/utils";

export function EnergyLines({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 400"
      className={cn("w-full h-full opacity-50", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="0.5" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Outer Circle */}
      <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" fill="none" />
      <circle cx="200" cy="200" r="160" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" fill="none" />
      
      {/* Radiating lines from edges to center */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <path
          key={`line-${i}`}
          d={`M ${200 + 190 * Math.cos(angle * Math.PI / 180)} ${200 + 190 * Math.sin(angle * Math.PI / 180)} L 200 200`}
          stroke="url(#grad1)"
          strokeWidth="2"
          fill="none"
          className="animate-draw [stroke-dasharray:200] [stroke-dashoffset:200]"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}

      {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle, i) => (
         <path
          key={`line-inner-${i}`}
          d={`M ${200 + 160 * Math.cos(angle * Math.PI / 180)} ${200 + 160 * Math.sin(angle * Math.PI / 180)} L 200 200`}
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.5"
          fill="none"
          className="animate-draw [stroke-dasharray:160] [stroke-dashoffset:160]"
          style={{ animationDelay: `${0.1 + i * 0.15}s`, animationDuration: '2s' }}
        />
      ))}
    </svg>
  );
}
