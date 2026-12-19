import React from 'react'
import { MessageSquare, Mic, MicOff, Video, VideoOff } from 'lucide-react'
import { Badge, Button } from '@/components/ui'
import styles from './domain.module.css'

export interface ClassroomBarProps {
  coachName: string
  topicTitle: string
  timerText?: string
  isLive?: boolean
  micMuted?: boolean
  camOff?: boolean
  onToggleMic?: () => void
  onToggleCam?: () => void
  onToggleNotes?: () => void
  onLeave?: () => void
}

export function ClassroomBar({
  coachName,
  topicTitle,
  timerText,
  isLive = true,
  micMuted = false,
  camOff = false,
  onToggleMic,
  onToggleCam,
  onToggleNotes,
  onLeave,
}: ClassroomBarProps) {
  const initials = coachName
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()

  return (
    <div className={styles.classroomBar}>
      <div className={styles.classroomMeta}>
        <span className={styles.avatar} aria-hidden="true">
          {initials}
        </span>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', flexWrap: 'wrap' }}>
            <strong style={{ fontFamily: 'var(--f-ui)', fontSize: '0.96rem', color: 'var(--ink)' }}>
              Sesión con {coachName}
            </strong>
            {isLive && (
              <Badge variant="err">
                <i className={styles.liveDot} aria-hidden="true" />
                <span>En vivo</span>
              </Badge>
            )}
          </div>
          <div style={{ fontSize: '0.84rem', color: 'var(--ink-2)', marginTop: 2 }}>
            {topicTitle}
            {timerText && (
              <>
                {' '}· <span style={{ fontFamily: 'var(--f-mono)', fontWeight: 700 }}>{timerText}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className={styles.classroomControls}>
        {onToggleMic && (
          <Button variant="ghost" size="sm" aria-pressed={micMuted} onClick={onToggleMic}>
            {micMuted ? <MicOff size={16} strokeWidth={2.1} /> : <Mic size={16} strokeWidth={2.1} />}
            <span>{micMuted ? 'Silenciado' : 'Micrófono'}</span>
          </Button>
        )}
        {onToggleCam && (
          <Button variant="ghost" size="sm" aria-pressed={camOff} onClick={onToggleCam}>
            {camOff ? <VideoOff size={16} strokeWidth={2.1} /> : <Video size={16} strokeWidth={2.1} />}
            <span>Cámara</span>
          </Button>
        )}
        {onToggleNotes && (
          <Button variant="soft" size="sm" onClick={onToggleNotes}>
            <MessageSquare size={16} strokeWidth={2.1} />
            <span>Notas</span>
          </Button>
        )}
        {onLeave && (
          <Button variant="danger" size="sm" onClick={onLeave}>
            Salir de sala
          </Button>
        )}
      </div>
    </div>
  )
}
