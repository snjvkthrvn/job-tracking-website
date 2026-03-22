import { useEffect, useRef, useState } from 'react'
import { STATUSES, STATUS_LABELS, today } from '../lib/storage'

const EMPTY = { company: '', role: '', date: today(), link: '', notes: '', status: 'applied' }

export default function Modal({ app, onSave, onClose }) {
  const [form, setForm] = useState(app || EMPTY)
  const companyRef = useRef(null)

  useEffect(() => {
    setForm(app || { ...EMPTY, date: today() })
    setTimeout(() => companyRef.current?.focus(), 250)
  }, [app])

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  function set(field, val) { setForm(f => ({ ...f, [field]: val })) }

  function submit(e) {
    e.preventDefault()
    if (!form.company.trim() || !form.role.trim()) return
    onSave({ ...form, company: form.company.trim(), role: form.role.trim() })
  }

  const isEdit = !!app

  const inputStyle = {
    width: '100%', background: 'var(--card)', border: '1px solid var(--border)',
    color: '#eeeef8', fontFamily: "'Syne', sans-serif", fontSize: 14,
    padding: '10px 14px', borderRadius: 8, outline: 'none', transition: 'border-color 0.15s',
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-6 z-50"
      style={{ background: 'rgba(7,7,14,0.88)', backdropFilter: 'blur(10px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-y-auto"
        style={{ background: 'var(--surface)', border: '1px solid var(--border-h)', maxHeight: '90vh', padding: 36 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-7">
          <h2 className="font-display text-[36px] leading-none tracking-wide">
            {isEdit ? 'EDIT APPLICATION' : 'ADD APPLICATION'}
          </h2>
          <button onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-all shrink-0"
            style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--muted)' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#eeeef8'; e.currentTarget.style.borderColor = 'var(--border-h)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <form onSubmit={submit}>
          {/* Company + Role */}
          <div className="grid grid-cols-2 gap-3.5 mb-4">
            <div>
              <Label>Company</Label>
              <input ref={companyRef} style={inputStyle} value={form.company}
                onChange={e => set('company', e.target.value)}
                placeholder="Acme Corp" required
                onFocus={e => { e.target.style.borderColor = 'var(--accent)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
              />
            </div>
            <div>
              <Label>Role</Label>
              <input style={inputStyle} value={form.role}
                onChange={e => set('role', e.target.value)}
                placeholder="Senior Engineer" required
                onFocus={e => { e.target.style.borderColor = 'var(--accent)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
              />
            </div>
          </div>

          {/* Date + Link */}
          <div className="grid grid-cols-2 gap-3.5 mb-4">
            <div>
              <Label>Date Applied</Label>
              <input type="date" style={inputStyle} value={form.date}
                onChange={e => set('date', e.target.value)} required
                onFocus={e => { e.target.style.borderColor = 'var(--accent)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
              />
            </div>
            <div>
              <Label>Job Link (optional)</Label>
              <input type="url" style={inputStyle} value={form.link}
                onChange={e => set('link', e.target.value)} placeholder="https://…"
                onFocus={e => { e.target.style.borderColor = 'var(--accent)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
              />
            </div>
          </div>

          {/* Status */}
          <div className="mb-4">
            <Label>Status</Label>
            <div className="grid grid-cols-4 gap-2">
              {STATUSES.map(s => (
                <button
                  key={s} type="button" onClick={() => set('status', s)}
                  className="flex flex-col items-center gap-1.5 py-2.5 rounded-lg border transition-all"
                  style={form.status === s
                    ? { background: `var(--${s}-bg)`, color: `var(--${s})`, borderColor: `var(--${s})` }
                    : { background: 'var(--card)', color: 'var(--muted)', borderColor: 'var(--border)' }
                  }
                >
                  <span className="w-2.5 h-2.5 rounded-full block" style={{ background: `var(--${s})` }} />
                  <span className="font-mono text-[9px] tracking-[0.12em] uppercase">{STATUS_LABELS[s]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="mb-7">
            <Label>Notes (optional)</Label>
            <textarea
              style={{ ...inputStyle, fontFamily: "'JetBrains Mono', monospace", fontSize: 13, resize: 'vertical', minHeight: 76, lineHeight: 1.6 }}
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
              placeholder="Recruiter name, stage, salary, next steps…"
              onFocus={e => { e.target.style.borderColor = 'var(--accent)' }}
              onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-2.5">
            <button type="button" onClick={onClose}
              className="px-5 py-3.5 rounded-lg font-bold text-[13px] tracking-[0.08em] uppercase transition-all"
              style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--muted)' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#eeeef8'; e.currentTarget.style.borderColor = 'var(--border-h)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)' }}
            >
              Cancel
            </button>
            <button type="submit"
              className="flex-1 py-3.5 rounded-lg font-bold text-[13px] tracking-[0.08em] uppercase transition-all"
              style={{ background: 'var(--accent)', color: '#000', border: 'none' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--accent)' }}
            >
              {isEdit ? 'Update' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function Label({ children }) {
  return (
    <label className="block font-mono text-[10px] tracking-[0.15em] uppercase mb-1.5"
      style={{ color: 'var(--muted)' }}>
      {children}
    </label>
  )
}
