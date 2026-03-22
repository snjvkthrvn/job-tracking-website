import { useRef, useState } from 'react'
import { STATUSES } from '../lib/storage'

const LABELS = { applied: 'Applied', interviewing: 'Interview', offer: 'Offer', rejected: 'Rejected' }

export default function QuickAdd({ onAdd }) {
  const [company, setCompany] = useState('')
  const [role, setRole]       = useState('')
  const [status, setStatus]   = useState('applied')
  const companyRef = useRef(null)
  const roleRef    = useRef(null)

  function submit() {
    const c = company.trim(), r = role.trim()
    if (!c) { companyRef.current?.focus(); return }
    if (!r) { roleRef.current?.focus(); return }
    onAdd({ company: c, role: r, status })
    setCompany(''); setRole('')
    companyRef.current?.focus()
  }

  function onKey(e) {
    if (e.key === 'Enter') submit()
    if (e.key === 'Tab' && e.target === companyRef.current) {
      e.preventDefault(); roleRef.current?.focus()
    }
  }

  return (
    <div className="quick-add-bar">
      <input
        ref={companyRef}
        value={company}
        onChange={e => setCompany(e.target.value)}
        onKeyDown={onKey}
        placeholder="Company name…"
        autoComplete="off"
      />
      <div className="quick-sep" />
      <input
        ref={roleRef}
        value={role}
        onChange={e => setRole(e.target.value)}
        onKeyDown={onKey}
        placeholder="Role…"
        autoComplete="off"
        style={{ maxWidth: 200 }}
      />
      <div className="quick-sep" />
      <div className="status-pills">
        {STATUSES.map(s => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={`status-pill ${s} ${status === s ? 'active' : ''}`}
          >
            {LABELS[s]}
          </button>
        ))}
      </div>
      <button className="quick-add-btn" onClick={submit}>Add</button>
    </div>
  )
}
