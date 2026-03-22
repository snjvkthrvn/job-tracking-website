import { useState, useEffect } from 'react'
import { loadApps, saveApps, genId, today, exportCSV } from './lib/storage'
import { useToast } from './hooks/useToast'
import QuickAdd from './components/QuickAdd'
import StatCards from './components/StatCards'
import Toolbar from './components/Toolbar'
import JobCard from './components/JobCard'
import Modal from './components/Modal'
import './index.css'

export default function App() {
  const [apps, setApps] = useState(loadApps)
  const [activeFilter, setActiveFilter] = useState(null)
  const [searchQ, setSearchQ] = useState('')
  const [sortMode, setSortMode] = useState('newest')
  const [modal, setModal] = useState(null) // null | 'new' | app-object
  const toast = useToast()

  useEffect(() => { saveApps(apps) }, [apps])

  useEffect(() => {
    function onKey(e) {
      const inInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)
      if (modal && e.key === 'Escape') { setModal(null); return }
      if (!inInput && !modal) {
        if (e.key === 'a') setModal('new')
        if (e.key === '/') {
          e.preventDefault()
          document.querySelector('.search-input')?.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modal])

  function handleQuickAdd({ company, role, status }) {
    const app = { id: genId(), company, role, date: today(), link: '', notes: '', status }
    setApps(prev => [app, ...prev])
    toast.show(`✓ ${company} added`)
  }

  function handleSave(data) {
    if (data.id) {
      setApps(prev => prev.map(a => a.id === data.id ? data : a))
      toast.show(`Updated ${data.company}`)
    } else {
      setApps(prev => [{ id: genId(), ...data }, ...prev])
      toast.show(`✓ ${data.company} added`)
    }
    setModal(null)
  }

  function handleDelete(app) {
    if (!confirm(`Delete ${app.company}?`)) return
    setApps(prev => prev.filter(a => a.id !== app.id))
    toast.show(`Deleted ${app.company}`)
  }

  function handleStatusChange(id, status) {
    setApps(prev => prev.map(a => a.id === id ? { ...a, status } : a))
  }

  function handleExport() {
    const ok = exportCSV(apps)
    toast.show(ok ? 'CSV exported' : 'Nothing to export')
  }

  function toggleFilter(s) {
    setActiveFilter(prev => prev === s ? null : s)
  }

  const list = apps
    .filter(a => {
      if (activeFilter && a.status !== activeFilter) return false
      if (searchQ) {
        const q = searchQ.toLowerCase()
        return a.company.toLowerCase().includes(q) || a.role.toLowerCase().includes(q)
      }
      return true
    })
    .sort((a, b) => {
      if (sortMode === 'newest') return b.date.localeCompare(a.date)
      if (sortMode === 'oldest') return a.date.localeCompare(b.date)
      return a.company.localeCompare(b.company)
    })

  return (
    <>
      {/* HEADER */}
      <header
        className="relative z-10 flex items-end justify-between gap-6 px-12 pt-10 pb-7"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <div>
          <h1 className="font-display leading-none tracking-wide" style={{ fontSize: 'clamp(56px,7vw,108px)', fontFamily: "'Bebas Neue', sans-serif" }}>
            TRACKED<span style={{ color: 'var(--accent)' }}>.</span>
          </h1>
          <p className="font-mono text-[11px] tracking-[0.15em] uppercase mt-2" style={{ color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace" }}>
            Your job search — organized
          </p>
        </div>
        <button
          onClick={() => setModal('new')}
          className="flex items-center gap-2 font-bold text-[13px] tracking-[0.08em] uppercase px-5 py-3 rounded-lg shrink-0 transition-all duration-200"
          style={{ background: 'var(--accent)', color: '#000', border: 'none', cursor: 'pointer' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.transform = 'translateY(-1px)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.transform = '' }}
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add
        </button>
      </header>

      <QuickAdd onAdd={handleQuickAdd} />

      <StatCards apps={apps} activeFilter={activeFilter} onToggle={toggleFilter} />

      <Toolbar
        count={list.length} total={apps.length}
        activeFilter={activeFilter} searchQ={searchQ}
        onSearch={setSearchQ} sortMode={sortMode} onSort={setSortMode}
        onExport={handleExport}
      />

      {/* GRID */}
      <section className="relative z-10 px-12 py-7 pb-24">
        {list.length === 0 ? (
          <div className="text-center py-24">
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 72, color: 'var(--subtle)', letterSpacing: '0.05em', marginBottom: 14 }}>∅</div>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)' }}>
              {activeFilter
                ? `No ${activeFilter} applications`
                : searchQ ? 'No results found' : 'Add your first application above'}
            </p>
            {!activeFilter && !searchQ && (
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'var(--subtle)', marginTop: 8 }}>
                Type company + role in the bar above and press Enter
              </p>
            )}
          </div>
        ) : (
          <div className="grid gap-3.5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(285px, 1fr))' }}>
            {list.map((app, i) => (
              <JobCard
                key={app.id}
                app={app}
                index={i}
                onEdit={a => setModal(a)}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </section>

      {modal && (
        <Modal
          app={modal === 'new' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      <div className={`toast${toast.visible ? ' show' : ''}`}>{toast.msg}</div>
    </>
  )
}
