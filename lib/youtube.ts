export function youtubeId(url: string): string | null {
  try {
    const parsed = new URL(url)
    if (parsed.hostname === 'youtu.be') return parsed.pathname.slice(1).split('/')[0] || null
    if (parsed.pathname.startsWith('/embed/')) return parsed.pathname.split('/')[2] || null
    return parsed.searchParams.get('v')
  } catch {
    return null
  }
}

export function youtubeEmbedUrl(url: string): string | null {
  const id = youtubeId(url)
  return id ? `https://www.youtube.com/embed/${id}` : null
}

export function truncate(value: string, maxLength = 120): string {
  return value.length > maxLength ? `${value.slice(0, maxLength - 3).trimEnd()}...` : value
}
