/** Lundi ISO (date locale) YYYY-MM-DD */
export function mondayISO(d = new Date()) {
  const date = new Date(d)
  const jsDay = date.getDay()
  const diffToMonday = (jsDay + 6) % 7
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() - diffToMonday)
  return date.toISOString().slice(0, 10)
}
