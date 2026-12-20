export default function IssuerLogo({ issuer }) {
  const key = issuer.toLowerCase();

  if (key.includes("google")) {
    return (
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-graphite/90 text-ink/90"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.8 12.23c0-.72-.06-1.41-.18-2.08H12v3.94h5.5a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.5Z" />
          <path
            d="M12 22.2c2.76 0 5.07-.91 6.76-2.47l-3.3-2.56c-.91.61-2.08.98-3.46.98-2.66 0-4.91-1.8-5.72-4.21H2.87v2.64A10.2 10.2 0 0 0 12 22.2Z"
            opacity="0.85"
          />
          <path
            d="M6.28 13.94a6.12 6.12 0 0 1 0-3.88V7.42H2.87a10.2 10.2 0 0 0 0 9.16l3.41-2.64Z"
            opacity="0.7"
          />
          <path
            d="M12 5.85c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.06 2.8 14.76 1.8 12 1.8A10.2 10.2 0 0 0 2.87 7.42l3.41 2.64C7.09 7.65 9.34 5.85 12 5.85Z"
            opacity="0.92"
          />
        </svg>
      </span>
    );
  }

  if (key.includes("cisco")) {
    return (
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-graphite/90 text-lime-soft"
      >
        <svg
          className="h-5 w-6"
          viewBox="0 0 28 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        >
          <line x1="2" y1="8" x2="2" y2="12" />
          <line x1="5.5" y1="5" x2="5.5" y2="12" />
          <line x1="9" y1="2" x2="9" y2="12" />
          <line x1="12.5" y1="5" x2="12.5" y2="12" />
          <line x1="16" y1="8" x2="16" y2="12" />
          <line x1="19.5" y1="5" x2="19.5" y2="12" />
          <line x1="23" y1="2" x2="23" y2="12" />
          <line x1="26.5" y1="5" x2="26.5" y2="12" />
        </svg>
      </span>
    );
  }

  // Cyfrin Updraft / Ethereum diamond
  return (
    <span
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-graphite/90 text-lime-accent"
    >
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      >
        <polygon points="12 2 5 12 12 16 19 12 12 2" />
        <polyline points="5 15 12 22 19 15" />
      </svg>
    </span>
  );
}
