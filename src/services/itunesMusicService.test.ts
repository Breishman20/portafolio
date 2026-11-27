import { describe, expect, it } from 'vitest'
import { mapItunesResults } from './itunesMusicService'

describe('mapItunesResults', () => {
  it('conserva los datos de canciones que incluyen una vista previa de audio', () => {
    expect(mapItunesResults([{
      trackId: 123,
      trackName: 'Canción de prueba',
      artistName: 'Artista de prueba',
      collectionName: 'Álbum de prueba',
      trackTimeMillis: 214000,
      previewUrl: 'https://audio-ssl.itunes.apple.com/preview.m4a',
      artworkUrl100: 'https://is1-ssl.mzstatic.com/cover.jpg',
    }])).toEqual([{
      id: 'itunes-123',
      title: 'Canción de prueba',
      artist: 'Artista de prueba',
      album: 'Álbum de prueba',
      duration: 214,
      previewUrl: 'https://audio-ssl.itunes.apple.com/preview.m4a',
      artworkUrl: 'https://is1-ssl.mzstatic.com/cover.jpg',
    }])
  })

  it('excluye resultados sin preview o con URLs que no pertenecen a iTunes', () => {
    expect(mapItunesResults([
      { trackId: 1, trackName: 'Sin audio', artistName: 'Artista' },
      { trackId: 2, trackName: 'URL inválida', artistName: 'Artista', previewUrl: 'https://itunes.apple.com.evil.example/audio.m4a' },
    ])).toEqual([])
  })
})