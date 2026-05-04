import { AnimatePresence, motion } from 'framer-motion'
import { useMemo } from 'react'
import { useWorkout } from '../context/WorkoutContext.jsx'
import { WORKOUT_DAYS } from '../lib/workout-data.js'
import ExerciseCard from './ExerciseCard.jsx'
import PixelBadge from './PixelBadge.jsx'

const MotionDiv = motion.div

const screenVariants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
}

const listVariants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.05 } },
}

const itemVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
}

export default function SessionView() {
  const { selectedDayKey, isExerciseChecked, toggleExercise } = useWorkout()

  const day = useMemo(
    () => WORKOUT_DAYS.find((d) => d.key === selectedDayKey),
    [selectedDayKey],
  )

  if (!day) return null

  const total = day.exercises.length
  const done = day.exercises.reduce(
    (acc, ex) => acc + (isExerciseChecked(day.key, ex.name) ? 1 : 0),
    0,
  )
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <div className="mt-6">
      <div className="pixel-card border p-4" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="font-pixel text-[14px] leading-tight"
                style={{ color: day.accent }}
              >
                {day.title}
              </div>
              <div className="flex flex-wrap gap-2">
                {day.tags.map((t) => (
                  <PixelBadge key={t} color={day.accent}>
                    {t}
                  </PixelBadge>
                ))}
              </div>
            </div>
            <div className="mt-3 text-[12px] text-[var(--text-muted)]">
              <span className="font-pixel text-[10px] text-[var(--text-primary)]">
                ÉCHAUFFEMENT
              </span>{' '}
              — {day.warmup}
            </div>
          </div>

          <div className="w-[220px] flex-shrink-0">
            <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span className="font-pixel text-[10px] text-[var(--text-primary)]">
                PROGRÈS
              </span>
              <span className="text-[var(--text-primary)]">
                {done}/{total}
              </span>
            </div>
            <div
              className="mt-2 h-3 border bg-[var(--bg-surface)]"
              style={{ borderColor: 'var(--border)' }}
            >
              <MotionDiv
                className="h-full"
                style={{ background: day.accent }}
                animate={{ width: `${pct}%` }}
                transition={{ type: 'tween', duration: 0.25 }}
              />
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <MotionDiv
          key={day.key}
          variants={screenVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.2 }}
          className="mt-5"
        >
          <MotionDiv variants={listVariants} initial="initial" animate="animate">
            <div className="grid gap-4">
              {day.exercises.map((exercise) => {
                const checked = isExerciseChecked(day.key, exercise.name)
                return (
                  <MotionDiv key={exercise.name} variants={itemVariants}>
                    <ExerciseCard
                      exercise={exercise}
                      checked={checked}
                      accent={day.accent}
                      onToggle={() => toggleExercise(day.key, exercise.name)}
                    />
                  </MotionDiv>
                )
              })}
            </div>
          </MotionDiv>

          <div
            className="pixel-card mt-5 border p-4"
            style={{ borderColor: day.accent }}
          >
            <div className="flex items-start gap-3">
              <div className="font-pixel text-[12px]" style={{ color: day.accent }}>
                &gt;
              </div>
              <div className="text-[12px] text-[var(--text-primary)]">
                <span className="font-pixel text-[10px]" style={{ color: day.accent }}>
                  TIP BOXE
                </span>
                <div className="mt-2 text-[12px] text-[var(--text-muted)]">
                  {day.boxingTip}
                </div>
              </div>
            </div>
          </div>
        </MotionDiv>
      </AnimatePresence>
    </div>
  )
}

