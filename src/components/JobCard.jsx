import { formatDate, STATUSES } from '../lib/storage'

const LABELS = { applied: 'Applied', interviewing: 'Interviewing', offer: 'Offer', rejected: 'Rejected' }

export default function JobCard({ app, index, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="job-card" style={{ animationDelay: `${index * 30}ms` }}>
      <div className="card-header">
        <div className="card-company">{app.company}</div>
        <select
          value={app.status}
          onChange={e => onStatusChange(app.id, e.target.value)}
          className={`status-badge ${app.status}`}
          title="Change status"
        >
          {STATUSES.map(s => <option key={s} value={s}>{LABELS[s]}</option>)}
        </select>
      </div>

      <div className="card-role">{app.role}</div>

      <div className="card-divider" />

      <div className="card-meta">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <rect x="3" y="4" width="18" height="18" rx="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        {formatDate(app.date)}
      </div>

      {app.notes && <div className="card-notes">{app.notes}</div>}

      {app.link && (
        <a className="card-link" href={app.link} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
            <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          View Posting
        </a>
      )}

      <div className="card-actions">
        <button className="card-btn" onClick={() => onEdit(app)}>Edit</button>
        <button className="card-btn delete" onClick={() => onDelete(app)}>Delete</button>
      </div>
    </div>
  )
}
