// Solid camera silhouette. Uses currentColor, so it follows the text colour of its parent.
export function CameraMark({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="currentColor" aria-hidden="true">
      <g transform="translate(0 -1.5)">
        {/* body + viewfinder hump, with the lens rings and flash cut out (even-odd) */}
        <path
          fillRule="evenodd"
          d="M8 15H14.5L17.2 10.5H30.8L33.5 15H40A4 4 0 0 1 44 19V37A4 4 0 0 1 40 41H8A4 4 0 0 1 4 37V19A4 4 0 0 1 8 15Z
             M33.5 28a9.5 9.5 0 1 0-19 0a9.5 9.5 0 1 0 19 0Z
             M30.5 28a6.5 6.5 0 1 0-13 0a6.5 6.5 0 1 0 13 0Z
             M27 28a3 3 0 1 0-6 0a3 3 0 1 0 6 0Z
             M23.8 26.7a1.1 1.1 0 1 0-2.2 0a1.1 1.1 0 1 0 2.2 0Z
             M40.3 21a1.8 1.8 0 1 0-3.6 0a1.8 1.8 0 1 0 3.6 0Z"
        />
        {/* shutter button */}
        <rect x="35.5" y="12" width="5" height="3.4" rx="1" />
      </g>
    </svg>
  );
}

export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <CameraMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.65rem] font-semibold tracking-wide">
          Boundless
        </span>
        <span className="mt-1 text-[0.58rem] font-medium uppercase tracking-[0.5em] opacity-70">
          Moments
        </span>
      </span>
    </span>
  );
}
