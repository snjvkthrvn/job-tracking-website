import { useState, useEffect } from 'react'
import { loadApps, saveApps, genId, today, exportCSV } from './lib/storage'
import { useToast } from './hooks/useToast'
import Sidebar from './components/Sidebar'
import QuickAdd from './components/QuickAdd'
import JobCard from './components/JobCard'
import Modal from './components/Modal'
import './index.css'

export default function App() {
  const [apps, setApps]             = useState(loadApps)
  const [activeFilter, setFilter]   = useState(null)
  const [searchQ, setSearch]        = useState('')
  const [sortMode, setSort]         = useState('newest')
  const [modal, setModal]           = useState(null)
  const toast = useToast()

  useEffect(() => { saveApps(apps) }, [apps])

  useEffect(() => {
    function onKey(e) {
      const inInput = ['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)
      if (modal && e.key === 'Escape') { setModal(null); return }
      if (!inInput && !modal) {
        if (e.key === 'a') setModal('new')
        if (e.key === '/') { e.preventDefault(); document.querySelector('.search-bar input')?.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modal])

  function handleQuickAdd({ company, role, status }) {
    setApps(prev => [{ id: genId(), company, role, date: today(), link: '', notes: '', status }, ...prev])
    toast.show(`Added ${company}`)
  }

  function handleSave(data) {
    if (data.id) {
      setApps(prev => prev.map(a => a.id === data.id ? data : a))
      toast.show('Changes saved')
    } else {
      setApps(prev => [{ id: genId(), ...data }, ...prev])
      toast.show(`Added ${data.company}`)
    }
    setModal(null)
  }

  function handleDelete(app) {
    if (!confirm(`Remove ${app.company}?`)) return
    setApps(prev => prev.filter(a => a.id !== app.id))
    toast.show('Application removed')
  }

  function handleStatusChange(id, status) {
    setApps(prev => prev.map(a => a.id === id ? { ...a, status } : a))
  }

  function toggleFilter(s) {
    setFilter(prev => (s === null || prev === s) ? null : s)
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
      <Sidebar
        apps={apps}
        activeFilter={activeFilter}
        onToggle={toggleFilter}
        totalCount={apps.length}
      />

      <div className="main">
        {/* TOP BAR */}
        <div className="topbar">
          <div className="search-bar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              value={searchQ}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search applications…"
              autoComplete="off"
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 'auto' }}>
            <select
              value={sortMode}
              onChange={e => setSort(e.target.value)}
              style={{
                background: 'var(--fill)', border: 'none', borderRadius: 8,
                padding: '7px 10px', fontSize: 13, fontFamily: 'inherit',
                color: 'var(--label-2)', cursor: 'pointer', outline: 'none',
              }}
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="company">A → Z</option>
            </select>

            <button
              onClick={() => { const ok = exportCSV(apps); toast.show(ok ? 'Exported CSV' : 'Nothing to export') }}
              style={{
                background: 'var(--fill)', border: 'none', borderRadius: 8,
                padding: '7px 12px', fontSize: 13, fontFamily: 'inherit',
                color: 'var(--label-2)', cursor: 'pointer',
              }}
            >
              Export
            </button>

            <button className="btn-primary" onClick={() => setModal('new')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              New Application
            </button>
          </div>
        </div>

        {/* QUICK ADD */}
        <QuickAdd onAdd={handleQuickAdd} />

        {/* SECTION HEADER */}
        <div style={{
          padding: '8px 24px 12px',
          fontSize: 13, fontWeight: 500, color: 'var(--label-2)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span>
            {activeFilter
              ? `${list.length} ${activeFilter} application${list.length !== 1 ? 's' : ''}`
              : searchQ
                ? `${list.length} result${list.length !== 1 ? 's' : ''} for "${searchQ}"`
                : `${apps.length} application${apps.length !== 1 ? 's' : ''}`
            }
          </span>
        </div>

        {/* CARDS */}
        {list.length === 0 ? (
          <div className="empty-state">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <rect x="3" y="3" width="18" height="18" rx="3"/>
              <line x1="9" y1="12" x2="15" y2="12"/><line x1="12" y1="9" x2="12" y2="15"/>
            </svg>
            <p>{activeFilter ? `No ${activeFilter} applications` : searchQ ? 'No results' : 'No applications yet'}</p>
            <span>{!activeFilter && !searchQ ? 'Use the bar above to quickly add one' : ''}</span>
          </div>
        ) : (
          <div className="cards-grid">
            {list.map((app, i) => (
              <JobCard
                key={app.id} app={app} index={i}
                onEdit={a => setModal(a)}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </div>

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
