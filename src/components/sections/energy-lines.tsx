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
          <stop offset="100%" stopColor="currentColor" stopOpacity="1" />
        </linearGradient>
      </defs>
      {/* Top-left to center */}
      <path
        d="M 50 50 L 180 180"
        stroke="url(#grad1)"
        strokeWidth="2"
        fill="none"
        className="animate-draw [stroke-dasharray:200] [stroke-dashoffset:200]"
        style={{ animationDelay: '0s' }}
      />
      {/* Top-right to center */}
      <path
        d="M 350 50 L 220 180"
        stroke="url(#grad1)"
        strokeWidth="2"
        fill="none"
        className="animate-draw [stroke-dasharray:200] [stroke-dashoffset:200]"
        style={{ animationDelay: '0.2s' }}
      />
      {/* Bottom-left to center */}
      <path
        d="M 50 350 L 180 220"
        stroke="url(#grad1)"
        strokeWidth="2"
        fill="none"
        className="animate-draw [stroke-dasharray:200] [stroke-dashoffset:200]"
        style={{ animationDelay: '0.4s' }}
      />
      {/* Bottom-right to center */}
      <path
        d="M 350 350 L 220 220"
        stroke="url(#grad1)"
        strokeWidth="2"
        fill="none"
        className="animate-draw [stroke-dasharray:200] [stroke-dashoffset:200]"
        style={{ animationDelay: '0.6s' }}
      />
       {/* Middle-left to center */}
       <path
        d="M 20 200 L 170 200"
        stroke="url(#grad1)"
        strokeWidth="2"
        fill="none"
        className="animate-draw [stroke-dasharray:150] [stroke-dashoffset:150]"
        style={{ animationDelay: '0.8s' }}
      />
       {/* Middle-right to center */}
       <path
        d="M 380 200 L 230 200"
        stroke="url(#grad1)"
        strokeWidth="2"
        fill="none"
        className="animate-draw [stroke-dasharray:150] [stroke-dashoffset:150]"
        style={{ animationDelay: '1s' }}
      />
    </svg>
  );
}
