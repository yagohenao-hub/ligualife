import React from 'react'
import { Pause, Play } from 'lucide-react'
import { Badge, Button, ProgressBar, Tile } from '@/components/ui'
import styles from './domain.module.css'

const DAY_LABELS = ['L', 'M', 'X', 'J', 'V', 'S', 'D']

export interface WeeklyStreakCardProps {
  completedDays: boolean[]
  todayIndex: number
  title?: string
}

export function WeeklyStreakCard({
  completedDays,
  todayIndex,
  title = 'Constancia semanal',
}: WeeklyStreakCardProps) {
  return (
    <Tile padding="sm">
      <h3 style={{ fontFamily: 'var(--f-ui)', fontSize: '0.94rem', fontWeight: 700, color: 'var(--ink)' }}>
        {title}
      </h3>
      <div className={styles.daysRow} aria-label={title}>
        {DAY_LABELS.map((d, idx) => {
          const isToday = idx === todayIndex
          const isDone = Boolean(completedDays[idx])
          const cls = isToday ? styles.dayToday : isDone ? styles.dayDone : ''
          return (
            <span key={d} className={`${styles.dayCircle} ${cls}`.trim()}>
              {d}
            </span>
          )
        })}
      </div>
    </Tile>
  )
}

export interface AudioPlayerProps {
  playing: boolean
  progressPct: number
  durationLabel: string
  onTogglePlay: () => void
  feedbackBadge?: string
}

export function AudioPlayer({
  playing,
  progressPct,
  durationLabel,
  onTogglePlay,
  feedbackBadge,
}: AudioPlayerProps) {
  return (
    <div className={styles.audioPlayer}>
      <Button
        variant="cyan"
        size="icon"
        onClick={onTogglePlay}
        aria-label={playing ? 'Pausar audio' : 'Reproducir audio'}
      >
        {playing ? <Pause size={18} strokeWidth={2.1} /> : <Play size={18} strokeWidth={2.1} />}
      </Button>
      <div className={styles.audioTrack}>
        <ProgressBar value={progressPct} max={100} />
      </div>
      <span className={styles.audioDuration}>{durationLabel}</span>
      {feedbackBadge && <Badge variant="ok">{feedbackBadge}</Badge>}
    </div>
  )
}
