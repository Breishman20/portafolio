import seedTracks from '../data/rockola/tracks.json'
import seedParticipants from '../data/rockola/participants.json'
import type { RockolaState, QueueTrack } from '../types'
import { clearDemoState, readDemoState, writeDemoState } from './storage'

const KEY = 'breishman-demo-rockola-v1'

const initialState: RockolaState = {
  roomName: 'Sala de prueba · Chincha',
  roomCode: 'RITMO26',
  currentParticipantId: 'demo-you',
  participants: seedParticipants,
  queue: [
    { ...seedTracks[0], addedBy: 'Luna', votes: ['demo-luna', 'demo-mateo'], status: 'playing' },
    { ...seedTracks[1], addedBy: 'Mateo', votes: ['demo-ines'], status: 'pending' },
    { ...seedTracks[2], addedBy: 'Inés', votes: ['demo-luna'], status: 'pending' },
    { ...seedTracks[3], addedBy: 'Luna', votes: [], status: 'pending' },
  ],
}

export function getRockolaState(): RockolaState {
  return readDemoState(KEY, initialState)
}

export function saveRockolaState(state: RockolaState): void {
  writeDemoState(KEY, state)
}

export function addTrackToQueue(state: RockolaState, trackId: string): RockolaState {
  if (state.queue.some((track) => track.id === trackId && track.status !== 'played')) return state
  const track = seedTracks.find((item) => item.id === trackId)
  if (!track) return state
  const participant = state.participants.find((item) => item.id === state.currentParticipantId)
  const queued: QueueTrack = {
    ...track,
    addedBy: participant?.name ?? 'Tú',
    votes: [],
    status: 'pending',
  }
  return { ...state, queue: [...state.queue, queued] }
}

export function resetRockolaDemo(): RockolaState {
  clearDemoState(KEY)
  return getRockolaState()
}

export { seedTracks }