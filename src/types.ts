export interface Project {
  slug: string
  number: string
  name: string
  kind: string
  tagline: string
  summary: string
  problem: string
  objective: string
  features: string[]
  technologies: string[]
  demoPath: string
  accent: 'lime' | 'blue' | 'violet'
  award?: string
}

export interface QuizQuestion {
  id: string
  areaId: string
  topicId: string
  prompt: string
  options: { id: string; text: string }[]
  correctOptionId: string
  explanation: string
}

export interface QuizAttempt {
  id: string
  date: string
  score: number
  correct: number
  total: number
}

export interface CoarState {
  attempts: QuizAttempt[]
  completedTopicIds: string[]
}

export interface Incident {
  id: string
  title: string
  category: string
  description: string
  latitude: number
  longitude: number
  status: string
  reporter: string
  createdAt: string
}

export interface Track {
  id: string
  title: string
  artist: string
  album: string
  duration: number
  previewUrl: string
  artworkUrl: string
}

export interface QueueTrack extends Track {
  addedBy: string
  votes: string[]
  status: 'pending' | 'playing' | 'played'
}

export interface RockolaState {
  roomName: string
  roomCode: string
  currentParticipantId: string
  participants: { id: string; name: string }[]
  queue: QueueTrack[]
}