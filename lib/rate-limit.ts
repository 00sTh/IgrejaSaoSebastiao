type Entry = { attempts: number[] }

const entries = new Map<string, Entry>()

export function isRateLimited(
  key: string,
  maxAttempts = 5,
  windowMs = 15 * 60 * 1000,
): boolean {
  const now = Date.now()
  const cutoff = now - windowMs
  const attempts = (entries.get(key)?.attempts ?? []).filter((timestamp) => timestamp > cutoff)

  if (attempts.length >= maxAttempts) {
    entries.set(key, { attempts })
    return true
  }

  attempts.push(now)
  entries.set(key, { attempts })
  return false
}
