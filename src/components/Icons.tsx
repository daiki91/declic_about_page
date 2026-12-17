import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...p,
})

export const ArrowRight = (p: P) => (
  <svg {...base(p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const ChevronDown = (p: P) => (
  <svg {...base(p)}><path d="m6 9 6 6 6-6" /></svg>
)
export const Pause = (p: P) => (
  <svg {...base(p)}><path d="M9 6v12M15 6v12" /></svg>
)
export const Play = (p: P) => (
  <svg {...base(p)}><path d="M8 5.5v13l10.5-6.5L8 5.5Z" /></svg>
)
export const Menu = (p: P) => (
  <svg {...base(p)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
)
export const Close = (p: P) => (
  <svg {...base(p)}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const Mail = (p: P) => (
  <svg {...base(p)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
)
export const Phone = (p: P) => (
  <svg {...base(p)}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
)
export const Pin = (p: P) => (
  <svg {...base(p)}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
)
export const Calendar = (p: P) => (
  <svg {...base(p)}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>
)
export const Clock = (p: P) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
)

export type ServiceIconName = 'leadership' | 'women' | 'art' | 'environment' | 'entrepreneurship'

export function ServiceIcon({ name, ...p }: P & { name: ServiceIconName }) {
  switch (name) {
    case 'leadership':
      return (
        <svg {...base(p)}><circle cx="12" cy="7" r="3" /><path d="M6 21v-2a6 6 0 0 1 12 0v2" /><path d="M3 11l2 1M21 11l-2 1M12 1v1" /></svg>
      )
    case 'women':
      return (
        <svg {...base(p)}><circle cx="12" cy="9" r="5" /><path d="M12 14v8M9 19h6" /></svg>
      )
    case 'art':
      return (
        <svg {...base(p)}><path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-2 0-.6-.3-1-.6-1.4-.3-.4-.6-.8-.6-1.4 0-1.1.9-2 2-2h2.2A5 5 0 0 0 21 9c0-3.3-4-6-9-6Z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="15" cy="7.5" r="1" /></svg>
      )
    case 'environment':
      return (
        <svg {...base(p)}><path d="M5 20c0-9 6-15 15-15 0 9-6 15-15 15Z" /><path d="M5 20 14 11" /></svg>
      )
    case 'entrepreneurship':
      return (
        <svg {...base(p)}><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z" /></svg>
      )
  }
}

export function SocialIcon({ name, ...p }: P & { name: string }) {
  const s = { ...base(p), strokeWidth: 1.6 }
  switch (name) {
    case 'Facebook':
      return <svg {...s}><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8Z" /></svg>
    case 'Instagram':
      return <svg {...s}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></svg>
    case 'LinkedIn':
      return <svg {...s}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>
    case 'YouTube':
      return <svg {...s}><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3V9Z" /></svg>
    case 'TikTok':
      return <svg {...s}><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 4.5" /></svg>
    default:
      return <svg {...s}><path d="M4 4l16 16M20 4 4 20" /></svg>
  }
}
