export default function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="16" fill="var(--bg-panel-2)" stroke="var(--border)" />
      <g stroke="var(--primary)" strokeWidth="2" opacity="0.85">
        <line x1="32" y1="32" x2="14" y2="16" />
        <line x1="32" y1="32" x2="50" y2="16" />
        <line x1="32" y1="32" x2="14" y2="48" />
        <line x1="32" y1="32" x2="50" y2="48" />
      </g>
      <circle cx="32" cy="32" r="7" fill="var(--secondary)" />
      <circle cx="14" cy="16" r="4.5" fill="var(--primary)" />
      <circle cx="50" cy="16" r="4.5" fill="var(--primary)" />
      <circle cx="14" cy="48" r="4.5" fill="var(--primary)" />
      <circle cx="50" cy="48" r="4.5" fill="var(--primary)" />
    </svg>
  );
}
