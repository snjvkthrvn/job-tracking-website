const KEY = 'tracked-apps'

export function loadApps() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') }
  catch { return [] }
}

export function saveApps(apps) {
  localStorage.setItem(KEY, JSON.stringify(apps))
}

export function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export function today() {
  return new Date().toISOString().slice(0, 10)
}

export function formatDate(str) {
  if (!str) return '—'
  const [y, m, d] = str.split('-')
  const mo = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return `${mo[parseInt(m) - 1]} ${parseInt(d)}, ${y}`
}

export const STATUSES = ['applied', 'interviewing', 'offer', 'rejected']

export const STATUS_LABELS = {
  applied: 'Applied',
  interviewing: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
}

export function exportCSV(apps) {
  if (!apps.length) return false
  const rows = [['Company','Role','Date','Status','Link','Notes']]
  apps.forEach(a => rows.push([a.company, a.role, a.date, a.status, a.link || '', a.notes || '']))
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = 'job-applications.csv'; a.click()
  URL.revokeObjectURL(url)
  return true
}
