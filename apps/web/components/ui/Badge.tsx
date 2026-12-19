import React from 'react'

export type BadgeVariant = 'neutral' | 'warn' | 'ok' | 'guide' | 'ai' | 'err'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  icon?: React.ReactNode
}

const badgeMap: Record<BadgeVariant, string> = {
  neutral: 'll-badge',
  warn: 'll-badge ll-badge--warn',
  ok: 'll-badge ll-badge--ok',
  guide: 'll-badge ll-badge--guide',
  ai: 'll-badge ll-badge--ai',
  err: 'll-badge ll-badge--err',
}

export function Badge({
  variant = 'neutral',
  icon,
  className = '',
  children,
  ...rest
}: BadgeProps) {
  return (
    <span className={`${badgeMap[variant]} ${className}`.trim()} {...rest}>
      {icon}
      {children}
    </span>
  )
}
