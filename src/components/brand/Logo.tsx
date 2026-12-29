type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="9" y="17" width="2" height="2" fill="var(--accent)" />
      <rect x="19" y="17" width="2" height="2" fill="var(--accent)" />
      <rect x="21" y="7" width="2" height="22" fill="var(--accent)" />
      <rect x="23" y="7" width="2" height="2" fill="var(--accent)" />
      <rect x="23" y="27" width="2" height="2" fill="var(--accent)" />
      <rect x="1" y="14" width="8" height="8" fill="var(--accent)" />
      <rect x="3" y="16" width="4" height="4" fill="var(--surface)" />
      <rect x="11" y="14" width="8" height="8" fill="var(--accent)" />
      <rect x="25" y="4" width="8" height="8" fill="var(--accent)" />
      <rect x="27" y="6" width="4" height="4" fill="var(--surface)" />
      <rect x="25" y="24" width="8" height="8" fill="var(--accent)" />
      <rect x="27" y="26" width="4" height="4" fill="var(--surface)" />
    </svg>
  );
}
