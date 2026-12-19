import React from 'react'
import styles from './ui.module.css'

export interface TabItem<T extends string = string> {
  value: T
  label: string
  icon?: React.ReactNode
  count?: number
}

export interface TabsProps<T extends string = string> {
  items: TabItem<T>[]
  value: T
  onChange: (value: T) => void
  ariaLabel: string
  className?: string
}

export function Tabs<T extends string = string>({
  items,
  value,
  onChange,
  ariaLabel,
  className = '',
}: TabsProps<T>) {
  return (
    <div className={`${styles.tabsScroll} ${className}`.trim()}>
      <div className="ll-tabs" role="tablist" aria-label={ariaLabel}>
        {items.map((item) => {
          const active = item.value === value
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(item.value)}
              className={`ll-tab ${active ? 'll-tab--active' : ''}`.trim()}
            >
              {item.icon}
              <span>{item.label}</span>
              {typeof item.count === 'number' && (
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: '0.76rem', opacity: 0.8 }}>
                  ({item.count})
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
