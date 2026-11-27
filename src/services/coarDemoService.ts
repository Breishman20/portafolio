import type { CoarState, QuizAttempt } from '../types'
import { clearDemoState, readDemoState, writeDemoState } from './storage'

const KEY = 'breishman-demo-coar-v1'
const initialState: CoarState = { attempts: [], completedTopicIds: [] }

export function getCoarState(): CoarState {
  return readDemoState(KEY, initialState)
}

export function saveCoarAttempt(attempt: QuizAttempt, topicIds: string[]): CoarState {
  const state = getCoarState()
  const next = {
    attempts: [attempt, ...state.attempts].slice(0, 20),
    completedTopicIds: [...new Set([...state.completedTopicIds, ...topicIds])],
  }
  writeDemoState(KEY, next)
  return next
}

export function resetCoarDemo(): CoarState {
  clearDemoState(KEY)
  return getCoarState()
}