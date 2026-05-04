export default function PixelBadge({ color = 'var(--text-muted)', children }) {
  return (
    <span
      className="inline-flex items-center gap-2 border px-2 py-1 text-[11px] leading-none uppercase tracking-wide"
      style={{
        borderColor: 'var(--border)',
        background: 'var(--bg-surface)',
        color,
      }}
    >
      <span className="font-pixel">{children}</span>
    </span>
  )
}

