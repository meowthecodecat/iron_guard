import { useMemo, useState } from 'react'
import { useRPG } from '../context/RPGContext.jsx'
import { ACHIEVEMENTS } from '../lib/rpg-data.js'

const filters = [
  { id: 'all', label: 'TOUT' },
  { id: 'unlocked', label: 'DÉBLOQUÉ' },
  { id: 'locked', label: 'VERROU' },
]

export default function AchievementsScreen() {
  const { achievements, loading, error } = useRPG()
  const [filter, setFilter] = useState('all')
  const unlocked = useMemo(() => new Set(achievements), [achievements])

  const list = useMemo(() => {
    return ACHIEVEMENTS.map((a) => {
      const isUn = unlocked.has(a.key)
      return { ...a, isUn }
    }).filter((a) => {
      if (filter === 'unlocked') return a.isUn
      if (filter === 'locked') return !a.isUn
      return true
    })
  }, [filter, unlocked])

  return (
    <div>
      <h1 className="font-pixel text-[12px] text-[var(--text-primary)]">FEATS</h1>
      <p className="mt-2 text-[12px] text-[var(--text-muted)]">
        Badges de style rétro — les noms restent en anglais.
      </p>

      {loading ? (
        <div className="mt-6 font-pixel text-[10px] text-[var(--text-muted)]">CHARGEMENT...</div>
      ) : null}
      {error ? (
        <div className="mt-4 font-pixel text-[10px] text-[var(--accent-red)]">{error}</div>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`pixel-card pixel-interactive pixel-focus border px-3 py-2 font-pixel text-[9px] ${
              filter === f.id ? 'border-[var(--accent-yellow)]' : 'border-[var(--border)]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {list.map((a) => (
          <AchievementCard key={a.key} def={a} unlocked={a.isUn} />
        ))}
      </div>
    </div>
  )
}

function AchievementCard({ def, unlocked }) {
  const lockedSecret = !unlocked && def.secret

  return (
    <div
      className={`rpg-shimmer pixel-card relative min-h-[140px] overflow-hidden border p-4 transition-none ${
        unlocked ? 'border-[var(--accent-green)] shadow-[4px_4px_0_#4dff91]' : 'border-[var(--border)] opacity-90'
      }`}
    >
      {!unlocked ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/55">
          <span className="font-pixel text-[18px] text-[var(--text-muted)]">
            {lockedSecret ? '???' : '🔒'}
          </span>
        </div>
      ) : null}

      <div className="text-3xl">{def.icon}</div>
      <div className="mt-2 font-pixel text-[9px] leading-snug text-[var(--text-primary)]">
        {lockedSecret ? '???' : def.label}
      </div>
      <div className="mt-2 text-[11px] text-[var(--text-muted)]">
        {lockedSecret ? '???' : def.desc}
      </div>
      <div className="mt-3 inline-block border border-[var(--border)] px-2 py-1 font-pixel text-[8px] text-[var(--accent-yellow)]">
        +{def.xp} XP
      </div>
      {unlocked ? (
        <div className="mt-2 text-[10px] text-[var(--accent-green)]">Débloqué</div>
      ) : (
        <div className="mt-2 text-[10px] text-[var(--text-muted)]">
          {lockedSecret ? 'Secret' : 'Verrouillé'}
        </div>
      )}
    </div>
  )
}
