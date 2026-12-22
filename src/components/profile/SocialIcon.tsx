import type { SocialNetwork } from "@/content/types";

const common = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function SocialIcon({ network, className }: { network: SocialNetwork; className?: string }) {
  if (network === "instagram") {
    return (
      <svg {...common} className={className}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </svg>
    );
  }
  if (network === "x") {
    return (
      <svg {...common} className={className} strokeWidth={2.2}>
        <path d="M4.5 4.5l15 15M19.5 4.5l-15 15" />
      </svg>
    );
  }
  return (
    <svg {...common} className={className} strokeWidth={2}>
      <path d="M13.5 4v10.75a3.75 3.75 0 1 1-3.75-3.75" />
      <path d="M13.5 4c.4 2.6 2.2 4.3 5 4.5" />
    </svg>
  );
}
