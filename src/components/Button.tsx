import { Link } from 'react-router'
import type { ReactNode } from 'react'
import { ArrowRight } from './Icons'

type Props = {
  to: string
  children: ReactNode
  variant?: 'primary' | 'light' | 'outline'
  className?: string
}

export default function Button({ to, children, variant = 'primary', className = '' }: Props) {
  const cls = `btn btn--${variant} ${className}`.trim()
  const inner = (
    <>
      <span>{children}</span>
      <span className="btn__arrow"><ArrowRight width={16} height={16} /></span>
    </>
  )
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    const newTab = to.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {}
    return <a className={cls} href={to} {...newTab}>{inner}</a>
  }
  return <Link className={cls} to={to}>{inner}</Link>
}
