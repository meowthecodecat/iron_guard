import { WORKOUT_DAYS } from '../lib/workout-data.js'
import { useWorkout } from '../context/WorkoutContext.jsx'

export default function DaySelector() {
  const { selectedDayKey, setSelectedDayKey } = useWorkout()

  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2">
      <div className="flex min-w-max gap-3">
        {WORKOUT_DAYS.map((day) => {
          const selected = day.key === selectedDayKey
          return (
            <button
              key={day.key}
              type="button"
              onClick={() => setSelectedDayKey(day.key)}
              className={[
                'pixel-card pixel-interactive pixel-focus w-[220px] flex-shrink-0 border p-3 text-left',
                selected ? 'bg-[var(--bg-surface)]' : 'bg-[var(--bg-card)]',
              ].join(' ')}
              style={{
                borderColor: selected ? day.accent : 'var(--border)',
                ['--shadow-color']: day.accent,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="font-pixel text-[12px] text-[var(--text-primary)]">
                  {day.label}
                </div>
                <div
                  className="h-2 w-10 border"
                  style={{ borderColor: day.accent, background: day.accent }}
                />
              </div>
              <div className="mt-2 text-[13px] font-semibold text-[var(--text-primary)]">
                {day.title}
              </div>
              <div className="mt-2 text-[11px] text-[var(--text-muted)]">
                {day.tags.join(' • ')}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

