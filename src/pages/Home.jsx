import DaySelector from '../components/DaySelector.jsx'
import SessionView from '../components/SessionView.jsx'
import { useWorkout } from '../context/WorkoutContext.jsx'

export default function Home() {
  const { loading, error, savingByDay, selectedDayKey } = useWorkout()

  const isSaving = Boolean(savingByDay[selectedDayKey])

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="font-pixel text-[10px] text-[var(--text-muted)]">
          {loading ? 'SYNC...' : isSaving ? 'SAUVEGARDE...' : 'PRÊT'}
        </div>
        {error ? (
          <div className="font-pixel text-[10px] text-[var(--accent-red)]">ERREUR: {error}</div>
        ) : null}
      </div>

      <div className="mt-4">
        <DaySelector />
        <SessionView />
      </div>
    </>
  )
}
