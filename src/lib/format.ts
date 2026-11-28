// Спільні утиліти (працюють і на сервері, і в браузері)

export const tel = (p: string) => 'tel:+38' + p.replace(/\D/g, '')

export const fmtDate = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Kyiv' }) : ''

export const dayMonth = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString('uk-UA', { day: 'numeric', month: 'short', timeZone: 'Europe/Kyiv' }) : ''

export const hh = (n: number) => `${n}:00`

type Hours = { weekFrom: number; weekTo: number; satFrom: number; satTo: number; sundayOff?: boolean | null }

/** Поточний час у Києві (сайт може рендеритись на сервері в іншому часовому поясі) */
function kyivNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, hour: Number(get('hour')) + Number(get('minute')) / 60 }
}

export function openStatus(b: Hours): { open: boolean; until?: string } {
  const { day, hour } = kyivNow()
  if (day === 0) return { open: false }
  const [from, to] = day === 6 ? [b.satFrom, b.satTo] : [b.weekFrom, b.weekTo]
  return hour >= from && hour < to ? { open: true, until: hh(to) } : { open: false }
}

export const placeholder = (v?: string | null) => (v && v.trim() ? v : 'XX')
