import type { Incident, QuizQuestion, RockolaState } from '../types'

export function calculateQuizResult(questions: QuizQuestion[], answers: Record<string, string>) {
  const correct = questions.filter((question) => answers[question.id] === question.correctOptionId).length
  const total = questions.length
  return { correct, total, score: total ? Math.round((correct / total) * 20) : 0 }
}

export function changeIncidentStatus(incidents: Incident[], id: string, status: string): Incident[] {
  return incidents.map((incident) => incident.id === id ? { ...incident, status } : incident)
}

export function addIncident(incidents: Incident[], incident: Incident): Incident[] {
  return [incident, ...incidents]
}

export function toggleTrackVote(state: RockolaState, trackId: string): RockolaState {
  const participantId = state.currentParticipantId
  return {
    ...state,
    queue: state.queue.map((track) => {
      if (track.id !== trackId || track.status !== 'pending') return track
      const alreadyVoted = track.votes.includes(participantId)
      return {
        ...track,
        votes: alreadyVoted
          ? track.votes.filter((id) => id !== participantId)
          : [...track.votes, participantId],
      }
    }),
  }
}

export function advanceRockolaQueue(state: RockolaState): RockolaState {
  const next = state.queue
    .filter((track) => track.status === 'pending')
    .sort((a, b) => b.votes.length - a.votes.length)[0]
  const queue = state.queue.map((track) => {
    if (track.status === 'playing') return { ...track, status: 'played' as const }
    if (next && track.id === next.id) return { ...track, status: 'playing' as const }
    return { ...track }
  })
  return { ...state, queue }
}