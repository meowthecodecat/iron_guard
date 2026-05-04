/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { supabase } from '../lib/supabase.js'
import { emitRpgSessionSaved } from '../lib/rpg-bridge.js'
import { WORKOUT_DAYS } from '../lib/workout-data.js'
import { useAuth } from './AuthContext.jsx'

const WorkoutContext = createContext(null)

const DAY_ORDER = WORKOUT_DAYS.map((d) => d.key)
const DOW_TO_KEY = {
  1: 'monday',
  2: 'tuesday',
  3: 'wednesday',
  4: 'thursday',
  5: 'friday',
}

function getWeekStartISODate(d = new Date()) {
  const date = new Date(d)
  const jsDay = date.getDay() // 0 (Sun) - 6 (Sat)
  const diffToMonday = (jsDay + 6) % 7
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() - diffToMonday)
  return date.toISOString().slice(0, 10) // YYYY-MM-DD
}

function getDefaultDayKey(d = new Date()) {
  const key = DOW_TO_KEY[d.getDay()]
  return DAY_ORDER.includes(key) ? key : 'monday'
}

export function WorkoutProvider({ children }) {
  const { user } = useAuth()
  const [weekStart] = useState(() => getWeekStartISODate())
  const [selectedDayKey, setSelectedDayKey] = useState(() => getDefaultDayKey())
  const [completedByDay, setCompletedByDay] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [savingByDay, setSavingByDay] = useState({})
  const debouncersRef = useRef({})

  useEffect(() => {
    Object.values(debouncersRef.current).forEach((t) => clearTimeout(t))
    debouncersRef.current = {}

    if (!user) {
      return
    }

    let isMounted = true
    async function loadWeek() {
      setLoading(true)
      setError(null)

      const { data, error: qErr } = await supabase
        .from('sessions')
        .select('day_key, completed_exercises')
        .eq('user_id', user.id)
        .eq('week_start', weekStart)

      if (!isMounted) return

      if (qErr) {
        setError(qErr.message)
        setLoading(false)
        return
      }

      const next = {}
      for (const row of data ?? []) {
        next[row.day_key] = Array.isArray(row.completed_exercises)
          ? row.completed_exercises
          : []
      }
      setCompletedByDay(next)
      setLoading(false)
    }

    loadWeek()

    return () => {
      isMounted = false
    }
  }, [user, weekStart])

  const isExerciseChecked = useCallback((dayKey, exerciseName) => {
    if (!user) return false
    const arr = completedByDay[dayKey] ?? []
    return arr.includes(exerciseName)
  }, [completedByDay, user])

  const persistDay = useCallback(async (dayKey, completedExercises) => {
    if (!user) return
    setSavingByDay((s) => ({ ...s, [dayKey]: true }))
    setError(null)

    const dayMeta = WORKOUT_DAYS.find((d) => d.key === dayKey)
    const totalForDay = dayMeta?.exercises?.length ?? 0

    const { data: existingRows, error: findErr } = await supabase
      .from('sessions')
      .select('id, completed_exercises')
      .eq('user_id', user.id)
      .eq('week_start', weekStart)
      .eq('day_key', dayKey)
      .order('completed_at', { ascending: false })
      .limit(1)

    if (findErr) {
      setError(findErr.message)
      setSavingByDay((s) => ({ ...s, [dayKey]: false }))
      return
    }

    const previousCompletedExercises = Array.isArray(existingRows?.[0]?.completed_exercises)
      ? existingRows[0].completed_exercises
      : []

    const id = existingRows?.[0]?.id
    const completedAtISO = new Date().toISOString()

    if (id) {
      const { error: upErr } = await supabase
        .from('sessions')
        .update({
          completed_exercises: completedExercises,
          completed_at: completedAtISO,
        })
        .eq('id', id)
      if (upErr) setError(upErr.message)
    } else {
      const { error: insErr } = await supabase.from('sessions').insert({
        user_id: user.id,
        day_key: dayKey,
        completed_exercises: completedExercises,
        week_start: weekStart,
        completed_at: completedAtISO,
      })
      if (insErr) setError(insErr.message)
    }

    if (!findErr) {
      emitRpgSessionSaved({
        userId: user.id,
        weekStart,
        dayKey,
        completedExercises,
        previousCompletedExercises,
        totalForDay,
        completedAtISO,
      })
    }

    setSavingByDay((s) => ({ ...s, [dayKey]: false }))
  }, [user, weekStart])

  const schedulePersist = useCallback((dayKey, completedExercises) => {
    if (!user) return
    clearTimeout(debouncersRef.current[dayKey])
    debouncersRef.current[dayKey] = setTimeout(() => {
      persistDay(dayKey, completedExercises)
    }, 500)
  }, [persistDay, user])

  const toggleExercise = useCallback((dayKey, exerciseName) => {
    if (!user) return
    setCompletedByDay((prev) => {
      const current = prev[dayKey] ?? []
      const exists = current.includes(exerciseName)
      const next = exists
        ? current.filter((n) => n !== exerciseName)
        : [...current, exerciseName]
      schedulePersist(dayKey, next)
      return { ...prev, [dayKey]: next }
    })
  }, [schedulePersist, user])

  const value = useMemo(() => {
    const safeCompletedByDay = user ? completedByDay : {}
    const safeSavingByDay = user ? savingByDay : {}
    return {
      weekStart,
      selectedDayKey,
      setSelectedDayKey,
      completedByDay: safeCompletedByDay,
      loading: user ? loading : false,
      error: user ? error : null,
      savingByDay: safeSavingByDay,
      isExerciseChecked,
      toggleExercise,
    }
  }, [
    completedByDay,
    error,
    isExerciseChecked,
    loading,
    savingByDay,
    selectedDayKey,
    toggleExercise,
    user,
    weekStart,
  ])

  return (
    <WorkoutContext.Provider value={value}>{children}</WorkoutContext.Provider>
  )
}

export function useWorkout() {
  const ctx = useContext(WorkoutContext)
  if (!ctx) throw new Error('useWorkout doit être utilisé dans <WorkoutProvider>')
  return ctx
}

