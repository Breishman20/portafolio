import seedIncidents from '../data/incidencias/incidencias.json'
import type { Incident } from '../types'
import { clearDemoState, readDemoState, writeDemoState } from './storage'

const KEY = 'breishman-demo-incidencias-v1'

export function getIncidents(): Incident[] {
  return readDemoState(KEY, seedIncidents as Incident[])
}

export function saveIncidents(incidents: Incident[]): void {
  writeDemoState(KEY, incidents)
}

export function resetIncidents(): Incident[] {
  clearDemoState(KEY)
  return getIncidents()
}