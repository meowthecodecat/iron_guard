import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import BottomNav from './BottomNav.jsx'
import PlayerHUD from './PlayerHUD.jsx'

const MotionDiv = motion.div

export default function GameShell() {
  const location = useLocation()

  return (
    <div className="relative min-h-[100svh] bg-[var(--bg-base)] pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[999] opacity-[0.08]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, var(--scanline) 0px, var(--scanline) 2px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 4px)',
        }}
      />

      <PlayerHUD />

      <AnimatePresence mode="wait">
        <MotionDiv
          key={location.pathname}
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -28 }}
          transition={{ duration: 0.18 }}
          className="mx-auto w-full max-w-[980px] px-4 pb-6 pt-4"
        >
          <Outlet />
        </MotionDiv>
      </AnimatePresence>

      <BottomNav />
    </div>
  )
}
