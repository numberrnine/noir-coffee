// Native time values are wall-clock times in Cheboksary, never device timestamps.
export const hours = Object.freeze({
  open: '10:00',
  close: '22:00',
  stepMinutes: 30,
  timeZone: 'Europe/Moscow',
})

function minutes(value) {
  if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value))
    return NaN
  return Number(value.slice(0, 2)) * 60 + Number(value.slice(3))
}

const start = minutes(hours.open)
const end = minutes(hours.close)
const pad = (n) => String(n).padStart(2, '0')
const clock = (n) => pad(Math.floor(n / 60)) + ':' + pad(n % 60)
export const lastMinute = clock(end - 1)
export const suggestions = Array.from(
  { length: Math.ceil((end - start) / hours.stepMinutes) },
  (_, i) => clock(start + i * hours.stepMinutes),
)

export function isOpenAt(value) {
  const time = minutes(value)
  return time >= start && time < end
}

const calendar = new Intl.DateTimeFormat('sv-SE', {
  timeZone: hours.timeZone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})
export function todayISO(now = new Date()) {
  const parts = Object.fromEntries(
    calendar.formatToParts(now).map(({ type, value }) => [type, value]),
  )
  return [parts.year, parts.month, parts.day].join('-')
}
