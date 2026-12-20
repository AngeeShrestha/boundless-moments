// Camera-aperture mark. Uses currentColor, so it follows the text colour of its parent.
export function ApertureMark({ className = 'h-9 w-9' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="21" />
      <path d="M24.00 15.00L44.32 26.73M31.79 19.50L31.79 42.96M31.79 28.50L11.48 40.23M24.00 33.00L3.68 21.27M16.21 28.50L16.21 5.04M16.21 19.50L36.52 7.77" />
    </svg>
  );
}

export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <ApertureMark />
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
