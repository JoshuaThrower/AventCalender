export function isUnlocked(day: number, preview: boolean): boolean {
  if (preview) return true
  const now = new Date()
  return now.getMonth() === 11 && day <= now.getDate()
}