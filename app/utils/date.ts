const blogDateFormatter = new Intl.DateTimeFormat('en', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

const monthYearFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatBlogDate(date: string | Date): string {
  return blogDateFormatter.format(new Date(date))
}

export function formatMonthYear(date: string | Date): string {
  return monthYearFormatter.format(new Date(date))
}

export function formatDateTime(date: string | Date): string {
  return new Date(date).toISOString()
}

export function formatDurationSince(startDate: string, now: Date = new Date()): string {
  const start = new Date(startDate)
  const totalMonths = Math.max(
    1,
    (now.getUTCFullYear() - start.getUTCFullYear()) * 12 +
      (now.getUTCMonth() - start.getUTCMonth()),
  )
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  const parts: string[] = []
  if (years > 0) parts.push(`${years} year${years === 1 ? '' : 's'}`)
  if (months > 0) parts.push(`${months} month${months === 1 ? '' : 's'}`)

  return parts.join(', ')
}
