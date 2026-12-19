import React from 'react'
import styles from './domain.module.css'

export interface TimeSlotOption {
  id: string
  label: string
  disabled?: boolean
}

export interface SlotPickerProps {
  slots: TimeSlotOption[]
  selectedId: string | null
  onSelect: (id: string) => void
  ariaLabel?: string
}

export function SlotPicker({
  slots,
  selectedId,
  onSelect,
  ariaLabel = 'Horarios disponibles',
}: SlotPickerProps) {
  return (
    <div className={styles.slotGrid} role="group" aria-label={ariaLabel}>
      {slots.map((slot) => {
        const active = slot.id === selectedId
        return (
          <button
            key={slot.id}
            type="button"
            className={styles.slotBtn}
            aria-pressed={active}
            disabled={slot.disabled}
            onClick={() => onSelect(slot.id)}
          >
            {slot.label}
          </button>
        )
      })}
    </div>
  )
}
