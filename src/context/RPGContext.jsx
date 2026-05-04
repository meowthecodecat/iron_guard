/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { supabase } from '../lib/supabase.js'
import {
  ACHIEVEMENTS,
  BOSSES,
  XP_REWARDS,
  getLevelFromXp,
  getXpProgressPercent,
} from '../lib/rpg-data.js'
import {
  filterAchievementKeysToUnlock,
  countFullTrainingDays,
  countFullSessionsEver,
  isDayFullyComplete,
} from '../lib/rpg-achievement-eval.js'
import { setRpgSessionSavedHandler } from '../lib/rpg-bridge.js'
import { useAuth } from './AuthContext.jsx'
import { mondayISO } from '../lib/rpg-utils.js'

const RPGContext = createContext(null)

export { mondayISO }

function programWeekFromProfile(profile) {
  if (!profile?.created_at) return 1
  const monNow = mondayISO(new Date())
  const monSignup = mondayISO(new Date(profile.created_at))
  const weeks = Math.floor(
    (new Date(monNow).getTime() - new Date(monSignup).getTime()) /
      (7 * 24 * 60 * 60 * 1000),
  )
  return Math.max(1, weeks + 1)
}

function pickBossForProgramWeek(pw) {
  const eligible = BOSSES.filter((b) => b.week <= pw).sort((a, b) => b.week - a.week)
  return eligible[0] ?? BOSSES[0]
}

function mergeSessionDetail(rows, detail) {
  const copy = [...(rows ?? [])]
  const idx = copy.findIndex(
    (r) => r.week_start === detail.weekStart && r.day_key === detail.dayKey,
  )
  const synthetic = {
    week_start: detail.weekStart,
    day_key: detail.dayKey,
    completed_exercises: detail.completedExercises,
    completed_at: detail.completedAtISO,
  }
  if (idx >= 0) copy[idx] = { ...copy[idx], ...synthetic }
  else copy.unshift(synthetic)
  return copy
}

export function RPGProvider({ children }) {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [achievementKeys, setAchievementKeys] = useState([])
  const [bossHistory, setBossHistory] = useState([])
  const [sessionsRows, setSessionsRows] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [xpFloat, setXpFloat] = useState(null)
  const [xpBarFlash, setXpBarFlash] = useState(false)
  const [levelUpInfo, setLevelUpInfo] = useState(null)
  const [achievementToast, setAchievementToast] = useState(null)

  const refreshAll = useCallback(async () => {
    if (!user) return
    setLoading(true)
    setError(null)
    try {
      const [profRes, achRes, bossRes, sessRes] = await Promise.all([
        supabase.from('player_profiles').select('*').eq('user_id', user.id).maybeSingle(),
        supabase.from('player_achievements').select('achievement_key, unlocked_at').eq('user_id', user.id),
        supabase.from('boss_fights').select('*').eq('user_id', user.id).order('fought_at', { ascending: false }).limit(120),
        supabase.from('sessions').select('*').eq('user_id', user.id).order('completed_at', { ascending: false }).limit(900),
      ])

      if (profRes.error) throw profRes.error
      if (achRes.error) throw achRes.error
      if (bossRes.error) throw bossRes.error
      if (sessRes.error) throw sessRes.error

      let prof = profRes.data
      if (!prof) {
        const ins = await supabase
          .from('player_profiles')
          .upsert({ user_id: user.id, username: 'FIGHTER' }, { onConflict: 'user_id' })
          .select()
          .single()
        if (ins.error) throw ins.error
        prof = ins.data
      }

      setProfile(prof)
      setAchievementKeys((achRes.data ?? []).map((r) => r.achievement_key))
      setBossHistory(bossRes.data ?? [])
      setSessionsRows(sessRes.data ?? [])
    } catch (e) {
      setError(e?.message ?? String(e))
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    if (!user) return
    void Promise.resolve().then(() => refreshAll())
  }, [user, refreshAll])

  const applyXpToDb = useCallback(
    async (nextXp, nextLevel) => {
      if (!user) return
      const { error: upErr } = await supabase
        .from('player_profiles')
        .update({ total_xp: nextXp, current_level: nextLevel })
        .eq('user_id', user.id)
      if (upErr) setError(upErr.message)
    },
    [user],
  )

  const addXp = useCallback(
    async (amount, reasonTag, opts = {}) => {
      if (!user || amount <= 0) return
      const silentFloat = opts.silentFloat === true

      setProfile((prev) => {
        if (!prev) return prev
        const oldXp = prev.total_xp ?? 0
        const oldLevel = getLevelFromXp(oldXp).level
        const nextXp = oldXp + amount
        const nextLv = getLevelFromXp(nextXp)
        if (!silentFloat) {
          setXpFloat({
            id: crypto.randomUUID?.() ?? String(Date.now()),
            amount,
            reason: reasonTag ?? '',
          })
          window.setTimeout(() => setXpFloat(null), 1000)
          if (!opts.skipBarFlash) {
            setXpBarFlash(true)
            window.setTimeout(() => setXpBarFlash(false), 240)
          }
        }
        if (nextLv.level > oldLevel) {
          setLevelUpInfo({ title: nextLv.title, level: nextLv.level })
          window.setTimeout(() => setLevelUpInfo(null), 2500)
        }
        window.queueMicrotask(() => applyXpToDb(nextXp, nextLv.level))
        return {
          ...prev,
          total_xp: nextXp,
          current_level: nextLv.level,
        }
      })
    },
    [applyXpToDb, user],
  )

  const unlockAchievementRows = useCallback(
    async (keys) => {
      if (!user || keys.length === 0) return
      let xpSum = 0
      for (const key of keys) {
        const def = ACHIEVEMENTS.find((a) => a.key === key)
        xpSum += def?.xp ?? 0
      }
      const primary = ACHIEVEMENTS.find((a) => a.key === keys[0])
      if (primary) {
        setAchievementToast({
          key: primary.key,
          label: keys.length > 1 ? `${keys.length} SUCCÈS` : primary.label,
          icon: primary.icon,
          xp: xpSum,
        })
        window.setTimeout(() => setAchievementToast(null), 3200)
      }

      for (const key of keys) {
        const { error: insErr } = await supabase.from('player_achievements').insert({
          user_id: user.id,
          achievement_key: key,
        })
        if (insErr && insErr.code !== '23505') {
          setError(insErr.message)
          continue
        }
        setAchievementKeys((prev) => (prev.includes(key) ? prev : [...prev, key]))
      }
      if (xpSum > 0) await addXp(xpSum, 'FEATS', { silentFloat: true, skipBarFlash: true })
      await refreshAll()
    },
    [addXp, refreshAll, user],
  )

  const checkAndUnlockAchievements = useCallback(
    async (meta = {}) => {
      if (!user) return
      const [pRes, sRes, bRes, aRes] = await Promise.all([
        supabase.from('player_profiles').select('*').eq('user_id', user.id).maybeSingle(),
        supabase.from('sessions').select('*').eq('user_id', user.id).limit(900),
        supabase.from('boss_fights').select('*').eq('user_id', user.id).limit(120),
        supabase.from('player_achievements').select('achievement_key').eq('user_id', user.id),
      ])
      if (pRes.error || !pRes.data) return
      const unlocked = new Set((aRes.data ?? []).map((r) => r.achievement_key))
      const keys = filterAchievementKeysToUnlock({
        unlockedKeys: unlocked,
        profile: pRes.data,
        sessionsRows: sRes.data ?? [],
        bossRows: bRes.data ?? [],
        meta,
      })
      if (keys.length === 0) {
        await refreshAll()
        return
      }
      await unlockAchievementRows(keys)
    },
    [refreshAll, unlockAchievementRows, user],
  )

  const handleSessionSaved = useCallback(
    async (detail) => {
      if (!user || detail.userId !== user.id) return

      const prevArr = detail.previousCompletedExercises ?? []
      const nextArr = detail.completedExercises ?? []
      const prevSet = new Set(prevArr)

      let xpGain = 0

      for (const name of nextArr) {
        if (!prevSet.has(name)) xpGain += XP_REWARDS.EXERCISE_CHECKED
      }

      const totalForDay = detail.totalForDay ?? 0
      const wasFull = totalForDay > 0 && isDayFullyComplete(detail.dayKey, prevArr)
      const isFull = totalForDay > 0 && isDayFullyComplete(detail.dayKey, nextArr)

      const mergedRows = mergeSessionDetail(sessionsRows, detail)
      const fullEverBefore = countFullSessionsEver(sessionsRows)

      if (isFull && !wasFull) {
        xpGain += XP_REWARDS.SESSION_COMPLETE
        xpGain += XP_REWARDS.STREAK_BONUS

        if (fullEverBefore === 0) xpGain += XP_REWARDS.FIRST_SESSION

        const weekCount = countFullTrainingDays(mergedRows, detail.weekStart)
        if (weekCount >= 5) xpGain += XP_REWARDS.PERFECT_WEEK

        const ca = detail.completedAtISO ? new Date(detail.completedAtISO) : new Date()
        const today = `${ca.getFullYear()}-${String(ca.getMonth() + 1).padStart(2, '0')}-${String(ca.getDate()).padStart(2, '0')}`
        const lastDate = profile?.last_session_date
        let newStreak = profile?.current_streak ?? 0

        if (!lastDate) {
          newStreak = 1
        } else if (lastDate === today) {
          newStreak = profile?.current_streak ?? 1
        } else {
          const prev = new Date(lastDate).getTime()
          const cur = new Date(today).getTime()
          const diff = Math.round((cur - prev) / 86400000)
          if (diff === 1) newStreak = (profile?.current_streak ?? 0) + 1
          else if (diff === 0) newStreak = profile?.current_streak ?? 1
          else newStreak = 1
        }
        const longStreak = Math.max(newStreak, profile?.longest_streak ?? 0)

        setProfile((p) =>
          p ? { ...p, current_streak: newStreak, longest_streak: longStreak, last_session_date: today } : p,
        )
        await supabase
          .from('player_profiles')
          .update({
            current_streak: newStreak,
            longest_streak: longStreak,
            last_session_date: today,
          })
          .eq('user_id', user.id)
      }

      if (xpGain > 0) await addXp(xpGain, 'training', {})

      setSessionsRows(mergedRows)
      await checkAndUnlockAchievements({ completedAt: detail.completedAtISO })
    },
    [addXp, checkAndUnlockAchievements, profile, sessionsRows, user],
  )

  useEffect(() => {
    setRpgSessionSavedHandler(handleSessionSaved)
    return () => setRpgSessionSavedHandler(null)
  }, [handleSessionSaved])

  const getCurrentBoss = useCallback(() => {
    if (!profile) return null
    return pickBossForProgramWeek(programWeekFromProfile(profile))
  }, [profile])

  const getWeekSessionCount = useCallback(() => {
    const ws = mondayISO()
    return countFullTrainingDays(sessionsRows, ws)
  }, [sessionsRows])

  const recordBossFight = useCallback(
    async ({ bossKey, weekStart, sessionsCompleted, result }) => {
      if (!user) return { ok: false }
      const { error: e } = await supabase.from('boss_fights').insert({
        user_id: user.id,
        boss_key: bossKey,
        week_start: weekStart,
        sessions_completed: sessionsCompleted,
        result,
      })
      if (e) {
        setError(e.message)
        return { ok: false, error: e.message }
      }
      await checkAndUnlockAchievements({})
      await refreshAll()
      return { ok: true }
    },
    [checkAndUnlockAchievements, refreshAll, user],
  )

  const value = useMemo(
    () => ({
      profile,
      achievements: achievementKeys,
      achievementDetails: ACHIEVEMENTS,
      bossHistory,
      sessionsRows,
      loading,
      error,
      refreshAll,
      addXp,
      checkAndUnlockAchievements,
      getCurrentBoss,
      getWeekSessionCount,
      recordBossFight,
      xpFloat,
      xpBarFlash,
      levelUpInfo,
      achievementToast,
      setAchievementToast,
      getLevelFromXp,
      getXpProgressPercent,
    }),
    [
      achievementKeys,
      achievementToast,
      addXp,
      bossHistory,
      checkAndUnlockAchievements,
      error,
      getCurrentBoss,
      getWeekSessionCount,
      levelUpInfo,
      loading,
      profile,
      recordBossFight,
      refreshAll,
      sessionsRows,
      xpBarFlash,
      xpFloat,
    ],
  )

  return <RPGContext.Provider value={value}>{children}</RPGContext.Provider>
}

export function useRPG() {
  const ctx = useContext(RPGContext)
  if (!ctx) throw new Error('useRPG doit être utilisé dans <RPGProvider>')
  return ctx
}
