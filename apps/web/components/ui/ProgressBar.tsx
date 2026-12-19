import React from 'react'
import styles from './ui.module.css'

export interface ProgressBarProps {
  value: number
  max?: number
  tone?: 'success' | 'ai'
  label?: string
  valueLabel?: string
  className?: string
}

export function ProgressBar({
  value,
  max = 100,
  tone = 'success',
  label,
  valueLabel,
  className = '',
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, max > 0 ? Math.round((value / max) * 100) : 0))
  return (
    <div className={`${styles.progressWrap} ${className}`.trim()}>
      {(label || valueLabel) && (
        <div className={styles.progressHeader}>
          <span>{label}</span>
          <span className={styles.progressValue}>{valueLabel ?? `${pct}%`}</span>
        </div>
      )}
      <div
        className="ll-bar"
        role="progressbar"
        aria-label={label || 'Progreso'}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`ll-bar__fill ${tone === 'ai' ? 'll-bar__fill--ai' : ''}`.trim()}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
