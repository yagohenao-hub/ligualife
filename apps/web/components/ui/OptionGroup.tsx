import React from 'react'
import { Check, X } from 'lucide-react'
import styles from './ui.module.css'

export interface OptionItem {
  value: string
  label: React.ReactNode
  status?: 'ok' | 'bad'
}

export interface OptionGroupProps {
  label: string
  options: OptionItem[]
  value: string | null
  onChange: (value: string) => void
  disabled?: boolean
}

export function OptionGroup({
  label,
  options,
  value,
  onChange,
  disabled = false,
}: OptionGroupProps) {
  return (
    <div className={styles.optionGroup} role="radiogroup" aria-label={label}>
      {options.map((opt) => {
        const checked = value === opt.value
        const statusCls =
          opt.status === 'ok' ? styles.optionOk : opt.status === 'bad' ? styles.optionBad : ''
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={checked}
            disabled={disabled}
            onClick={() => !disabled && onChange(opt.value)}
            className={`${styles.optionItem} ${statusCls}`.trim()}
          >
            <span>{opt.label}</span>
            {opt.status === 'ok' && <Check size={16} strokeWidth={2.1} aria-hidden="true" />}
            {opt.status === 'bad' && <X size={16} strokeWidth={2.1} aria-hidden="true" />}
          </button>
        )
      })}
    </div>
  )
}
