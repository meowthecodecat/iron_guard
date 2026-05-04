import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'TRAIN', icon: '🥊', end: true },
  { to: '/profile', label: 'PROFIL', icon: '👤' },
  { to: '/achievements', label: 'FEATS', icon: '🏆' },
  { to: '/boss', label: 'BOSS', icon: '⚔️' },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--border)] bg-[var(--bg-base)]/95 backdrop-blur-[2px]">
      <div className="mx-auto grid max-w-[980px] grid-cols-4 gap-1 px-2 py-2">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) =>
              [
                'pixel-focus flex flex-col items-center justify-center gap-1 border px-2 py-2 text-center transition-none',
                isActive
                  ? 'border-[var(--accent-red)] bg-[var(--bg-surface)] shadow-[0_-4px_0_0_var(--accent-red)]'
                  : 'border-transparent opacity-75 hover:opacity-100',
              ].join(' ')
            }
          >
            <span className="text-lg leading-none">{l.icon}</span>
            <span className="font-pixel text-[8px] text-[var(--text-primary)]">{l.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
