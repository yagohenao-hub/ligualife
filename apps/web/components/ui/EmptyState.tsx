import React from 'react'
import styles from './ui.module.css'

export interface EmptyStateProps {
  icon: React.ReactNode
  title: string
  description: string
  action?: React.ReactNode
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon} aria-hidden="true">
        {icon}
      </div>
      <h3 className={styles.emptyTitle}>{title}</h3>
      <p className={styles.emptyDesc}>{description}</p>
      {action}
    </div>
  )
}

export interface SkeletonProps {
  height?: number | string
  width?: number | string
  radius?: 'sm' | 'md' | 'lg' | 'pill'
  className?: string
}

const radMap = {
  sm: 'var(--r-sm)',
  md: 'var(--r-md)',
  lg: 'var(--r-lg)',
  pill: 'var(--r-pill)',
}

export function Skeleton({
  height = 16,
  width = '100%',
  radius = 'sm',
  className = '',
}: SkeletonProps) {
  return (
    <div
      className={`ll-skeleton ${className}`.trim()}
      style={{ height, width, borderRadius: radMap[radius] }}
      aria-hidden="true"
    />
  )
}
