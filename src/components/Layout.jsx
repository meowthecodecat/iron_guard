import { useAuth } from '../context/AuthContext.jsx'

export default function Layout({ children }) {
  const { user, signOut } = useAuth()

  return (
    <div className="relative min-h-[100svh] bg-[var(--bg-base)]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[999] opacity-[0.08]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, var(--scanline) 0px, var(--scanline) 2px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 4px)',
        }}
      />

      <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg-base)]/90 backdrop-blur-[2px]">
        <div className="mx-auto flex w-full max-w-[980px] items-center justify-between gap-4 px-4 py-4">
          <div className="flex flex-col gap-1">
            <div className="font-pixel text-[16px] leading-tight text-[var(--text-primary)]">
              IRON GUARD
            </div>
            <div className="text-[12px] text-[var(--text-muted)]">
              TRAIN. LOG. DOMINATE.
            </div>
          </div>

          {user ? (
            <button
              type="button"
              className="pixel-card pixel-interactive pixel-focus border px-3 py-2 text-[12px] text-[var(--text-primary)]"
              style={{ ['--shadow-color']: 'var(--accent-red)' }}
              onClick={signOut}
            >
              <span className="font-pixel">DÉCONNEXION</span>
            </button>
          ) : null}
        </div>
      </header>

      <main className="mx-auto w-full max-w-[980px] px-4 py-6">{children}</main>
    </div>
  )
}

