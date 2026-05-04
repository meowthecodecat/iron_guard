import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext.jsx'
import { useRPG } from '../context/RPGContext.jsx'
import { getLevelFromXp, getXpProgressPercent } from '../lib/rpg-data.js'
import PlayerCharacter from './PlayerCharacter.jsx'

const MotionDiv = motion.div
const MotionSpan = motion.span

export default function PlayerHUD() {
  const { signOut } = useAuth()
  const { profile, xpFloat, xpBarFlash, levelUpInfo, achievementToast } = useRPG()

  if (!profile) return null

  const xp = profile.total_xp ?? 0
  const level = getLevelFromXp(xp)
  const pct = getXpProgressPercent(xp)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg-base)]/95 backdrop-blur-[2px]">
        <div className="relative mx-auto flex max-w-[980px] items-center gap-4 px-4 py-3">
          <div className="flex-shrink-0 overflow-hidden" style={{ width: 44, height: 66 }}>
            <PlayerCharacter
              levelVisual={Math.min(5, Math.max(1, profile.current_level ?? level.level))}
              pose="idle"
              size={{ w: 80, h: 120 }}
              className="origin-top-left scale-[0.52]"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-pixel truncate text-[11px] text-[var(--text-primary)]">
                {profile.username ?? 'FIGHTER'}
              </span>
              <span
                className="font-pixel border px-2 py-1 text-[8px]"
                style={{ borderColor: level.color, color: level.color }}
              >
                {level.title}
              </span>
            </div>
            <div
              className={`xp-bar-track relative mt-2 h-3 w-full max-w-[320px] border border-[var(--border)] bg-[var(--bg-surface)] ${xpBarFlash ? 'xp-bar-flash' : ''}`}
            >
              <MotionDiv
                className="xp-bar-fill h-full"
                style={{ backgroundColor: level.color }}
                animate={{ width: `${pct}%` }}
                transition={{ type: 'tween', duration: 0.35 }}
              />
              <AnimatePresence>
                {xpFloat ? (
                  <MotionSpan
                    key={xpFloat.id}
                    initial={{ opacity: 1, y: 8 }}
                    animate={{ opacity: 0, y: -28 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="pointer-events-none absolute right-2 top-[-22px] font-pixel text-[9px] text-[var(--accent-yellow)]"
                  >
                    +{xpFloat.amount} XP
                  </MotionSpan>
                ) : null}
              </AnimatePresence>
            </div>
            <div className="mt-1 font-pixel text-[8px] text-[var(--text-muted)]">
              XP {xp}
            </div>
          </div>

          <button
            type="button"
            onClick={signOut}
            className="pixel-card pixel-interactive pixel-focus flex-shrink-0 border px-2 py-2"
            style={{ ['--shadow-color']: 'var(--accent-red)' }}
          >
            <span className="font-pixel text-[8px]">OUT</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {levelUpInfo ? (
          <MotionDiv
            key="lvl"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/85 px-6"
          >
            <div className="border border-[var(--accent-yellow)] bg-[var(--bg-card)] px-8 py-10 text-center shadow-[8px_8px_0_#ffd93d]">
              <div className="font-pixel text-[14px] text-[var(--accent-yellow)]">LEVEL UP!</div>
              <div className="mt-4 font-pixel text-[22px] text-[var(--text-primary)]">
                {levelUpInfo.title}
              </div>
              <div className="mt-3 font-pixel text-[12px] text-[var(--text-muted)]">
                NIVEAU {levelUpInfo.level}
              </div>
              <div className="mx-auto mt-6 w-[120px]">
                <PlayerCharacter levelVisual={Math.min(5, levelUpInfo.level)} pose="victory" />
              </div>
            </div>
          </MotionDiv>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {achievementToast ? (
          <MotionDiv
            key={achievementToast.key}
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'tween', duration: 0.25 }}
            className="fixed bottom-24 right-4 z-[950] max-w-[280px] border border-[var(--accent-green)] bg-[var(--bg-card)] px-4 py-3 shadow-[6px_6px_0_#4dff91]"
          >
            <div className="flex items-start gap-3">
              <MotionSpan
                className="text-2xl"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 0.35 }}
              >
                {achievementToast.icon}
              </MotionSpan>
              <div>
                <div className="font-pixel text-[9px] text-[var(--accent-green)]">SUCCÈS</div>
                <div className="font-pixel mt-1 text-[10px] text-[var(--text-primary)]">
                  {achievementToast.label}
                </div>
                <div className="mt-1 text-[11px] text-[var(--text-muted)]">
                  +{achievementToast.xp} XP
                </div>
              </div>
            </div>
          </MotionDiv>
        ) : null}
      </AnimatePresence>
    </>
  )
}
