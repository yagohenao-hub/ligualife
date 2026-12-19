import React from 'react'
import { Copy } from 'lucide-react'
import { Button } from '@/components/ui'
import styles from './domain.module.css'

export interface SenseBoardProps {
  protagonist: string
  protagonistHint?: string
  moment: string
  momentHint?: string
  action: string
  actionHint?: string
  naturalPhrase?: string
  compact?: boolean
  onCopyPhrase?: (phrase: string) => void
}

export function SenseBoard({
  protagonist,
  protagonistHint = 'Quién actúa',
  moment,
  momentHint = 'Cuándo sucede',
  action,
  actionHint = 'Qué ocurrió',
  naturalPhrase,
  compact = false,
  onCopyPhrase,
}: SenseBoardProps) {
  const handleCopy = async () => {
    if (!naturalPhrase) return
    try {
      await navigator.clipboard.writeText(naturalPhrase)
    } catch {}
    onCopyPhrase?.(naturalPhrase)
  }

  return (
    <div>
      <div
        className={compact ? styles.senseBoardCompact : styles.senseBoard}
        aria-label="Bloque de sentido"
      >
        <div className={`${styles.senseSlot} ${styles.slot1}`}>
          <small className={styles.slotTag}>Protagonista</small>
          <strong className={styles.slotValue}>{protagonist}</strong>
          {!compact && <span className={styles.slotHint}>{protagonistHint}</span>}
        </div>
        <div className={`${styles.senseSlot} ${styles.slot2}`}>
          <small className={styles.slotTag}>Momento</small>
          <strong className={styles.slotValue}>{moment}</strong>
          {!compact && <span className={styles.slotHint}>{momentHint}</span>}
        </div>
        <div className={`${styles.senseSlot} ${styles.slot3}`}>
          <small className={styles.slotTag}>Acción</small>
          <strong className={styles.slotValue}>{action}</strong>
          {!compact && <span className={styles.slotHint}>{actionHint}</span>}
        </div>
      </div>

      {naturalPhrase && !compact && (
        <div className={styles.senseFooter}>
          <span style={{ fontSize: '0.88rem', color: 'var(--ink-2)' }}>
            Frase natural: <strong style={{ color: 'var(--ink)' }}>&ldquo;{naturalPhrase}&rdquo;</strong>
          </span>
          <Button variant="soft" size="sm" onClick={handleCopy}>
            <Copy size={15} strokeWidth={2.1} />
            <span>Copiar frase</span>
          </Button>
        </div>
      )}
    </div>
  )
}
