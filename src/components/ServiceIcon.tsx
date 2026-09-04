import type { ServiceIconName } from '../data/content'

const paths: Record<ServiceIconName, React.ReactNode> = {
  spring: (
    <>
      <path d="M5 24c2-9 5.3-9 8 0s5.3 9 8 0" />
      <path d="M27 24c2-9 5.3-9 8 0s5.3 9 8 0" />
      <path d="M20 15l8 18M28 15l-8 18" />
    </>
  ),
  'off-track': (
    <>
      <rect
        x="6"
        y="12"
        width="13"
        height="20"
        rx="1.5"
        transform="rotate(-18 12.5 22)"
      />
      <line x1="32" y1="6" x2="32" y2="42" strokeDasharray="4 5" />
      <circle cx="19.5" cy="15" r="1.8" fill="currentColor" stroke="none" />
    </>
  ),
  opener: (
    <>
      <rect x="14" y="6" width="20" height="9" rx="1.5" />
      <line x1="24" y1="15" x2="24" y2="38" />
      <rect x="20" y="22" width="8" height="6" rx="1" />
      <line x1="10" y1="40" x2="38" y2="40" />
      <line x1="10" y1="44" x2="38" y2="44" />
    </>
  ),
  cable: (
    <>
      <circle cx="10" cy="10" r="2.5" />
      <path d="M10 10L26 26" />
      <path d="M26 26l6 1.5M26 26l3 6M26 26l7-1" />
      <path d="M26 26q8 8 4 16" />
    </>
  ),
  roller: (
    <>
      <rect x="30" y="8" width="4" height="32" rx="1" />
      <circle cx="18" cy="24" r="8" />
      <circle cx="18" cy="24" r="1.8" fill="currentColor" stroke="none" />
      <line x1="26" y1="24" x2="30" y2="24" />
    </>
  ),
  remote: (
    <>
      <rect x="16" y="6" width="16" height="36" rx="4" />
      <circle cx="24" cy="16" r="2.2" />
      <circle cx="24" cy="24" r="2.2" />
      <circle cx="24" cy="32" r="2.2" />
      <path d="M35 11c2 2.5 2 7.5 0 10" />
      <path d="M39 7c4.3 4.3 4.3 12.7 0 17" />
    </>
  ),
  'new-door': (
    <>
      <rect x="10" y="16" width="28" height="24" rx="1.5" />
      <line x1="10" y1="24" x2="38" y2="24" />
      <line x1="10" y1="32" x2="38" y2="32" />
      <path d="M24 4v8M24 4l-4 4M24 4l4 4" />
    </>
  ),
  maintenance: (
    <>
      <circle cx="12" cy="36" r="6" />
      <circle cx="36" cy="12" r="6" />
      <line x1="16.2" y1="31.8" x2="31.8" y2="16.2" />
    </>
  ),
  panel: (
    <>
      <rect x="8" y="8" width="32" height="32" rx="1.5" />
      <line x1="8" y1="18.7" x2="40" y2="18.7" />
      <line x1="8" y1="29.3" x2="40" y2="29.3" />
      <rect
        x="12"
        y="18.7"
        width="24"
        height="10.6"
        rx="1"
        strokeDasharray="3 3"
      />
    </>
  ),
}

export default function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
