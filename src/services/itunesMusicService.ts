import type { Track } from '../types'

interface ItunesSong {
  trackId?: number
  trackName?: string
  artistName?: string
  collectionName?: string
  trackTimeMillis?: number
  previewUrl?: string
  artworkUrl100?: string
  artworkUrl600?: string
}

function safeItunesUrl(value: unknown, domain: string): string {
  if (typeof value !== 'string') return ''
  try {
    const url = new URL(value)
    const allowedHost = url.hostname === domain || url.hostname.endsWith(`.${domain}`)
    return url.protocol === 'https:' && allowedHost ? url.href : ''
  } catch {
    return ''
  }
}

export function mapItunesResults(results: unknown[]): Track[] {
  return results.flatMap((result) => {
    if (!result || typeof result !== 'object') return []
    const song = result as ItunesSong
    const previewUrl = safeItunesUrl(song.previewUrl, 'itunes.apple.com')
    const id = Number(song.trackId)
    const title = typeof song.trackName === 'string' ? song.trackName.trim() : ''
    const artist = typeof song.artistName === 'string' ? song.artistName.trim() : ''

    if (!Number.isSafeInteger(id) || id < 1 || !title || !artist || !previewUrl) return []

    const artworkUrl = safeItunesUrl(song.artworkUrl600 ?? song.artworkUrl100, 'mzstatic.com')
    return [{
      id: `itunes-${id}`,
      title,
      artist,
      album: typeof song.collectionName === 'string' ? song.collectionName.trim() : '',
      duration: Number.isFinite(song.trackTimeMillis) ? Math.max(0, Math.round((song.trackTimeMillis ?? 0) / 1000)) : 0,
      previewUrl,
      artworkUrl,
    }]
  })
}

export async function searchItunesTracks(query: string, signal?: AbortSignal): Promise<Track[]> {
  const params = new URLSearchParams({ term: query.trim(), entity: 'song', limit: '24' })
  const response = await fetch(`https://itunes.apple.com/search?${params.toString()}`, { signal })
  if (!response.ok) throw new Error('iTunes no pudo completar la búsqueda.')

  const payload = await response.json() as { results?: unknown }
  if (!Array.isArray(payload.results)) throw new Error('iTunes devolvió una respuesta no válida.')
  return mapItunesResults(payload.results)
}