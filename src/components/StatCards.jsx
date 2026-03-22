import { STATUSES, STATUS_LABELS } from '../lib/storage'

export default function StatCards({ apps, activeFilter, onToggle }) {
  const counts = Object.fromEntries(STATUSES.map(s => [s, apps.filter(a => a.status === s).length]))
  const total = apps.length || 1

  return (
    <section className="relative z-10 grid grid-cols-4 gap-3 px-12 py-6"
      style={{ borderBottom: '1px solid var(--border)' }}>
      {STATUSES.map(s => {
        const isActive = activeFilter === s
        return (
          <div
            key={s}
            onClick={() => onToggle(s)}
            className="rounded-xl p-5 cursor-pointer transition-all duration-200 relative overflow-hidden"
            style={{
              background: 'var(--surface)',
              border: `1px solid ${isActive ? `var(--${s})` : 'var(--border)'}`,
              transform: 'translateY(0)',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}
          >
            {/* Top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: `var(--${s})` }} />

            <div className="font-mono text-[10px] tracking-[0.15em] uppercase mb-1.5"
              style={{ color: 'var(--muted)' }}>
              {STATUS_LABELS[s]}
            </div>

            <div className="font-display text-5xl leading-none tracking-wide"
              style={{ color: `var(--${s})` }}>
              {counts[s]}
            </div>

            {/* Progress bar */}
            <div className="h-0.5 rounded mt-3 overflow-hidden" style={{ background: 'var(--subtle)' }}>
              <div
                className="h-full rounded transition-all duration-700"
                style={{
                  background: `var(--${s})`,
                  width: `${(counts[s] / total) * 100}%`,
                }}
              />
            </div>
          </div>
        )
      })}
    </section>
  )
}
