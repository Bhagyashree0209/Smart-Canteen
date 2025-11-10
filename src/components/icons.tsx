import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M5.6 19.3C4.2 17.6 3.4 15.4 3.4 13" />
      <path d="M12 21c-4.2 0-7.6-3.4-7.6-7.6 0-2.9 1.6-5.4 4-6.8" />
      <path d="M12 3c4.2 0 7.6 3.4 7.6 7.6 0 2.9-1.6 5.4-4 6.8" />
      <path d="M18.4 4.7c1.4 1.7 2.2 3.9 2.2 6.3" />
      <path d="M15 12H9" />
    </svg>
  );
}
