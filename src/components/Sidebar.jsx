import { STATUSES } from '../lib/storage'

const STATUS_META = {
  applied:      { label: 'Applied',      emoji: '📤', color: 'var(--blue)' },
  interviewing: { label: 'Interviewing', emoji: '💬', color: 'var(--orange)' },
  offer:        { label: 'Offer',        emoji: '🎉', color: 'var(--green)' },
  rejected:     { label: 'Rejected',     emoji: '✕',  color: 'var(--red)' },
}

export default function Sidebar({ apps, activeFilter, onToggle, totalCount }) {
  const counts = Object.fromEntries(STATUSES.map(s => [s, apps.filter(a => a.status === s).length]))

  return (
    <aside className="sidebar">
      <div className="sidebar-title">ApplyLog</div>

      <div className="sidebar-section-label">Overview</div>

      <div
        className={`sidebar-item ${!activeFilter ? 'active' : ''}`}
        onClick={() => onToggle(null)}
      >
        <div className="sidebar-icon" style={{ background: 'rgba(120,120,128,0.15)' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
            <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
          </svg>
        </div>
        All Applications
        <span className="sidebar-count">{totalCount}</span>
      </div>

      <div className="sidebar-divider" />
      <div className="sidebar-section-label">By Status</div>

      {STATUSES.map(s => {
        const meta = STATUS_META[s]
        return (
          <div
            key={s}
            className={`sidebar-item ${activeFilter === s ? 'active' : ''}`}
            onClick={() => onToggle(s)}
          >
            <div className="sidebar-icon" style={{ background: `${meta.color}20`, fontSize: 13 }}>
              {s === 'rejected'
                ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={meta.color} strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                : meta.emoji}
            </div>
            {meta.label}
            <span className="sidebar-count">{counts[s]}</span>
          </div>
        )
      })}

      <div style={{ flex: 1 }} />

      <div className="sidebar-divider" />
      <div style={{ padding: '0 16px' }}>
        <div style={{ fontSize: 11, color: 'var(--label-3)', lineHeight: 1.6 }}>
          <div>Press <strong>A</strong> to add</div>
          <div>Press <strong>/</strong> to search</div>
        </div>
      </div>
    </aside>
  )
}
