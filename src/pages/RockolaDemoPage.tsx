import { useMemo, useState } from 'react'
import { Disc3, Headphones, Heart, ListMusic, Music2, Pause, Play, Plus, Radio, Search, SkipForward, Sparkles, Users, Volume2 } from 'lucide-react'
import { DemoHeader } from '../components/DemoHeader'
import { DemoNote } from '../components/DemoNote'
import { advanceRockolaQueue, toggleTrackVote } from '../services/demoRules'
import { addTrackToQueue, getRockolaState, resetRockolaDemo, saveRockolaState, seedTracks } from '../services/rockolaDemoService'
import type { RockolaState, Track } from '../types'

export function RockolaDemoPage() {
  const [state, setState] = useState<RockolaState>(() => getRockolaState())
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState('')
  const [playing, setPlaying] = useState(true)
  const currentTrack = state.queue.find((track) => track.status === 'playing')
  const waitingTracks = useMemo(() => state.queue
    .filter((track) => track.status === 'pending')
    .sort((a, b) => b.votes.length - a.votes.length), [state.queue])
  const playedTracks = state.queue.filter((track) => track.status === 'played')
  const queueIds = new Set(state.queue.filter((track) => track.status !== 'played').map((track) => track.id))
  const searchResults = seedTracks.filter((track) => !queueIds.has(track.id) && `${track.title} ${track.artist}`.toLowerCase().includes(search.trim().toLowerCase()))

  function commit(next: RockolaState) {
    setState(next)
    saveRockolaState(next)
  }

  function addTrack(track: Track) {
    commit(addTrackToQueue(state, track.id))
    setNotice(`“${track.title}” se añadió a la cola local.`)
    setSearch('')
  }

  function vote(trackId: string) {
    const alreadyVoted = state.queue.find((track) => track.id === trackId)?.votes.includes(state.currentParticipantId)
    commit(toggleTrackVote(state, trackId))
    setNotice(alreadyVoted ? 'Retiraste tu voto.' : 'Tu voto se añadió a la canción.')
  }

  function nextTrack() {
    commit(advanceRockolaQueue(state))
    setPlaying(true)
    setNotice('La cola avanzó en esta demostración.')
  }

  function restoreDemo() {
    if (!window.confirm('¿Restaurar la sala y la cola ficticias?')) return
    const initial = resetRockolaDemo()
    setState(initial)
    setPlaying(true)
    setNotice('Sala de demostración restaurada.')
  }

  return (
    <div className="demo-page demo-page--rockola page-shell">
      <DemoHeader number="03" title="Rockola Democrática" description="Demostración local de una sala musical colaborativa." onReset={restoreDemo} />
      <DemoNote />
      <div className="rockola-demo">
        <div className="rockola-topbar"><div className="rockola-brand"><span className="rockola-brand__disc"><Disc3 size={21} /></span><span>rockola<span>democrática</span></span></div><div className="room-chip"><i /> SALA ABIERTA <b>{state.roomCode}</b></div><div className="rockola-people"><Users size={15} /><span>{state.participants.length} en la sala</span><div className="participant-stack">{state.participants.slice(0, 3).map((person) => <span key={person.id} title={person.name}>{person.name.charAt(0)}</span>)}</div></div></div>
        <div className="rockola-welcome"><div><p className="eyebrow"><Radio size={13} /> {state.roomName.toUpperCase()}</p><h2>La música la<br /><em>elegimos entre todos.</em></h2><p>Agrega canciones, vota por tus favoritas y deja que la comunidad ordene la siguiente pista.</p></div><div className="rockola-welcome__note"><span><Sparkles size={16} /></span><div><strong>Modo sala de prueba</strong><small>Los votos solo existen en este navegador.</small></div></div></div>
        <div className="rockola-columns">
          <main className="rockola-main">
            <section className="now-playing-card"><div className="now-playing-card__art"><div className="vinyl-disc"><span>RD</span></div><div className="equalizer"><i /><i /><i /><i /><i /><i /><i /></div><span className="now-playing-card__label">SONANDO AHORA</span></div><div className="now-playing-card__info"><p className="eyebrow"><span className="live-dot" /> {currentTrack ? 'EN REPRODUCCIÓN · SIMULADA' : 'SALA EN ESPERA'}</p><h3>{currentTrack?.title ?? 'La pista está esperando'}</h3><p>{currentTrack ? `${currentTrack.artist} · ${currentTrack.album}` : 'Agrega una canción para comenzar la sesión.'}</p><div className="fake-progress"><span style={{ width: playing && currentTrack ? '38%' : '0%' }} /></div><div className="track-time"><span>{currentTrack ? '01:18' : '00:00'}</span><span>{currentTrack ? formatDuration(currentTrack.duration) : '—:—'}</span></div><div className="player-controls"><button className="icon-button" aria-label={playing ? 'Pausar simulación' : 'Reanudar simulación'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={17} /> : <Play size={17} />}</button><button className="button button--primary button--small" onClick={nextTrack}><SkipForward size={15} /> Siguiente canción</button><span className="volume-label"><Volume2 size={16} /> vista previa simulada</span></div></div></section>
            <section className="rockola-queue"><div className="rockola-section-heading"><div><p className="eyebrow"><ListMusic size={14} /> ORDEN COLABORATIVO</p><h3>La cola <span>{waitingTracks.length}</span></h3></div><span>Más votos, más arriba ↑</span></div>{waitingTracks.length ? <div className="queue-list">{waitingTracks.map((track, index) => { const hasVoted = track.votes.includes(state.currentParticipantId); return <article className="queue-row" key={`${track.id}-${index}`}><span className="queue-row__position">{String(index + 1).padStart(2, '0')}</span><span className="track-art"><Music2 size={17} /></span><div className="queue-row__title"><strong>{track.title}</strong><small>{track.artist} · añadida por {track.addedBy}</small></div><span className="queue-row__duration">{formatDuration(track.duration)}</span><button className={`vote-button ${hasVoted ? 'vote-button--active' : ''}`} onClick={() => vote(track.id)} aria-label={hasVoted ? `Quitar voto a ${track.title}` : `Votar por ${track.title}`}><Heart size={16} fill={hasVoted ? 'currentColor' : 'none'} /><span>{track.votes.length}</span></button></article>})}</div> : <div className="empty-queue"><ListMusic size={22} /><p>La cola está vacía. Busca una canción para empezar.</p></div>}</section>
            {playedTracks.length > 0 && <section className="played-list"><p className="eyebrow">YA SONARON</p>{playedTracks.slice(-2).reverse().map((track) => <p key={track.id}><CheckIcon /> {track.title} <span>{track.artist}</span></p>)}</section>}
          </main>
          <aside className="rockola-side">
            <section className="song-search-card"><div className="rockola-section-heading"><div><p className="eyebrow">CATÁLOGO DE MUESTRA</p><h3>Encuentra una canción</h3></div><Headphones size={18} /></div><label className="search-box"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar título o artista" aria-label="Buscar canciones ficticias" /></label><div className="search-results">{searchResults.length ? searchResults.map((track) => <article className="search-track" key={track.id}><span className="search-track__cover"><Music2 size={15} /></span><div><strong>{track.title}</strong><small>{track.artist} · {formatDuration(track.duration)}</small></div><button aria-label={`Añadir ${track.title} a la cola`} onClick={() => addTrack(track)}><Plus size={16} /></button></article>) : <p className="empty-search">{search ? 'No hay coincidencias en el catálogo ficticio.' : 'Todas las canciones disponibles ya están en la cola.'}</p>}</div><p className="catalog-disclaimer">Canciones y artistas inventados. No se consulta iTunes ni se reproduce audio real.</p></section>
            <section className="participants-card"><div className="rockola-section-heading"><div><p className="eyebrow">GENTE EN LA SALA</p><h3>Participantes</h3></div><Users size={17} /></div><div className="participant-list">{state.participants.map((person, index) => <div key={person.id}><span className={`participant-avatar participant-avatar--${index}`}>{person.name.charAt(0)}</span><span>{person.name}{person.id === state.currentParticipantId && <small> · eres tú</small>}</span><i className="participant-online" /></div>)}</div><div className="participant-invite"><span>CÓDIGO DE SALA</span><strong>{state.roomCode}</strong><small>Compartir no sincroniza datos entre navegadores.</small></div></section>
          </aside>
        </div>
        <div className="rockola-footer-note"><span><Radio size={14} /> CONTROL DE DJ SIMULADO</span><p>“Siguiente canción” marca el tema actual como reproducido y pasa al tema pendiente con más votos. No hay servidor compartido ni reproducción real.</p></div>
        {notice && <p className="toast-message toast-message--dark" role="status">{notice}<button aria-label="Cerrar aviso" onClick={() => setNotice('')}>×</button></p>}
      </div>
    </div>
  )
}

function formatDuration(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function CheckIcon() {
  return <span className="played-check">✓</span>
}