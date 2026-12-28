/** Monogram mark: cream tile, a geometric "S" and a red signal dot. */
export function LogoMark({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="logo-mark">
      <rect width="32" height="32" rx="9" fill="#f7f5f1" />
      <path
        d="M20.6 11.2c-.9-1.7-2.6-2.7-4.8-2.7-2.8 0-4.8 1.5-4.8 3.6 0 5 10.2 2.5 10.2 7.5 0 2.3-2.2 3.9-5.2 3.9-2.5 0-4.5-1.1-5.4-3"
        fill="none"
        stroke="#121110"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24.4" cy="7.6" r="2.4" fill="#ff3b2f" />
    </svg>
  );
}

/** Full logo: mark + "sipon." wordmark. */
export default function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo-word">
        sipon<span className="logo-dot">.</span>
      </span>
    </span>
  );
}
