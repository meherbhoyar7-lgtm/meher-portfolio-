import React from 'react';

export const LeetCodeLogo = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M13.483 2.642a1.25 1.25 0 0 1 1.768 0l1.292 1.292a1.25 1.25 0 0 1 0 1.768l-6.12 6.12a1.25 1.25 0 0 0 0 1.768l4.388 4.388a1.25 1.25 0 0 0 1.768 0l2.14-2.14a1.25 1.25 0 1 1 1.768 1.768l-2.14 2.14a3.75 3.75 0 0 1-5.304 0l-4.388-4.388a3.75 3.75 0 0 1 0-5.304l6.12-6.12a1.25 1.25 0 0 1 1.768 0z"
      fill="#FFA116"
    />
    <path
      d="M11.65 13.75h8.6a1.25 1.25 0 1 1 0 2.5h-8.6a1.25 1.25 0 1 1 0-2.5z"
      fill="#E2E8F0"
    />
    <path
      d="M15.1 4.2a1.25 1.25 0 0 1 1.768 1.768l-2.1 2.1A1.25 1.25 0 0 1 13 6.3l2.1-2.1z"
      fill="#94A3B8"
    />
  </svg>
);

export const CodeChefLogo = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5.5" fill="rgba(96, 165, 250, 0.14)" stroke="rgba(96, 165, 250, 0.45)" strokeWidth="1.2" />
    <path
      d="M7.5 11.4c-1.1-.45-1.7-1.6-1.35-2.75.33-1.08 1.38-1.72 2.48-1.58.68-1.15 1.98-1.82 3.37-1.82s2.69.67 3.37 1.82c1.1-.14 2.15.5 2.48 1.58.35 1.15-.25 2.3-1.35 2.75V14.5c0 .83-.67 1.5-1.5 1.5H9c-.83 0-1.5-.67-1.5-1.5v-3.1z"
      stroke="#F8FAFC"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M9 18h6" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="10.2" cy="11.2" r="0.85" fill="#60A5FA" />
    <circle cx="13.8" cy="11.2" r="0.85" fill="#60A5FA" />
  </svg>
);

export const LinkedInLogo = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#0A66C2" />
    <circle cx="7.6" cy="8.1" r="1.3" fill="#FFFFFF" />
    <rect x="6.45" y="10.6" width="2.3" height="7" rx="0.4" fill="#FFFFFF" />
    <path
      d="M11.1 10.6h2.2v1.05c.44-.74 1.25-1.26 2.38-1.26 1.83 0 2.92 1.14 2.92 3.3V17.6h-2.32v-3.52c0-1.05-.42-1.7-1.34-1.7-.92 0-1.52.66-1.52 1.72v3.5H11.1v-7z"
      fill="#FFFFFF"
    />
  </svg>
);

export const InstagramLogo = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="ig-brand-grad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F58529" />
        <stop offset="45%" stopColor="#DD2A7B" />
        <stop offset="80%" stopColor="#8134AF" />
        <stop offset="100%" stopColor="#515BD4" />
      </linearGradient>
    </defs>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="url(#ig-brand-grad)" strokeWidth="1.9" />
    <circle cx="12" cy="12" r="4.2" stroke="url(#ig-brand-grad)" strokeWidth="1.9" />
    <circle cx="17.4" cy="6.6" r="1.15" fill="#DD2A7B" />
  </svg>
);

export const StatusPill = ({ status, source, dark = true }) => {
  const palette = {
    live: {
      dot: '#22c55e',
      bg: dark ? 'rgba(34, 197, 94, 0.14)' : 'rgba(22, 163, 74, 0.10)',
      fg: dark ? '#86efac' : '#15803d',
      label: 'Live Data',
    },
    cached: {
      dot: '#3b82f6',
      bg: dark ? 'rgba(59, 130, 246, 0.16)' : 'rgba(37, 99, 235, 0.10)',
      fg: dark ? '#93c5fd' : '#1d4ed8',
      label: 'Cached',
    },
    'verified-portfolio': {
      dot: '#0a66c2',
      bg: dark ? 'rgba(59, 130, 246, 0.15)' : 'rgba(10, 102, 194, 0.10)',
      fg: dark ? '#93c5fd' : '#0a66c2',
      label: 'Verified Identity',
    },
    manual: {
      dot: '#f59e0b',
      bg: dark ? 'rgba(245, 158, 11, 0.15)' : 'rgba(217, 119, 6, 0.10)',
      fg: dark ? '#fcd34d' : '#b45309',
      label: 'Verified Snapshot',
    },
    unavailable: {
      dot: '#94a3b8',
      bg: dark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(100, 116, 139, 0.11)',
      fg: dark ? '#cbd5e1' : '#475569',
      label: 'Unavailable',
    },
  };

  const theme = palette[status] || palette.unavailable;

  return (
    <span
      title={source || theme.label}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 10px',
        borderRadius: '100px',
        background: theme.bg,
        color: theme.fg,
        fontFamily: 'var(--font-mono)',
        fontSize: '10px',
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: theme.dot,
          boxShadow: status === 'live' ? `0 0 8px ${theme.dot}` : 'none',
        }}
      />
      {theme.label}
    </span>
  );
};
