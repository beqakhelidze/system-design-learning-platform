type LogoLoaderProps = {
  className?: string;
};

export function LogoLoader({ className }: LogoLoaderProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      className={`logo-loader ${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
    >
      <g className="logo-loader-ghost">
        <rect x="9" y="17" width="2" height="2" fill="var(--accent)" />
        <rect x="19" y="17" width="2" height="2" fill="var(--accent)" />
        <rect x="21" y="7" width="2" height="22" fill="var(--accent)" />
        <rect x="23" y="7" width="2" height="2" fill="var(--accent)" />
        <rect x="23" y="27" width="2" height="2" fill="var(--accent)" />
        <rect x="1" y="14" width="8" height="8" fill="var(--accent)" />
        <rect x="3" y="16" width="4" height="4" fill="var(--background)" />
        <rect x="11" y="14" width="8" height="8" fill="var(--accent)" />
        <rect x="25" y="4" width="8" height="8" fill="var(--accent)" />
        <rect x="27" y="6" width="4" height="4" fill="var(--background)" />
        <rect x="25" y="24" width="8" height="8" fill="var(--accent)" />
        <rect x="27" y="26" width="4" height="4" fill="var(--background)" />
      </g>
      <rect
        className="logo-loader-step logo-loader-step-2"
        x="9"
        y="17"
        width="2"
        height="2"
        fill="var(--accent)"
      />
      <rect
        className="logo-loader-step logo-loader-step-4"
        x="19"
        y="17"
        width="2"
        height="2"
        fill="var(--accent)"
      />
      <rect
        className="logo-loader-step logo-loader-step-4"
        x="21"
        y="7"
        width="2"
        height="22"
        fill="var(--accent)"
      />
      <rect
        className="logo-loader-step logo-loader-step-5"
        x="23"
        y="7"
        width="2"
        height="2"
        fill="var(--accent)"
      />
      <rect
        className="logo-loader-step logo-loader-step-6"
        x="23"
        y="27"
        width="2"
        height="2"
        fill="var(--accent)"
      />
      <rect
        className="logo-loader-step logo-loader-step-1"
        x="1"
        y="14"
        width="8"
        height="8"
        fill="var(--accent)"
      />
      <rect
        className="logo-loader-hole logo-loader-step-1"
        x="3"
        y="16"
        width="4"
        height="4"
        fill="var(--background)"
      />
      <rect
        className="logo-loader-step logo-loader-step-3"
        x="11"
        y="14"
        width="8"
        height="8"
        fill="var(--accent)"
      />
      <rect
        className="logo-loader-step logo-loader-step-5"
        x="25"
        y="4"
        width="8"
        height="8"
        fill="var(--accent)"
      />
      <rect
        className="logo-loader-hole logo-loader-step-5"
        x="27"
        y="6"
        width="4"
        height="4"
        fill="var(--background)"
      />
      <rect
        className="logo-loader-step logo-loader-step-6"
        x="25"
        y="24"
        width="8"
        height="8"
        fill="var(--accent)"
      />
      <rect
        className="logo-loader-hole logo-loader-step-6"
        x="27"
        y="26"
        width="4"
        height="4"
        fill="var(--background)"
      />
    </svg>
  );
}
