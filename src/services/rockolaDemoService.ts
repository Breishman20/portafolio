import seedParticipants from '../data/rockola/participants.json'
import type { RockolaState, QueueTrack, Track } from '../types'
import { clearDemoState, readDemoState, writeDemoState } from './storage'

const KEY = 'breishman-demo-rockola-v2'

const initialState: RockolaState = {
  roomName: 'Sala de prueba · Chincha',
  roomCode: 'RITMO26',
  currentParticipantId: 'demo-you',
  participants: seedParticipants,
  queue: [],
}

export function getRockolaState(): RockolaState {
  return readDemoState(KEY, initialState)
}

export function saveRockolaState(state: RockolaState): void {
  writeDemoState(KEY, state)
}

export function addTrackToQueue(state: RockolaState, track: Track): RockolaState {
  const existing = state.queue.find((item) => item.id === track.id)
  if (existing && existing.status !== 'played') return state
  const participant = state.participants.find((item) => item.id === state.currentParticipantId)
  const queued: QueueTrack = {
    ...track,
    addedBy: participant?.name ?? 'Tú',
    votes: [],
    status: state.queue.some((item) => item.status === 'playing') ? 'pending' : 'playing',
  }
  return {
    ...state,
    queue: existing
      ? state.queue.map((item) => item.id === track.id ? queued : item)
      : [...state.queue, queued],
  }
}

export function selectTrackForPlayback(state: RockolaState, track: Track): RockolaState {
  const withTrack = addTrackToQueue(state, track)
  if (withTrack === state) {
    return {
      ...state,
      queue: state.queue.map((item) => ({
        ...item,
        status: item.id === track.id ? 'playing' : item.status === 'playing' ? 'pending' : item.status,
      })),
    }
  }
  return {
    ...withTrack,
    queue: withTrack.queue.map((item) => ({
      ...item,
      status: item.id === track.id ? 'playing' : item.status === 'playing' ? 'pending' : item.status,
    })),
  }
}

export function resetRockolaDemo(): RockolaState {
  clearDemoState(KEY)
  return getRockolaState()
}
