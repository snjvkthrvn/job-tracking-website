export default function Toolbar({ count, total, activeFilter, searchQ, onSearch, sortMode, onSort, onExport }) {
  let label = `${total} application${total !== 1 ? 's' : ''}`
  if (activeFilter) label = `${count} ${activeFilter} — click card to clear`
  else if (searchQ) label = `${count} result${count !== 1 ? 's' : ''} for "${searchQ}"`

  return (
    <div className="relative z-10 flex items-center justify-between gap-4 px-12 py-3.5"
      style={{ borderBottom: '1px solid var(--border)' }}>

      {/* Search */}
      <div className="relative flex-1" style={{ maxWidth: 300 }}>
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none"
          style={{ color: 'var(--muted)' }}
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          value={searchQ}
          onChange={e => onSearch(e.target.value)}
          placeholder="Search…"
          className="w-full pl-8 pr-3 py-2 rounded-lg font-mono text-xs outline-none transition-all"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            color: '#eeeef8',
            letterSpacing: '0.04em',
          }}
          onFocus={e => { e.target.style.borderColor = 'var(--border-h)' }}
          onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
        />
      </div>

      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase" style={{ color: 'var(--muted)' }}>
          {label}
        </span>

        <select
          value={sortMode}
          onChange={e => onSort(e.target.value)}
          className="font-mono text-[11px] px-3 py-2 rounded-lg outline-none cursor-pointer"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            color: '#eeeef8',
            appearance: 'none',
            letterSpacing: '0.06em',
          }}
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="company">A → Z</option>
        </select>

        <button
          onClick={onExport}
          className="font-mono text-[10px] tracking-[0.1em] uppercase px-3.5 py-2 rounded-lg transition-all"
          style={{
            background: 'transparent',
            border: '1px solid var(--border)',
            color: 'var(--muted)',
          }}
          onMouseEnter={e => { e.target.style.color = '#eeeef8'; e.target.style.borderColor = 'var(--border-h)' }}
          onMouseLeave={e => { e.target.style.color = 'var(--muted)'; e.target.style.borderColor = 'var(--border)' }}
        >
          Export CSV
        </button>
      </div>
    </div>
  )
}
