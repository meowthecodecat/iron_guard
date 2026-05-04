import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginScreen() {
  const { sendMagicLink, signInWithPassword, signUp, authError } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authMode, setAuthMode] = useState('login') // 'login' | 'signup'
  const [linkStatus, setLinkStatus] = useState('idle')
  const [loginStatus, setLoginStatus] = useState('idle')
  const [signupMessage, setSignupMessage] = useState(null)

  function clearFeedback() {
    setSignupMessage(null)
    setLinkStatus('idle')
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault()
    if (!email.trim() || !password) return
    setLoginStatus('loading')
    clearFeedback()
    if (authMode === 'signup') {
      const res = await signUp(email.trim(), password)
      setLoginStatus('idle')
      if (res.ok) {
        if (res.session) {
          setPassword('')
          setSignupMessage(null)
        } else {
          setPassword('')
          setSignupMessage(
            'Compte créé. Vérifie tes emails pour confirmer, puis reconnecte-toi.',
          )
        }
      }
      return
    }
    const res = await signInWithPassword(email.trim(), password)
    setLoginStatus('idle')
    if (res.ok) setPassword('')
  }

  async function handleMagicLink(e) {
    e.preventDefault()
    if (!email.trim()) return
    setLinkStatus('sending')
    setSignupMessage(null)
    setLoginStatus('idle')
    const res = await sendMagicLink(email.trim())
    setLinkStatus(res.ok ? 'sent' : 'idle')
  }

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

      <div className="mx-auto flex min-h-[100svh] w-full max-w-[720px] items-center px-4 py-10">
        <div
          className="pixel-card w-full border p-6"
          style={{
            borderColor: 'var(--border)',
            boxShadow: '6px 6px 0px var(--accent-red)',
          }}
        >
          <div className="text-center">
            <div className="font-pixel text-[26px] leading-tight text-[var(--text-primary)]">
              IRON GUARD
            </div>
            <div className="mt-3 font-pixel text-[10px] text-[var(--accent-yellow)]">
              TRAIN. LOG. DOMINATE.
            </div>
            <div className="mt-4 text-[12px] text-[var(--text-muted)]">
              Crée un compte ou connecte-toi — mot de passe ou lien magique.
            </div>
          </div>

          {/* Connexion vs inscription */}
          <div className="mt-6 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login')
                clearFeedback()
              }}
              className={[
                'pixel-card pixel-focus border px-3 py-3 text-center transition-none',
                authMode === 'login'
                  ? 'border-[var(--accent-blue)] bg-[var(--bg-surface)]'
                  : 'border-[var(--border)] bg-[var(--bg-card)] opacity-80',
              ].join(' ')}
            >
              <span className="font-pixel text-[10px] text-[var(--text-primary)]">
                CONNEXION
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('signup')
                clearFeedback()
              }}
              className={[
                'pixel-card pixel-focus border px-3 py-3 text-center transition-none',
                authMode === 'signup'
                  ? 'border-[var(--accent-green)] bg-[var(--bg-surface)]'
                  : 'border-[var(--border)] bg-[var(--bg-card)] opacity-80',
              ].join(' ')}
            >
              <span className="font-pixel text-[10px] text-[var(--text-primary)]">
                CRÉER UN COMPTE
              </span>
            </button>
          </div>

          <div className="mt-6 grid gap-6">
            <label className="grid gap-2">
              <span className="font-pixel text-[10px] text-[var(--text-primary)]">
                EMAIL
              </span>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="toi@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pixel-card pixel-focus border bg-[var(--bg-surface)] px-3 py-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                style={{ borderColor: 'var(--border)' }}
              />
            </label>

            <form onSubmit={handlePasswordSubmit} className="grid gap-3">
              <div
                className="font-pixel text-[10px]"
                style={{
                  color: authMode === 'signup' ? 'var(--accent-green)' : 'var(--accent-blue)',
                }}
              >
                {authMode === 'signup' ? 'MOT DE PASSE (nouveau)' : 'MOT DE PASSE'}
              </div>
              <label className="grid gap-2">
                <span className="sr-only">Mot de passe</span>
                <input
                  type="password"
                  autoComplete={authMode === 'signup' ? 'new-password' : 'current-password'}
                  placeholder="••••••••"
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pixel-card pixel-focus border bg-[var(--bg-surface)] px-3 py-3 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  style={{ borderColor: 'var(--border)' }}
                />
              </label>
              <p className="text-[11px] text-[var(--text-muted)]">
                {authMode === 'signup'
                  ? 'Au moins 6 caractères (règle Supabase par défaut).'
                  : null}
              </p>
              <button
                type="submit"
                disabled={loginStatus === 'loading'}
                className="pixel-card pixel-interactive pixel-focus border px-4 py-3 text-left disabled:opacity-60"
                style={{
                  borderColor: 'var(--border)',
                  ['--shadow-color']:
                    authMode === 'signup' ? 'var(--accent-green)' : 'var(--accent-blue)',
                }}
              >
                <span className="font-pixel text-[12px] text-[var(--text-primary)]">
                  {loginStatus === 'loading'
                    ? authMode === 'signup'
                      ? 'CRÉATION...'
                      : 'CONNEXION...'
                    : authMode === 'signup'
                      ? 'CRÉER MON COMPTE'
                      : 'SE CONNECTER'}
                </span>
              </button>
            </form>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-[var(--border)]" />
              <span className="font-pixel text-[9px] text-[var(--text-muted)]">OU</span>
              <div className="h-px flex-1 bg-[var(--border)]" />
            </div>

            <form onSubmit={handleMagicLink} className="grid gap-3">
              <div className="font-pixel text-[10px] text-[var(--accent-yellow)]">
                LIEN MAGIQUE
              </div>
              <p className="text-[12px] text-[var(--text-muted)]">
                Reçois un email avec un lien pour te connecter sans mot de passe.
              </p>
              <button
                type="submit"
                disabled={linkStatus === 'sending'}
                className="pixel-card pixel-interactive pixel-focus border px-4 py-3 text-left disabled:opacity-60"
                style={{
                  borderColor: 'var(--border)',
                  ['--shadow-color']: 'var(--accent-red)',
                }}
              >
                <span className="font-pixel text-[12px] text-[var(--text-primary)]">
                  {linkStatus === 'sending' ? 'ENVOI...' : 'ENVOYER LE LIEN'}
                </span>
              </button>
            </form>
          </div>

          <div className="mt-4 text-[12px]">
            {signupMessage ? (
              <div className="text-[var(--accent-green)]">{signupMessage}</div>
            ) : linkStatus === 'sent' ? (
              <div className="text-[var(--accent-green)]">
                Lien envoyé. Vérifie tes emails (et le dossier indésirables).
              </div>
            ) : authError ? (
              <div className="text-[var(--accent-red)]">{authError}</div>
            ) : (
              <div className="text-[var(--text-muted)]">
                Supabase : Authentication → Providers → Email (inscription + connexion + lien
                magique selon ta config).
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
