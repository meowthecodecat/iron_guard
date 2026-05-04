import StatsScreen from '../components/StatsScreen.jsx'
import { useRPG } from '../context/RPGContext.jsx'
import { getLevelFromXp } from '../lib/rpg-data.js'

export default function Profile() {
  const { profile, loading, error } = useRPG()
  if (!profile) return null

  const xp = profile.total_xp ?? 0
  const lv = getLevelFromXp(xp)

  return (
    <div>
      <h1 className="font-pixel text-[12px] text-[var(--text-primary)]">PROFIL COMBATTANT</h1>
      <div className="mt-4 border border-[var(--border)] bg-[var(--bg-card)] p-4">
        <div className="font-pixel text-[14px] text-[var(--text-primary)]">
          {profile.username ?? 'FIGHTER'}
        </div>
        <div className="mt-2 font-pixel text-[10px]" style={{ color: lv.color }}>
          {lv.title} · {xp} XP
        </div>
        <div className="mt-2 grid grid-cols-2 gap-4 text-[12px] text-[var(--text-muted)]">
          <div>
            Streak actuel :{' '}
            <span className="text-[var(--text-primary)]">{profile.current_streak ?? 0}</span>
          </div>
          <div>
            Record :{' '}
            <span className="text-[var(--accent-yellow)]">{profile.longest_streak ?? 0}</span>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="mt-4 font-pixel text-[10px] text-[var(--text-muted)]">...</div>
      ) : null}
      {error ? (
        <div className="mt-4 font-pixel text-[10px] text-[var(--accent-red)]">{error}</div>
      ) : null}

      <div className="mt-10">
        <h2 className="font-pixel text-[11px] text-[var(--accent-blue)]">STATS</h2>
        <StatsScreen />
      </div>
    </div>
  )
}
