/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [authError, setAuthError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function boot() {
      setAuthLoading(true)
      const { data, error } = await supabase.auth.getSession()
      if (!isMounted) return
      if (error) setAuthError(error.message)
      setSession(data?.session ?? null)
      setUser(data?.session?.user ?? null)
      setAuthLoading(false)
    }

    boot()

    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next)
      setUser(next?.user ?? null)
      setAuthLoading(false)
    })

    return () => {
      isMounted = false
      sub?.subscription?.unsubscribe()
    }
  }, [])

  async function sendMagicLink(email) {
    setAuthError(null)
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin },
    })
    if (error) {
      setAuthError(error.message)
      return { ok: false, error: error.message }
    }
    return { ok: true }
  }

  /** Connexion classique email + mot de passe (activé dans Supabase : Authentication → Providers → Email). */
  async function signInWithPassword(email, password) {
    setAuthError(null)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setAuthError(error.message)
      return { ok: false, error: error.message }
    }
    return { ok: true }
  }

  /** Création de compte email + mot de passe. Si la confirmation email est obligatoire, `session` est null jusqu’au clic dans le mail. */
  async function signUp(email, password) {
    setAuthError(null)
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}` },
    })
    if (error) {
      setAuthError(error.message)
      return { ok: false, error: error.message }
    }
    return { ok: true, session: data.session ?? null }
  }

  async function signOut() {
    setAuthError(null)
    const { error } = await supabase.auth.signOut()
    if (error) setAuthError(error.message)
  }

  const value = useMemo(
    () => ({
      session,
      user,
      authLoading,
      authError,
      sendMagicLink,
      signInWithPassword,
      signUp,
      signOut,
    }),
    [session, user, authLoading, authError],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth doit être utilisé dans <AuthProvider>')
  return ctx
}

