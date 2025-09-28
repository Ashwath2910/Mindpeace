import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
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
      <path d="M12 2a5 5 0 0 0-5 5c0 1.8.9 3.4 2.3 4.4" />
      <path d="M12 2a5 5 0 0 1 5 5c0 1.8-.9 3.4-2.3 4.4" />
      <path d="M12 12a5 5 0 0 1-5-5" />
      <path d="M12 12a5 5 0 0 0 5-5" />
      <path d="M12 12v10" />
      <path d="M7 12a5 5 0 0 0-5 5c0 1.8.9 3.4 2.3 4.4" />
      <path d="M7 12a5 5 0 0 1 5 5" />
      <path d="M17 12a5 5 0 0 1 5 5c0 1.8-.9 3.4-2.3 4.4" />
      <path d="M17 12a5 5 0 0 0-5 5" />
    </svg>
  ),
};
