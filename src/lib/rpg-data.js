export const LEVELS = [
  { level: 1, title: 'ROOKIE', minXp: 0, maxXp: 500, color: '#7a7a9a' },
  { level: 2, title: 'CONTENDER', minXp: 500, maxXp: 1500, color: '#4dff91' },
  { level: 3, title: 'FIGHTER', minXp: 1500, maxXp: 3500, color: '#4d9fff' },
  { level: 4, title: 'CHAMPION', minXp: 3500, maxXp: 7000, color: '#ffd93d' },
  { level: 5, title: 'LEGEND', minXp: 7000, maxXp: null, color: '#ff4d1c' },
]

export const XP_REWARDS = {
  EXERCISE_CHECKED: 10,
  SESSION_COMPLETE: 100,
  STREAK_BONUS: 20,
  PERFECT_WEEK: 200,
  FIRST_SESSION: 50,
}

export function getLevelFromXp(xp) {
  return [...LEVELS].reverse().find((l) => xp >= l.minXp) || LEVELS[0]
}

export function getXpProgressPercent(xp) {
  const level = getLevelFromXp(xp)
  if (!level.maxXp) return 100
  const range = level.maxXp - level.minXp
  const progress = xp - level.minXp
  return Math.round((progress / range) * 100)
}

export const ACHIEVEMENTS = [
  {
    key: 'FIRST_BLOOD',
    label: 'First Blood',
    desc: 'Complete your first session',
    xp: 50,
    icon: '🥊',
  },
  {
    key: 'FIRST_WEEK',
    label: 'Week One',
    desc: 'Complete a full week',
    xp: 150,
    icon: '📅',
  },
  {
    key: 'EARLY_BIRD',
    label: 'Early Bird',
    desc: 'Log a session before 8am',
    xp: 75,
    icon: '🌅',
  },
  {
    key: 'STREAK_3',
    label: 'On Fire',
    desc: '3 days streak',
    xp: 50,
    icon: '🔥',
  },
  {
    key: 'STREAK_7',
    label: 'Iron Will',
    desc: '7 days streak',
    xp: 150,
    icon: '⚡',
  },
  {
    key: 'STREAK_14',
    label: 'Unstoppable',
    desc: '14 days streak',
    xp: 300,
    icon: '💀',
  },
  {
    key: 'STREAK_30',
    label: 'Legend Mode',
    desc: '30 days streak',
    xp: 500,
    icon: '👑',
  },
  {
    key: 'SHADOW_MASTER',
    label: 'Shadow Master',
    desc: 'Complete all 4 cardio sessions',
    xp: 100,
    icon: '👤',
  },
  {
    key: 'IRON_CORE',
    label: 'Iron Core',
    desc: 'Complete 10 core sessions',
    xp: 100,
    icon: '🎯',
  },
  {
    key: 'PUSH_KING',
    label: 'Push King',
    desc: 'Complete 20 push sessions',
    xp: 150,
    icon: '💪',
  },
  {
    key: 'PERFECT_WEEK',
    label: 'Perfect Week',
    desc: '5/5 sessions in one week',
    xp: 200,
    icon: '⭐',
  },
  {
    key: 'CENTURY',
    label: 'Centurion',
    desc: 'Complete 100 exercises total',
    xp: 200,
    icon: '💯',
  },
  {
    key: 'GRIND',
    label: 'The Grind',
    desc: 'Complete 50 total sessions',
    xp: 300,
    icon: '🏆',
  },
  {
    key: 'BOSS_FIRST',
    label: 'First KO',
    desc: 'Defeat your first boss',
    xp: 100,
    icon: '🥇',
  },
  {
    key: 'BOSS_ALL',
    label: 'Undefeated',
    desc: 'Defeat all 4 bosses',
    xp: 500,
    icon: '🏅',
  },
  {
    key: 'COMEBACK',
    label: 'Comeback Kid',
    desc: 'Win a boss fight after losing one',
    xp: 150,
    icon: '↩️',
  },
  {
    key: 'NIGHT_OWL',
    label: '???',
    desc: '???',
    xp: 75,
    icon: '🦉',
    secret: true,
  },
  {
    key: 'DEDICATION',
    label: '???',
    desc: '???',
    xp: 250,
    icon: '🔒',
    secret: true,
  },
]

export const BOSSES = [
  {
    key: 'rookie_rick',
    name: 'ROOKIE RICK',
    week: 1,
    difficulty: 1,
    sessionsRequired: 3,
    desc: 'Un visage neuf au club. Jab lent, pieds légers.',
    defeatQuote: "Pas mal, gamin. Pas mal du tout.",
    victoryQuote: "Tu n'es pas encore pris pour le ring.",
    color: '#7a7a9a',
  },
  {
    key: 'iron_pete',
    name: 'IRON PETE',
    week: 2,
    difficulty: 2,
    sessionsRequired: 4,
    desc: 'Deux ans en salle. Il frappe comme un camion.',
    defeatQuote: 'Tu l’as mérité. Reviens plus fort.',
    victoryQuote: 'Tu es encore trop lent. Va au sac.',
    color: '#4d9fff',
  },
  {
    key: 'the_wall',
    name: 'THE WALL',
    week: 4,
    difficulty: 3,
    sessionsRequired: 4,
    desc: 'Personne ne l’a mis KO. Défense pure.',
    defeatQuote: 'Tu as trouvé une fissure dans le mur.',
    victoryQuote: 'Les murs ne tombent pas. Ils tiennent.',
    color: '#ffd93d',
  },
  {
    key: 'shadow_king',
    name: 'SHADOW KING',
    week: 8,
    difficulty: 4,
    sessionsRequired: 5,
    desc: 'Boss final. Rapide comme un fantôme, frappe comme la foudre.',
    defeatQuote: 'Tu es digne. La couronne est tienne.',
    victoryQuote: 'Les ombres gagnent toujours à la fin.',
    color: '#ff4d1c',
  },
]
