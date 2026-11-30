export function money(value, currency = 'INR') {
  const raw = value?.$numberDecimal ?? value
  if (raw == null || raw === '') return '—'
  const amount = Number(raw)
  if (!Number.isFinite(amount)) return '—'
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 2 }).format(amount)
}
