import { formatDate, STATUSES, STATUS_LABELS } from '../lib/storage'

export default function JobCard({ app, index, onEdit, onDelete, onStatusChange }) {
  return (
    <div
      className="job-card card-animate"
      style={{ animationDelay: `${index * 35}ms` }}
    >
      {/* Left accent bar */}
      <div
        className="accent-line absolute left-0 top-0 bottom-0 rounded-l-xl transition-all duration-200"
        style={{ width: 3, background: `var(--${app.status})` }}
      />

      {/* Top row: company + status dropdown */}
      <div className="flex items-start justify-between mb-0.5">
        <div className="font-display text-[28px] leading-tight tracking-wide flex-1 pr-3 break-words">
          {app.company}
        </div>
        <select
          value={app.status}
          onChange={e => onStatusChange(app.id, e.target.value)}
          className="font-mono text-[9px] tracking-[0.12em] uppercase px-2 py-1 rounded border-none outline-none cursor-pointer mt-1 shrink-0 transition-all"
          style={{
            background: `var(--${app.status}-bg)`,
            color: `var(--${app.status})`,
            appearance: 'none',
          }}
        >
          {STATUSES.map(s => (
            <option key={s} value={s}>{STATUS_LABELS[s]}</option>
          ))}
        </select>
      </div>

      <div className="text-sm font-semibold mb-4 tracking-wide" style={{ color: 'var(--muted)' }}>
        {app.role}
      </div>

      <div className="h-px mb-3.5" style={{ background: 'var(--border)' }} />

      {/* Date */}
      <div className="flex items-center gap-1 mb-3">
        <svg className="w-2.5 h-2.5 opacity-50" style={{ color: 'var(--muted)' }}
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <rect x="3" y="4" width="18" height="18" rx="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <span className="font-mono text-[10px] tracking-wide" style={{ color: 'var(--muted)' }}>
          {formatDate(app.date)}
        </span>
      </div>

      {/* Notes */}
      {app.notes && (
        <p className="font-mono text-xs leading-relaxed mb-3 line-clamp-2" style={{ color: 'var(--muted)' }}>
          {app.notes}
        </p>
      )}

      {/* Link */}
      {app.link && (
        <a
          href={app.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.1em] uppercase mb-3 transition-opacity"
          style={{ color: 'var(--applied)', opacity: 0.8, textDecoration: 'none' }}
          onMouseEnter={e => { e.currentTarget.style.opacity = 1 }}
          onMouseLeave={e => { e.currentTarget.style.opacity = 0.8 }}
        >
          <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
            <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          View Posting
        </a>
      )}

      {/* Actions */}
      <div className="card-actions flex gap-2">
        <button
          onClick={() => onEdit(app)}
          className="flex-1 border rounded-md text-[11px] font-bold tracking-[0.08em] uppercase py-1.5 transition-all"
          style={{ background: 'transparent', borderColor: 'var(--border)', color: 'var(--muted)' }}
          onMouseEnter={e => { e.target.style.color = '#eeeef8'; e.target.style.borderColor = 'var(--border-h)'; e.target.style.background = 'var(--surface)' }}
          onMouseLeave={e => { e.target.style.color = 'var(--muted)'; e.target.style.borderColor = 'var(--border)'; e.target.style.background = 'transparent' }}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(app)}
          className="flex-1 border rounded-md text-[11px] font-bold tracking-[0.08em] uppercase py-1.5 transition-all"
          style={{ background: 'transparent', borderColor: 'var(--border)', color: 'var(--muted)' }}
          onMouseEnter={e => { e.target.style.color = 'var(--rejected)'; e.target.style.borderColor = 'var(--rejected)'; e.target.style.background = 'var(--rejected-bg)' }}
          onMouseLeave={e => { e.target.style.color = 'var(--muted)'; e.target.style.borderColor = 'var(--border)'; e.target.style.background = 'transparent' }}
        >
          Delete
        </button>
      </div>
    </div>
  )
}
