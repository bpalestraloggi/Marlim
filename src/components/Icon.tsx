import type { ReactNode } from 'react';

type IconProps = {
  size?: number;
  children: ReactNode;
};

/** Line icon on a 24×24 grid, stroked with currentColor. Decorative: always aria-hidden. */
export function Icon({ size = 28, children }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** Path sets for the icons used across the proposal. */
export const icons = {
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  bars: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />,
  warning: (
    <>
      <path d="M12 3 2.5 20h19L12 3z" />
      <path d="M12 10v4M12 17.5v.5" />
    </>
  ),
  pulse: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  route: (
    <>
      <path d="M3 12h6" />
      <path d="M9 12 15 6h6" />
      <path d="m9 12 6 6h6" />
      <path d="m18 3 3 3-3 3" />
      <path d="m18 15 3 3-3 3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6l-8-3z" />
      <path d="m8.5 12 2.5 2.5L15.5 10" />
    </>
  ),
  shieldLock: (
    <>
      <path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6l-8-3z" />
      <rect x="9.5" y="10.8" width="5" height="4.2" rx="1" />
      <path d="M10.6 10.8V9.4a1.4 1.4 0 0 1 2.8 0v1.4" />
    </>
  ),
  refresh: (
    <>
      <path d="M20.5 11a8.5 8.5 0 0 0-14.6-4.4L3 9.5" />
      <path d="M3 4.5v5h5" />
      <path d="M3.5 13a8.5 8.5 0 0 0 14.6 4.4L21 14.5" />
      <path d="M21 19.5v-5h-5" />
    </>
  ),
  check: <path d="m8 12.5 2.8 2.8L16 9.5" />,
  card: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="M2.5 10h19M6 15h4" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
      <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.4c2 .8 3.5 2.6 3.5 5.6" />
    </>
  ),
  nodes: (
    <>
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="8" cy="17" r="2" />
    </>
  ),
  stack: <path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6l-8-3z" />,
};
