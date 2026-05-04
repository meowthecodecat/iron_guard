import { motion } from 'framer-motion'
import PixelBadge from './PixelBadge.jsx'

const MotionSpan = motion.span

export default function ExerciseCard({ exercise, checked, accent, onToggle }) {
  return (
    <div
      className={[
        'pixel-card pixel-interactive border p-4',
        checked ? 'bg-[var(--bg-surface)]' : 'bg-[var(--bg-card)]',
      ].join(' ')}
      style={{ borderColor: 'var(--border)', ['--shadow-color']: accent }}
    >
      <button
        type="button"
        className="flex w-full items-start gap-4 text-left"
        onClick={onToggle}
      >
        <MotionSpan
          className="mt-1 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center border"
          style={{
            borderColor: checked ? accent : 'var(--border)',
            background: checked ? accent : 'transparent',
          }}
          animate={checked ? { scale: [1, 1.2, 1] } : { scale: 1 }}
          transition={{ duration: 0.18 }}
        >
          <span
            className="h-2 w-2"
            style={{
              background: checked ? 'var(--bg-base)' : 'transparent',
            }}
          />
        </MotionSpan>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div
              className={[
                'min-w-0 text-[14px] font-semibold',
                checked ? 'line-through opacity-80' : '',
              ].join(' ')}
            >
              {exercise.name}
            </div>
            <PixelBadge color={accent}>{exercise.sets}</PixelBadge>
          </div>
          <div className="mt-2 text-[12px] text-[var(--text-muted)]">
            {exercise.note}
          </div>
        </div>
      </button>
    </div>
  )
}

