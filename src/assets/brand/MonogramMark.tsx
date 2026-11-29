import type {SVGProps} from 'react';

export function MonogramMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect width="64" height="64" rx="18" fill="currentColor" fillOpacity="0.12" />
      <path
        d="M18 46L29.5 17H34.8L46 46H40.1L37.4 38.6H26.7L23.9 46H18ZM28.3 33.8H35.8L32.1 23.4L28.3 33.8Z"
        fill="currentColor"
      />
      <circle cx="48.5" cy="43.5" r="3.5" fill="var(--accent, #C58D70)" />
    </svg>
  );
}
