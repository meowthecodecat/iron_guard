import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useRPG } from '../context/RPGContext.jsx'
import PlayerCharacter from './PlayerCharacter.jsx'
import { mondayISO } from '../lib/rpg-utils.js'

const MotionDiv = motion.div

export default function BossScreen() {
  const {
    getCurrentBoss,
    getWeekSessionCount,
    recordBossFight,
    bossHistory,
    profile,
    loading,
    error,
  } = useRPG()

  const boss = getCurrentBoss()
  const weekStart = mondayISO()
  const sessionsDone = getWeekSessionCount()

  const alreadyFought = useMemo(() => {
    if (!boss) return false
    return bossHistory.some((b) => b.boss_key === boss.key && b.week_start === weekStart)
  }, [boss, bossHistory, weekStart])

  const [fightPhase, setFightPhase] = useState('idle')
  const [result, setResult] = useState(null)

  const unlocked = boss ? sessionsDone >= boss.sessionsRequired : false

  async function runFight() {
    if (!boss || !profile || fightPhase !== 'idle') return
    const victory = sessionsDone >= boss.sessionsRequired

    setFightPhase('charge')
    window.setTimeout(() => setFightPhase('flash'), 500)
    window.setTimeout(() => {
      setFightPhase('result')
      setResult(victory ? 'victory' : 'defeat')
      recordBossFight({
        bossKey: boss.key,
        weekStart,
        sessionsCompleted: sessionsDone,
        result: victory ? 'victory' : 'defeat',
      })
    }, 780)
    window.setTimeout(() => setFightPhase('idle'), 3200)
    window.setTimeout(() => setResult(null), 3000)
  }

  if (!boss) {
    return (
      <div className="font-pixel text-[10px] text-[var(--text-muted)]">Aucun boss disponible.</div>
    )
  }

  return (
    <div className="relative">
      <h1 className="font-pixel text-[12px] text-[var(--text-primary)]">BOSS</h1>
      <p className="mt-2 text-[12px] text-[var(--text-muted)]">
        Affronte le boss de ta tranche — résultat selon tes séances complétées cette semaine.
      </p>

      {loading ? (
        <div className="mt-4 font-pixel text-[10px]">...</div>
      ) : null}
      {error ? (
        <div className="mt-4 font-pixel text-[10px] text-[var(--accent-red)]">{error}</div>
      ) : null}

      <div className="mt-6 border border-[var(--border)] bg-[var(--bg-card)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-pixel text-[11px]" style={{ color: boss.color }}>
              {boss.name}
            </div>
            <div className="mt-2 flex gap-1">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} className={i < boss.difficulty ? 'text-[var(--accent-yellow)]' : 'text-[var(--border)]'}>
                  ★
                </span>
              ))}
            </div>
          </div>
          <div className="font-pixel text-[10px] text-[var(--text-muted)]">
            {sessionsDone}/{boss.sessionsRequired} séances
          </div>
        </div>
        <p className="mt-4 text-[12px] text-[var(--text-muted)]">{boss.desc}</p>

        <div className="relative mt-8 flex h-[160px] items-end justify-between gap-4 overflow-hidden px-2">
          <MotionDiv
            animate={
              fightPhase === 'charge'
                ? { x: 40 }
                : fightPhase === 'flash'
                  ? { x: 40 }
                  : { x: 0 }
            }
            transition={{ duration: 0.5, ease: 'easeIn' }}
            className="origin-bottom scale-90"
          >
            <PlayerCharacter
              levelVisual={Math.min(5, Math.max(1, profile?.current_level ?? 1))}
              pose={result === 'victory' ? 'victory' : result === 'defeat' ? 'defeat' : 'idle'}
            />
          </MotionDiv>

          <MotionDiv
            animate={
              fightPhase === 'charge'
                ? { x: -40 }
                : fightPhase === 'flash'
                  ? { x: -40 }
                  : { x: 0 }
            }
            transition={{ duration: 0.5, ease: 'easeIn' }}
            className="origin-bottom scale-90"
          >
            <BossFigure color={boss.color} pose={result === 'defeat' ? 'victory' : result === 'victory' ? 'defeat' : 'idle'} />
          </MotionDiv>
        </div>

        <AnimatePresence>
          {fightPhase === 'flash' ? (
            <MotionDiv
              key="flash"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none fixed inset-0 z-[900] bg-white"
            />
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {result ? (
            <MotionDiv
              key="res"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none fixed inset-0 z-[910] flex items-center justify-center bg-black/70 px-6"
            >
              <div
                className={`font-pixel border px-8 py-10 text-center text-[18px] ${
                  result === 'victory'
                    ? 'border-[var(--accent-green)] text-[var(--accent-green)] shadow-[8px_8px_0_#4dff91]'
                    : 'border-[var(--accent-red)] text-[var(--accent-red)] shadow-[8px_8px_0_#ff4d1c]'
                }`}
              >
                {result === 'victory' ? 'VICTOIRE' : 'DÉFAITE'}
              </div>
            </MotionDiv>
          ) : null}
        </AnimatePresence>

        <div className="mt-8">
          <button
            type="button"
            disabled={!unlocked || alreadyFought || fightPhase !== 'idle'}
            onClick={runFight}
            className="pixel-card pixel-interactive pixel-focus w-full border px-4 py-4 text-left disabled:opacity-40"
            style={{ ['--shadow-color']: boss.color }}
          >
            <span className="font-pixel text-[12px] text-[var(--text-primary)]">
              {!unlocked
                ? `ENCORE ${boss.sessionsRequired - sessionsDone} SÉANCES`
                : alreadyFought
                  ? 'COMBAT DÉJÀ JOUÉ CETTE SEMAINE'
                  : 'COMBATTRE'}
            </span>
          </button>
        </div>

        <p className="mt-4 text-[11px] text-[var(--text-muted)]">
          {result === 'victory' ? boss.defeatQuote : result === 'defeat' ? boss.victoryQuote : null}
        </p>
      </div>
    </div>
  )
}

function BossFigure({ color, pose }) {
  const outline = '#0a0a0f'
  const anim = pose === 'idle' ? 'player-bob' : pose === 'victory' ? 'player-victory' : 'player-defeat'
  return (
    <svg width={80} height={120} viewBox="0 0 80 120" shapeRendering="crispEdges" className={anim}>
      <rect x="16" y="104" width="48" height="12" fill="#000" opacity="0.25" />
      <rect x="28" y="88" width="12" height="24" fill={color} stroke={outline} strokeWidth="1" />
      <rect x="40" y="88" width="12" height="24" fill={color} stroke={outline} strokeWidth="1" />
      <rect x="28" y="44" width="24" height="36" fill="#7a7a9a" stroke={outline} strokeWidth="1" />
      <rect x="16" y="48" width="12" height="28" fill="#7a7a9a" stroke={outline} strokeWidth="1" />
      <rect x="52" y="48" width="12" height="28" fill="#7a7a9a" stroke={outline} strokeWidth="1" />
      <rect x="8" y="52" width="16" height="16" fill={color} stroke={outline} strokeWidth="1" />
      <rect x="56" y="52" width="16" height="16" fill={color} stroke={outline} strokeWidth="1" />
      <rect x="28" y="16" width="24" height="24" fill="#c8b8a8" stroke={outline} strokeWidth="1" />
      <rect x="32" y="24" width="4" height="4" fill="#0a0a0f" />
      <rect x="44" y="24" width="4" height="4" fill="#0a0a0f" />
    </svg>
  )
}
