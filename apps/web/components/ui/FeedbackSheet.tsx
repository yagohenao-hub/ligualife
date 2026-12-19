import React from 'react'
import { Check, Info, X } from 'lucide-react'
import { GlassSurface } from './GlassSurface'
import styles from './ui.module.css'

export interface FeedbackSheetProps {
  open: boolean
  tone?: 'neutral' | 'ok' | 'err'
  title: string
  message: string
  action?: React.ReactNode
}

export function FeedbackSheet({
  open,
  tone = 'ok',
  title,
  message,
  action,
}: FeedbackSheetProps) {
  if (!open) return null
  const variant = tone === 'ok' ? 'tint-ok' : tone === 'err' ? 'tint-err' : 'regular'
  const Icon = tone === 'ok' ? Check : tone === 'err' ? X : Info

  return (
    <GlassSurface
      variant={variant}
      className={styles.feedbackSheet}
      role="status"
      aria-live="polite"
    >
      <strong className={styles.feedbackTitle}>
        <Icon size={17} strokeWidth={2.1} aria-hidden="true" />
        <span>{title}</span>
      </strong>
      <p className={styles.feedbackMsg}>{message}</p>
      {action}
    </GlassSurface>
  )
}

export interface ToastProps {
  message: string | null
  tone?: 'neutral' | 'ok' | 'err'
}

export function Toast({ message, tone = 'neutral' }: ToastProps) {
  if (!message) return null
  const variant = tone === 'ok' ? 'tint-ok' : tone === 'err' ? 'tint-err' : 'regular'
  const Icon = tone === 'ok' ? Check : tone === 'err' ? X : Info

  return (
    <GlassSurface
      variant={variant}
      className={styles.toastPill}
      role="status"
      aria-live="polite"
    >
      <Icon size={16} strokeWidth={2.1} aria-hidden="true" />
      <span>{message}</span>
    </GlassSurface>
  )
}
