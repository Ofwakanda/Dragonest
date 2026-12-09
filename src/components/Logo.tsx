/**
 * Middlemen Aperture: opposing corner strokes frame a cutout check.
 * Decorative wherever used with the Middlemen wordmark.
 */
export function Logo({
  className = "h-9 w-9",
  size = 36,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-105`}
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
    >
      <rect x="1" y="1" width="62" height="62" rx="13" fill="#10130F" />
      <rect x="1" y="1" width="62" height="62" rx="13" fill="none" stroke="currentColor" className="text-ink/20" />
      <path
        fill="#C8FF2E"
        fillRule="evenodd"
        d="M9 19 20 8h15l-6 7H22l-6 6v19l-7 7V19Zm46 26L44 56H29l6-7h7l6-6V24l7-7v28ZM21 29l10-10h15v17L33 49 21 37v-8Zm3 4 4-4 4 4 8-8 4 4-12 12-8-8Z"
      />
    </svg>
  );
}
