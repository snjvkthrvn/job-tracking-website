import { useRef, useState } from 'react'
import { STATUSES, STATUS_LABELS } from '../lib/storage'

export default function QuickAdd({ onAdd }) {
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [status, setStatus] = useState('applied')
  const roleRef = useRef(null)
  const companyRef = useRef(null)

  function submit() {
    const c = company.trim()
    const r = role.trim()
    if (!c) { companyRef.current?.focus(); return }
    if (!r) { roleRef.current?.focus(); return }
    onAdd({ company: c, role: r, status })
    setCompany('')
    setRole('')
    companyRef.current?.focus()
  }

  function onKey(e) {
    if (e.key === 'Enter') submit()
    if (e.key === 'Tab' && e.target === companyRef.current) {
      e.preventDefault()
      roleRef.current?.focus()
    }
  }

  return (
    <div className="relative z-10 border-b" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
      <div className="flex items-center h-14 px-12" style={{ gap: 0 }}>
        {/* Label */}
        <span className="font-mono text-[10px] tracking-[0.15em] uppercase pr-4 shrink-0"
          style={{ color: 'var(--muted)', borderRight: '1px solid var(--border)' }}>
          Quick Add
        </span>

        {/* Company */}
        <input
          ref={companyRef}
          value={company}
          onChange={e => setCompany(e.target.value)}
          onKeyDown={onKey}
          placeholder="Company name…"
          autoComplete="off"
          className="flex-1 h-full bg-transparent border-none outline-none text-sm font-semibold px-4"
          style={{ color: '#eeeef8', caretColor: 'var(--accent)' }}
        />

        <div className="w-px h-7 shrink-0" style={{ background: 'var(--border)' }} />

        {/* Role */}
        <input
          ref={roleRef}
          value={role}
          onChange={e => setRole(e.target.value)}
          onKeyDown={onKey}
          placeholder="Role…"
          autoComplete="off"
          className="h-full bg-transparent border-none outline-none text-sm font-semibold px-4"
          style={{ color: '#eeeef8', caretColor: 'var(--accent)', maxWidth: 240 }}
        />

        <div className="w-px h-7 shrink-0" style={{ background: 'var(--border)' }} />

        {/* Status buttons */}
        <div className="flex gap-1.5 px-4 shrink-0">
          {STATUSES.map(s => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className="font-mono text-[9px] tracking-[0.12em] uppercase px-2.5 py-1 rounded border transition-all"
              style={status === s
                ? { background: `var(--${s}-bg)`, color: `var(--${s})`, borderColor: `var(--${s})` }
                : { background: 'transparent', color: 'var(--muted)', borderColor: 'transparent' }
              }
            >
              {STATUS_LABELS[s]}
            </button>
          ))}
        </div>

        <div className="w-px h-7 shrink-0" style={{ background: 'var(--border)' }} />

        {/* Hint */}
        <span className="font-mono text-[10px] pl-3 shrink-0" style={{ color: 'var(--muted)' }}>
          <kbd className="px-1.5 py-0.5 rounded text-[10px]"
            style={{ background: 'var(--subtle)', border: '1px solid var(--border)', color: 'var(--muted)' }}>
            Enter
          </kbd> to save
        </span>
      </div>
    </div>
  )
}
