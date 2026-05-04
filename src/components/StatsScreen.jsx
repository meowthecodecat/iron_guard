import { useMemo } from 'react'
import { useRPG } from '../context/RPGContext.jsx'
import { WORKOUT_DAYS } from '../lib/workout-data.js'
import { countFullTrainingDays } from '../lib/rpg-achievement-eval.js'
import { mondayISO } from '../lib/rpg-utils.js'

export default function StatsScreen() {
  const { profile, sessionsRows, bossHistory, loading, error } = useRPG()

  const stats = useMemo(() => {
    const mon = mondayISO()
    const prev = new Date(mon)
    prev.setDate(prev.getDate() - 7)
    const prevMon = prev.toISOString().slice(0, 10)

    const thisWeek = countFullTrainingDays(sessionsRows, mon)
    const lastWeek = countFullTrainingDays(sessionsRows, prevMon)

    let totalEx = 0
    const byWeekDay = new Map()
    for (const r of sessionsRows) {
      const k = `${r.week_start}:${r.day_key}`
      const p = byWeekDay.get(k)
      if (!p || new Date(r.completed_at ?? 0) > new Date(p.completed_at ?? 0)) byWeekDay.set(k, r)
    }
    for (const r of byWeekDay.values()) {
      totalEx += (r.completed_exercises ?? []).length
    }

    const bossW = bossHistory.filter((b) => b.result === 'victory').length
    const bossL = bossHistory.filter((b) => b.result === 'defeat').length

    const dowBars = WORKOUT_DAYS.map((day) => {
      let max = 0
      for (const r of byWeekDay.values()) {
        if (r.day_key !== day.key) continue
        max += (r.completed_exercises ?? []).length
      }
      return { label: day.label, value: max }
    })

    return {
      thisWeek,
      lastWeek,
      streak: profile?.current_streak ?? 0,
      longest: profile?.longest_streak ?? 0,
      totalEx,
      bossW,
      bossL,
      dowBars,
    }
  }, [bossHistory, profile, sessionsRows])

  const maxBar = Math.max(1, ...stats.dowBars.map((b) => b.value))

  return (
    <div className="grid gap-8">
      <div>
        <h2 className="font-pixel text-[11px] text-[var(--accent-blue)]">STREAK</h2>
        <div className="mt-3 flex gap-8">
          <div>
            <div className="font-pixel text-[28px] text-[var(--text-primary)]">{stats.streak}</div>
            <div className="text-[11px] text-[var(--text-muted)]">Actuel</div>
          </div>
          <div>
            <div className="font-pixel text-[28px] text-[var(--accent-yellow)]">{stats.longest}</div>
            <div className="text-[11px] text-[var(--text-muted)]">Record</div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="font-pixel text-[11px] text-[var(--accent-green)]">SEMAINES</h2>
        <p className="mt-2 text-[12px] text-[var(--text-muted)]">
          Séances complètes (5 jours max) cette semaine vs la précédente.
        </p>
        <div className="mt-4 flex gap-4">
          <PixelCompare label="CETTE SEMAINE" value={stats.thisWeek} max={5} color="var(--accent-green)" />
          <PixelCompare label="LA SEMAINE DERNIERE" value={stats.lastWeek} max={5} color="var(--accent-blue)" />
        </div>
      </div>

      <div>
        <h2 className="font-pixel text-[11px] text-[var(--text-muted)]">CHECKS PAR JOUR</h2>
        <svg width="100%" height="140" viewBox="0 0 320 140" className="mt-4">
          {stats.dowBars.map((b, i) => {
            const h = Math.round((b.value / maxBar) * 80)
            const x = 16 + i * 44
            return (
              <g key={b.label}>
                <rect
                  x={x}
                  y={100 - h}
                  width="28"
                  height={h}
                  fill="var(--accent-red)"
                  stroke="#0a0a0f"
                  strokeWidth="1"
                />
                <text x={x + 6} y="118" className="fill-[var(--text-muted)] font-pixel text-[8px]">
                  {b.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="pixel-card border border-[var(--border)] p-4">
          <div className="font-pixel text-[9px] text-[var(--text-muted)]">EXERCICES COCHÉS</div>
          <div className="mt-2 font-pixel text-[22px] text-[var(--text-primary)]">{stats.totalEx}</div>
        </div>
        <div className="pixel-card border border-[var(--border)] p-4">
          <div className="font-pixel text-[9px] text-[var(--text-muted)]">BOSS W / L</div>
          <div className="mt-2 font-pixel text-[22px] text-[var(--accent-yellow)]">
            {stats.bossW} / {stats.bossL}
          </div>
        </div>
      </div>

      {loading ? <div className="font-pixel text-[10px] text-[var(--text-muted)]">MAJ...</div> : null}
      {error ? <div className="font-pixel text-[10px] text-[var(--accent-red)]">{error}</div> : null}
    </div>
  )
}

function PixelCompare({ label, value, max, color }) {
  const pct = Math.round((value / max) * 100)
  return (
    <div className="flex-1 border border-[var(--border)] bg-[var(--bg-card)] p-3">
      <div className="font-pixel text-[8px] text-[var(--text-muted)]">{label}</div>
      <div className="mt-2 h-4 border border-[var(--border)] bg-[var(--bg-surface)]">
        <div className="h-full" style={{ width: `${pct}%`, background: color }} />
      </div>
      <div className="mt-2 font-pixel text-[14px]" style={{ color }}>
        {value}/{max}
      </div>
    </div>
  )
}
