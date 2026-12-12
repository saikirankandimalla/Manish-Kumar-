// IST has no daylight saving, so a fixed +05:30 offset is always correct.
const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000
const MINUTE_MS = 60 * 1000
const DAY_MS = 24 * 60 * MINUTE_MS
const WEEK_MS = 7 * DAY_MS

const MONDAY = 1
const START_MINUTES = 19 * 60

export type Remaining = { days: number; hours: number; minutes: number; seconds: number }

export function getNextSessionMs(nowMs: number): number {
  const ist = new Date(nowMs + IST_OFFSET_MS)
  const istMidnightAsUtcMs = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()) - IST_OFFSET_MS
  const daysUntilMonday = (MONDAY - ist.getUTCDay() + 7) % 7
  let candidate = istMidnightAsUtcMs + daysUntilMonday * DAY_MS + START_MINUTES * MINUTE_MS
  if (candidate <= nowMs) candidate += WEEK_MS
  return candidate
}

export function getRemaining(nowMs: number): Remaining {
  const totalSeconds = Math.max(0, Math.floor((getNextSessionMs(nowMs) - nowMs) / 1000))
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}
