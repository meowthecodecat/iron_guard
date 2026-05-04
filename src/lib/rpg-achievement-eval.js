import { ACHIEVEMENTS } from './rpg-data.js'
import { WORKOUT_DAYS } from './workout-data.js'

export function isDayFullyComplete(dayKey, exerciseNames) {
  const day = WORKOUT_DAYS.find((d) => d.key === dayKey)
  if (!day) return false
  return exerciseNames.length >= day.exercises.length
}

/** Compte les jours (lun–ven) entièrement terminés pour une semaine donnée */
export function countFullTrainingDays(rows, weekStartDate) {
  let n = 0
  for (const day of WORKOUT_DAYS) {
    const row = rows.find((r) => r.day_key === day.key && r.week_start === weekStartDate)
    const ex = row?.completed_exercises
    if (Array.isArray(ex) && isDayFullyComplete(day.key, ex)) n++
  }
  return n
}

/** Total séances complètes (jour entièrement coché), toutes semaines confondues */
export function countFullSessionsEver(rows) {
  let n = 0
  const byWeekDay = new Map()
  for (const r of rows) {
    const key = `${r.week_start}:${r.day_key}`
    const prev = byWeekDay.get(key)
    if (
      !prev ||
      new Date(r.completed_at ?? 0).getTime() > new Date(prev.completed_at ?? 0).getTime()
    ) {
      byWeekDay.set(key, r)
    }
  }
  for (const [, r] of byWeekDay) {
    if (isDayFullyComplete(r.day_key, r.completed_exercises ?? [])) n++
  }
  return n
}

/** Total exercices cochés (somme des tailles de tableaux), dédupliqué par semaine+jour */
export function totalExerciseChecks(rows) {
  const byWeekDay = new Map()
  for (const r of rows) {
    const key = `${r.week_start}:${r.day_key}`
    const prev = byWeekDay.get(key)
    if (!prev || new Date(r.completed_at ?? 0) > new Date(prev.completed_at ?? 0)) {
      byWeekDay.set(key, r)
    }
  }
  let sum = 0
  for (const r of byWeekDay.values()) {
    sum += (r.completed_exercises ?? []).length
  }
  return sum
}

export function countFullSessionsForDayKey(rows, dayKey) {
  const byWeekDay = new Map()
  for (const r of rows) {
    if (r.day_key !== dayKey) continue
    const key = `${r.week_start}:${r.day_key}`
    const prev = byWeekDay.get(key)
    if (!prev || new Date(r.completed_at ?? 0) > new Date(prev.completed_at ?? 0)) {
      byWeekDay.set(key, r)
    }
  }
  let n = 0
  for (const r of byWeekDay.values()) {
    if (isDayFullyComplete(dayKey, r.completed_exercises ?? [])) n++
  }
  return n
}

export function filterAchievementKeysToUnlock({
  unlockedKeys,
  profile,
  sessionsRows,
  bossRows,
  meta,
}) {
  const sessionAt = meta?.completedAt ? new Date(meta.completedAt) : null
  const hour = sessionAt ? sessionAt.getHours() : null

  const fullEver = countFullSessionsEver(sessionsRows)
  const totalChecks = totalExerciseChecks(sessionsRows)
  const tuesdayFull = countFullSessionsForDayKey(sessionsRows, 'tuesday')
  const monWedFull =
    countFullSessionsForDayKey(sessionsRows, 'monday') +
    countFullSessionsForDayKey(sessionsRows, 'wednesday')
  const monThuFull =
    countFullSessionsForDayKey(sessionsRows, 'monday') +
    countFullSessionsForDayKey(sessionsRows, 'thursday')

  const streak = profile?.current_streak ?? 0
  const longest = profile?.longest_streak ?? 0

  const distinctWeeks = new Set(sessionsRows.map((r) => r.week_start))
  let hadPerfectWeek = false
  for (const ws of distinctWeeks) {
    if (countFullTrainingDays(sessionsRows, ws) >= 5) {
      hadPerfectWeek = true
      break
    }
  }

  const bossVictories = bossRows.filter((b) => b.result === 'victory')
  const bossLosses = bossRows.filter((b) => b.result === 'defeat')
  const distinctBossKeysWon = new Set(bossVictories.map((b) => b.boss_key))

  const keys = ACHIEVEMENTS.map((a) => a.key)
  const next = []

  for (const key of keys) {
    if (unlockedKeys.has(key)) continue
    let ok = false
    switch (key) {
      case 'FIRST_BLOOD':
        ok = fullEver >= 1
        break
      case 'FIRST_WEEK':
        ok = hadPerfectWeek
        break
      case 'EARLY_BIRD':
        ok = hour !== null && hour < 8
        break
      case 'STREAK_3':
        ok = streak >= 3 || longest >= 3
        break
      case 'STREAK_7':
        ok = streak >= 7 || longest >= 7
        break
      case 'STREAK_14':
        ok = streak >= 14 || longest >= 14
        break
      case 'STREAK_30':
        ok = streak >= 30 || longest >= 30
        break
      case 'SHADOW_MASTER':
        ok = tuesdayFull >= 4
        break
      case 'IRON_CORE':
        ok = monWedFull >= 10
        break
      case 'PUSH_KING':
        ok = monThuFull >= 20
        break
      case 'PERFECT_WEEK':
        ok = hadPerfectWeek
        break
      case 'CENTURY':
        ok = totalChecks >= 100
        break
      case 'GRIND':
        ok = fullEver >= 50
        break
      case 'BOSS_FIRST':
        ok = bossVictories.length >= 1
        break
      case 'BOSS_ALL':
        ok = distinctBossKeysWon.size >= 4
        break
      case 'COMEBACK':
        ok =
          bossVictories.length > 0 &&
          bossLosses.some((l) => {
            const lw = new Date(l.fought_at).getTime()
            return bossVictories.some((v) => new Date(v.fought_at).getTime() > lw)
          })
        break
      case 'NIGHT_OWL':
        ok = hour !== null && (hour >= 23 || hour <= 5)
        break
      case 'DEDICATION':
        ok = (profile?.total_xp ?? 0) >= 2000
        break
      default:
        ok = false
    }
    if (ok) next.push(key)
  }
  return next
}
