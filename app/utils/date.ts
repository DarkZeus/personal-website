export function formatBlogDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))
}

export function formatDateTime(date: string | Date): string {
  return new Date(date).toISOString()
}
