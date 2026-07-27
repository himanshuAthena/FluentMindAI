export function todayKey(): string {
  return toDateKey(new Date())
}

export function toDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

export function daysBetween(a: string, b: string): number {
  const msPerDay = 1000 * 60 * 60 * 24
  const dateA = new Date(`${a}T00:00:00`)
  const dateB = new Date(`${b}T00:00:00`)
  return Math.round((dateB.getTime() - dateA.getTime()) / msPerDay)
}

export function lastNDateKeys(n: number): string[] {
  const keys: string[] = []
  const today = new Date()
  for (let i = n - 1; i >= 0; i--) {
    keys.push(toDateKey(addDays(today, -i)))
  }
  return keys
}

export function formatRelativeDay(dateKey: string): string {
  const diff = daysBetween(dateKey, todayKey())
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  if (diff === -1) return 'Tomorrow'
  if (diff > 1) return `${diff} days ago`
  return `In ${Math.abs(diff)} days`
}

export function formatMinutes(totalMinutes: number): string {
  if (totalMinutes < 60) return `${Math.round(totalMinutes)}m`
  const hours = Math.floor(totalMinutes / 60)
  const minutes = Math.round(totalMinutes % 60)
  return minutes === 0 ? `${hours}h` : `${hours}h ${minutes}m`
}
