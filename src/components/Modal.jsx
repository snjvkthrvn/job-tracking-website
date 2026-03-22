import { useEffect, useRef, useState } from 'react'
import { STATUSES, today } from '../lib/storage'

const LABELS = { applied: 'Applied', interviewing: 'Interview', offer: 'Offer', rejected: 'Rejected' }
const EMPTY  = { company: '', role: '', date: today(), link: '', notes: '', status: 'applied' }

export default function Modal({ app, onSave, onClose }) {
  const [form, setForm] = useState(app || EMPTY)
  const companyRef = useRef(null)

  useEffect(() => {
    setForm(app || { ...EMPTY, date: today() })
    setTimeout(() => companyRef.current?.focus(), 200)
  }, [app])

  useEffect(() => {
    const fn = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [onClose])

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  function submit(e) {
    e.preventDefault()
    if (!form.company.trim() || !form.role.trim()) return
    onSave({ ...form, company: form.company.trim(), role: form.role.trim() })
  }

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal">
        <div className="modal-title">{app ? 'Edit Application' : 'New Application'}</div>

        <form onSubmit={submit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Company</label>
              <input ref={companyRef} className="form-input" value={form.company}
                onChange={e => set('company', e.target.value)} placeholder="Acme Corp" required />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Role</label>
              <input className="form-input" value={form.role}
                onChange={e => set('role', e.target.value)} placeholder="Software Engineer" required />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Date Applied</label>
              <input type="date" className="form-input" value={form.date}
                onChange={e => set('date', e.target.value)} required />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Job Link (optional)</label>
              <input type="url" className="form-input" value={form.link}
                onChange={e => set('link', e.target.value)} placeholder="https://…" />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <div className="status-selector">
              {STATUSES.map(s => (
                <button
                  key={s} type="button"
                  onClick={() => set('status', s)}
                  className={`status-opt ${s} ${form.status === s ? 'active' : ''}`}
                >
                  <span className="dot" style={{ background: form.status === s ? 'white' : `var(--${s === 'applied' ? 'blue' : s === 'interviewing' ? 'orange' : s === 'offer' ? 'green' : 'red'})` }} />
                  {LABELS[s]}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Notes (optional)</label>
            <textarea className="form-textarea" value={form.notes}
              onChange={e => set('notes', e.target.value)}
              placeholder="Recruiter name, interview stage, salary, next steps…" />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-modal-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-modal-save">{app ? 'Save Changes' : 'Add Application'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
