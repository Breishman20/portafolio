import { describe, expect, it } from 'vitest'
import { addIncident, advanceRockolaQueue, calculateQuizResult, changeIncidentStatus, toggleTrackVote } from './demoRules'
import type { Incident, QuizQuestion, RockolaState, Track } from '../types'
import { clearDemoState, readDemoState, writeDemoState } from './storage'
import type { StorageLike } from './storage'
import { addTrackToQueue, selectTrackForPlayback } from './rockolaDemoService'

class MemoryStorage implements StorageLike {
  private values = new Map<string, string>()

  getItem(key: string) {
    return this.values.get(key) ?? null
  }

  setItem(key: string, value: string) {
    this.values.set(key, value)
  }

  removeItem(key: string) {
    this.values.delete(key)
  }
}

const questions = [
  { id: 'one', correctOptionId: 'a' },
  { id: 'two', correctOptionId: 'b' },
] as QuizQuestion[]

const incident: Incident = {
  id: 'INC-1', title: 'Prueba', category: 'Vías', description: 'Datos ficticios',
  latitude: -13.4, longitude: -76.1, status: 'Pendiente', reporter: 'Demo', createdAt: '2026-01-01',
}

const rockola: RockolaState = {
  roomName: 'Sala', roomCode: 'DEMO01', currentParticipantId: 'you',
  participants: [{ id: 'you', name: 'Tú' }],
  queue: [
    { id: 'one', title: 'Uno', artist: 'Demo', album: 'Demo', duration: 100, previewUrl: 'https://audio-ssl.itunes.apple.com/one.m4a', artworkUrl: '', addedBy: 'A', votes: ['friend'], status: 'playing' },
    { id: 'two', title: 'Dos', artist: 'Demo', album: 'Demo', duration: 100, previewUrl: 'https://audio-ssl.itunes.apple.com/two.m4a', artworkUrl: '', addedBy: 'B', votes: [], status: 'pending' },
  ],
}

const itunesTrack: Track = {
  id: 'itunes-three', title: 'Tres', artist: 'Artista', album: 'Álbum', duration: 180,
  previewUrl: 'https://audio-ssl.itunes.apple.com/three.m4a', artworkUrl: '',
}

describe('reglas de las demostraciones', () => {
  it('calcula un puntaje sobre 20 y cuenta respuestas correctas', () => {
    expect(calculateQuizResult(questions, { one: 'a', two: 'a' })).toEqual({ correct: 1, total: 2, score: 10 })
  })

  it('permite crear incidencias y cambiar su estado sin modificar la lista anterior', () => {
    const created = addIncident([], incident)
    const updated = changeIncidentStatus(created, 'INC-1', 'Resuelto')
    expect(updated[0].status).toBe('Resuelto')
    expect(created[0].status).toBe('Pendiente')
  })

  it('alterna el voto del visitante y avanza según el mayor número de votos', () => {
    const voted = toggleTrackVote(rockola, 'two')
    expect(voted.queue[1].votes).toContain('you')
    const advanced = advanceRockolaQueue(voted)
    expect(advanced.queue.find((track) => track.status === 'playing')?.id).toBe('two')
    expect(advanced.queue[0].status).toBe('played')
    expect(rockola.queue[0].status).toBe('playing')
  })

  it('añade canciones con vista previa y activa la que se quiere escuchar', () => {
    const emptyState: RockolaState = {
      roomName: 'Sala', roomCode: 'DEMO01', currentParticipantId: 'you',
      participants: [{ id: 'you', name: 'Tú' }], queue: [],
    }
    const added = addTrackToQueue(emptyState, itunesTrack)
    expect(added.queue[0].status).toBe('playing')

    const selected = selectTrackForPlayback(rockola, itunesTrack)
    expect(selected.queue.find((track) => track.status === 'playing')?.id).toBe(itunesTrack.id)
    expect(selected.queue.find((track) => track.id === 'one')?.status).toBe('pending')
  })

  it('persiste cada demo en una clave aislada y permite restaurarla', () => {
    const storage = new MemoryStorage()
    const seed = { attempts: 0 }
    expect(readDemoState('coar', seed, storage)).toEqual(seed)
    writeDemoState('coar', { attempts: 1 }, storage)
    expect(readDemoState('coar', seed, storage)).toEqual({ attempts: 1 })
    expect(readDemoState('incidencias', seed, storage)).toEqual(seed)
    clearDemoState('coar', storage)
    expect(readDemoState('coar', seed, storage)).toEqual(seed)
  })
})