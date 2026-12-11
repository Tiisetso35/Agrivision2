// Local-date helpers. Dates in data files are written as 'YYYY-MM-DD'.
export const today = () => new Date().toLocaleDateString('en-CA')
export const fmt = (d) => new Date(`${d}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

// A notice or vacancy is only "Open" if it is not cancelled/closed and its closing date has not passed.
export function noticeStatus(n) {
  if (n.status === 'Cancelled') return 'Cancelled'
  if (n.status === 'Closed' || (n.closingDate && n.closingDate < today())) return 'Closed'
  return 'Open'
}
