export interface StorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

function browserStorage(): StorageLike | undefined {
  try {
    return typeof window === 'undefined' ? undefined : window.localStorage
  } catch {
    return undefined
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

export function readDemoState<T>(key: string, seed: T, storage = browserStorage()): T {
  if (!storage) return clone(seed)
  try {
    const stored = storage.getItem(key)
    return stored ? (JSON.parse(stored) as T) : clone(seed)
  } catch {
    return clone(seed)
  }
}

export function writeDemoState<T>(key: string, value: T, storage = browserStorage()): boolean {
  if (!storage) return false
  try {
    storage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function clearDemoState(key: string, storage = browserStorage()): boolean {
  if (!storage) return false
  try {
    storage.removeItem(key)
    return true
  } catch {
    return false
  }
}