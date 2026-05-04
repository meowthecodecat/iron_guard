/**
 * Boxeur pixel SVG — coordonnées multiples de 4, contours #0a0a0f
 * levelVisual: 1–5 (aligné sur les paliers RPG)
 */
export default function PlayerCharacter({
  levelVisual = 1,
  pose = 'idle',
  size = { w: 80, h: 120 },
  className = '',
}) {
  const outline = '#0a0a0f'
  const skin = '#c8b8a8'
  const shorts = '#2a2a3a'
  const boots = '#12121a'
  const glove = levelVisual >= 2 ? '#ff4d1c' : shorts
  const accent = levelVisual >= 4 ? '#ffd93d' : shorts
  const gear = '#4d9fff'

  const animClass =
    pose === 'idle' ? 'player-bob' : pose === 'victory' ? 'player-victory' : 'player-defeat'

  const aura =
    levelVisual >= 5 ? (
      <g className="player-aura">
        <ellipse cx="40" cy="112" rx="36" ry="8" fill="#ff4d1c" opacity="0.35" />
      </g>
    ) : null

  const belt =
    levelVisual >= 4 ? (
      <rect x="28" y="72" width="24" height="8" fill={accent} stroke={outline} strokeWidth="1" />
    ) : null

  const headgear =
    levelVisual >= 3 ? (
      <>
        <rect x="24" y="8" width="32" height="12" fill={gear} stroke={outline} strokeWidth="1" />
        <rect x="28" y="16" width="24" height="8" fill={gear} stroke={outline} strokeWidth="1" />
      </>
    ) : null

  const glovesL =
    pose === 'victory' ? null : levelVisual >= 2 ? (
      <>
        <rect x="8" y="52" width="16" height="16" fill={glove} stroke={outline} strokeWidth="1" />
        <rect x="56" y="52" width="16" height="16" fill={glove} stroke={outline} strokeWidth="1" />
      </>
    ) : (
      <>
        <rect x="12" y="56" width="12" height="12" fill={skin} stroke={outline} strokeWidth="1" />
        <rect x="56" y="56" width="12" height="12" fill={skin} stroke={outline} strokeWidth="1" />
      </>
    )

  const fistVictory =
    pose === 'victory' ? (
      <>
        <rect x="4" y="36" width="16" height="24" fill={glove} stroke={outline} strokeWidth="1" />
        <rect x="60" y="36" width="16" height="24" fill={glove} stroke={outline} strokeWidth="1" />
      </>
    ) : null

  return (
    <svg
      width={size.w}
      height={size.h}
      viewBox="0 0 80 120"
      className={`${className} ${animClass} ${levelVisual >= 5 ? 'player-legend-wrap' : ''}`}
      shapeRendering="crispEdges"
    >
      {aura}
      {/* ombre */}
      <rect x="16" y="104" width="48" height="12" fill="#000" opacity="0.25" />
      {/* jambes */}
      <rect x="28" y="88" width="12" height="24" fill={shorts} stroke={outline} strokeWidth="1" />
      <rect x="40" y="88" width="12" height="24" fill={shorts} stroke={outline} strokeWidth="1" />
      <rect x="26" y="108" width="16" height="8" fill={boots} stroke={outline} strokeWidth="1" />
      <rect x="42" y="108" width="16" height="8" fill={boots} stroke={outline} strokeWidth="1" />
      {/* buste */}
      <rect x="28" y="44" width="24" height="36" fill={skin} stroke={outline} strokeWidth="1" />
      {belt}
      {/* bras */}
      <rect x="16" y="48" width="12" height="28" fill={skin} stroke={outline} strokeWidth="1" />
      <rect x="52" y="48" width="12" height="28" fill={skin} stroke={outline} strokeWidth="1" />
      {glovesL}
      {fistVictory}
      {/* tête */}
      <rect x="28" y="16" width="24" height="24" fill={skin} stroke={outline} strokeWidth="1" />
      {headgear}
      {/* yeux */}
      <rect x="32" y="24" width="4" height="4" fill="#0a0a0f" />
      <rect x="44" y="24" width="4" height="4" fill="#0a0a0f" />
    </svg>
  )
}
