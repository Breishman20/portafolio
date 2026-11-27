import { useEffect, useMemo, useRef, useState } from 'react'
import { Disc3, Headphones, Heart, ListMusic, Music2, Play, Plus, Radio, Search, SkipForward, Sparkles, Users } from 'lucide-react'
import { DemoHeader } from '../components/DemoHeader'
import { DemoNote } from '../components/DemoNote'
import { advanceRockolaQueue, toggleTrackVote } from '../services/demoRules'
import { addTrackToQueue, getRockolaState, resetRockolaDemo, saveRockolaState, selectTrackForPlayback } from '../services/rockolaDemoService'
import { searchItunesTracks } from '../services/itunesMusicService'
import type { RockolaState, Track } from '../types'

type CatalogStatus = 'loading' | 'ready' | 'empty' | 'error' | 'idle'

export function RockolaDemoPage() {
  const [state, setState] = useState<RockolaState>(() => getRockolaState())
  const [search, setSearch] = useState('peru music')
  const [catalog, setCatalog] = useState<Track[]>([])
  const [catalogStatus, setCatalogStatus] = useState<CatalogStatus>('loading')
  const [notice, setNotice] = useState('')
  const [playbackMessage, setPlaybackMessage] = useState('')
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [audioDuration, setAudioDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)
  const currentTrack = state.queue.find((track) => track.status === 'playing')
  const waitingTracks = useMemo(() => state.queue
    .filter((track) => track.status === 'pending')
    .sort((a, b) => b.votes.length - a.votes.length), [state.queue])
  const playedTracks = state.queue.filter((track) => track.status === 'played')
  const queueIds = new Set(state.queue.filter((track) => track.status !== 'played').map((track) => track.id))

  useEffect(() => {
    const term = search.trim()
    if (term.length < 2) {
      setCatalog([])
      setCatalogStatus('idle')
      return
    }

    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      setCatalogStatus('loading')
      void searchItunesTracks(term, controller.signal).then((tracks) => {
        setCatalog(tracks)
        setCatalogStatus(tracks.length ? 'ready' : 'empty')
      }).catch(() => {
        if (controller.signal.aborted) return
        setCatalog([])
        setCatalogStatus('error')
      })
    }, 300)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [search])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (!currentTrack) {
      audio.pause()
      audio.removeAttribute('src')
      delete audio.dataset.trackId
      audio.load()
      setPlaying(false)
      setElapsed(0)
      setAudioDuration(0)
      return
    }
    if (audio.dataset.trackId !== currentTrack.id) {
      audio.pause()
      audio.src = currentTrack.previewUrl
      audio.dataset.trackId = currentTrack.id
      audio.load()
      setPlaying(false)
      setElapsed(0)
      setAudioDuration(0)
    }
  }, [currentTrack?.id, currentTrack?.previewUrl])

  function commit(next: RockolaState) {
    setState(next)
    saveRockolaState(next)
  }

  function startAudio(track: Track) {
    const audio = audioRef.current
    if (!audio) return
    audio.pause()
    audio.src = track.previewUrl
    audio.dataset.trackId = track.id
    audio.load()
    setPlaybackMessage('')
    void audio.play().catch(() => {
      setPlaying(false)
      setPlaybackMessage('No se pudo iniciar esta muestra. Pulsa reproducir en el control de audio o elige otra canción.')
    })
  }

  function addTrack(track: Track) {
    if (queueIds.has(track.id)) {
      setNotice(`“${track.title}” ya está en la cola.`)
      return
    }
    commit(addTrackToQueue(state, track))
    setNotice(`“${track.title}” se añadió. Pulsa reproducir en el control de audio para escuchar la muestra.`)
  }

  function playTrack(track: Track) {
    startAudio(track)
    commit(selectTrackForPlayback(state, track))
    setNotice(`Reproduciendo la vista previa de “${track.title}”.`)
  }

  function vote(trackId: string) {
    const alreadyVoted = state.queue.find((track) => track.id === trackId)?.votes.includes(state.currentParticipantId)
    commit(toggleTrackVote(state, trackId))
    setNotice(alreadyVoted ? 'Retiraste tu voto.' : 'Tu voto se añadió a la canción.')
  }

  function nextTrack() {
    const next = advanceRockolaQueue(state)
    const selected = next.queue.find((track) => track.status === 'playing')
    if (selected) startAudio(selected)
    commit(next)
    setNotice(selected ? `Ahora suena “${selected.title}”.` : 'No quedan canciones en la cola.')
  }

  function restoreDemo() {
    if (!window.confirm('¿Restaurar la sala y la cola ficticias?')) return
    const initial = resetRockolaDemo()
    setState(initial)
    setPlaying(false)
    setNotice('Sala de demostración restaurada.')
  }

  const progress = audioDuration > 0 ? Math.min(100, (elapsed / audioDuration) * 100) : 0

  return (
    <div className="demo-page demo-page--rockola page-shell">
      <DemoHeader number="03" title="Rockola Democrática" description="Demostración local de una sala musical colaborativa." onReset={restoreDemo} />
      <DemoNote />
      <div className="rockola-demo">
        <div className="rockola-topbar"><div className="rockola-brand"><span className="rockola-brand__disc"><Disc3 size={21} /></span><span>rockola<span>democrática</span></span></div><div className="room-chip"><i /> SALA ABIERTA <b>{state.roomCode}</b></div><div className="rockola-people"><Users size={15} /><span>{state.participants.length} en la sala</span><div className="participant-stack">{state.participants.slice(0, 3).map((person) => <span key={person.id} title={person.name}>{person.name.charAt(0)}</span>)}</div></div></div>
        <div className="rockola-welcome"><div><p className="eyebrow"><Radio size={13} /> {state.roomName.toUpperCase()}</p><h2>La música la<br /><em>elegimos entre todos.</em></h2><p>Agrega canciones, vota por tus favoritas y escucha muestras reales de iTunes.</p></div><div className="rockola-welcome__note"><span><Sparkles size={16} /></span><div><strong>Modo sala de prueba</strong><small>Los votos solo existen en este navegador.</small></div></div></div>
        <div className="rockola-columns">
          <main className="rockola-main">
            <section className="now-playing-card"><div className="now-playing-card__art"><div className="vinyl-disc"><span>RD</span></div><div className="equalizer"><i /><i /><i /><i /><i /><i /><i /></div><span className="now-playing-card__label">VISTA PREVIA</span></div><div className="now-playing-card__info"><p className="eyebrow"><span className={`live-dot ${playing ? 'live-dot--playing' : ''}`} /> {currentTrack ? (playing ? 'REPRODUCIENDO' : 'LISTA PARA REPRODUCIR') : 'SALA EN ESPERA'}</p><h3>{currentTrack?.title ?? 'Elige una canción'}</h3><p>{currentTrack ? `${currentTrack.artist}${currentTrack.album ? ` · ${currentTrack.album}` : ''}` : 'Busca en el catálogo y pulsa “Escuchar muestra”.'}</p><div className="fake-progress" aria-label="Progreso de la vista previa"><span style={{ width: `${progress}%` }} /></div><div className="track-time"><span>{formatDuration(elapsed)}</span><span>{currentTrack ? formatDuration(audioDuration || currentTrack.duration) : '—:—'}</span></div><div className="player-controls"><audio ref={audioRef} className="rockola-audio" controls={Boolean(currentTrack)} preload="none" aria-label="Reproductor de vista previa" onPlay={() => { setPlaying(true); setPlaybackMessage('') }} onPause={() => setPlaying(false)} onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)} onLoadedMetadata={(event) => setAudioDuration(event.currentTarget.duration)} onEnded={nextTrack} onError={() => { if (!currentTrack) return; setPlaying(false); setPlaybackMessage('No se pudo cargar esta vista previa. Prueba otra canción o comprueba tu conexión.') }} />{!currentTrack && <p className="rockola-audio-empty">El navegador requiere un clic para iniciar el audio.</p>}<button className="button button--primary button--small" onClick={nextTrack} disabled={!waitingTracks.length}><SkipForward size={15} /> Siguiente canción</button></div>{playbackMessage && <p className="audio-feedback" role="status">{playbackMessage}</p>}</div></section>
            <section className="rockola-queue"><div className="rockola-section-heading"><div><p className="eyebrow"><ListMusic size={14} /> ORDEN COLABORATIVO</p><h3>La cola <span>{waitingTracks.length}</span></h3></div><span>Más votos, más arriba ↑</span></div>{waitingTracks.length ? <div className="queue-list">{waitingTracks.map((track, index) => { const hasVoted = track.votes.includes(state.currentParticipantId); return <article className="queue-row" key={`${track.id}-${index}`}><span className="queue-row__position">{String(index + 1).padStart(2, '0')}</span><span className="track-art"><Music2 size={17} /></span><div className="queue-row__title"><strong>{track.title}</strong><small>{track.artist} · añadida por {track.addedBy}</small></div><span className="queue-row__duration">{formatDuration(track.duration)}</span><button className={`vote-button ${hasVoted ? 'vote-button--active' : ''}`} onClick={() => vote(track.id)} aria-label={hasVoted ? `Quitar voto a ${track.title}` : `Votar por ${track.title}`}><Heart size={16} fill={hasVoted ? 'currentColor' : 'none'} /><span>{track.votes.length}</span></button></article>})}</div> : <div className="empty-queue"><ListMusic size={22} /><p>La cola está vacía. Busca una canción para empezar.</p></div>}</section>
            {playedTracks.length > 0 && <section className="played-list"><p className="eyebrow">YA SONARON</p>{playedTracks.slice(-2).reverse().map((track) => <p key={track.id}><CheckIcon /> {track.title} <span>{track.artist}</span></p>)}</section>}
          </main>
          <aside className="rockola-side">
            <section className="song-search-card"><div className="rockola-section-heading"><div><p className="eyebrow">CATÁLOGO DE ITUNES</p><h3>Encuentra una canción</h3></div><Headphones size={18} /></div><label className="search-box"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar título o artista" aria-label="Buscar canciones en iTunes" /></label><div className="search-results" aria-live="polite">{catalogStatus === 'loading' && <p className="empty-search">Buscando canciones con vista previa…</p>}{catalogStatus === 'error' && <p className="empty-search" role="alert">No se pudo consultar iTunes. Comprueba tu conexión e inténtalo de nuevo.</p>}{catalogStatus === 'idle' && <p className="empty-search">Escribe al menos dos caracteres para buscar.</p>}{catalogStatus === 'empty' && <p className="empty-search">No hay resultados con una muestra disponible. Prueba otro término.</p>}{catalogStatus === 'ready' && catalog.map((track) => <article className="search-track" key={track.id}>{track.artworkUrl ? <img className="search-track__cover" src={track.artworkUrl} alt="" loading="lazy" /> : <span className="search-track__cover"><Music2 size={15} /></span>}<div><strong>{track.title}</strong><small>{track.artist} · {track.album || 'Sencillo'}</small></div><button className="search-track__play" aria-label={`Escuchar vista previa de ${track.title}`} title="Escuchar muestra" onClick={() => playTrack(track)}><Play size={14} fill="currentColor" /></button><button className="search-track__add" aria-label={`Añadir ${track.title} a la cola`} title={queueIds.has(track.id) ? 'Ya está en la cola' : 'Añadir a la cola'} onClick={() => addTrack(track)} disabled={queueIds.has(track.id)}><Plus size={16} /></button></article>)}</div><p className="catalog-disclaimer">Las muestras de audio y portadas vienen de iTunes. No se reproducen canciones completas.</p></section>
            <section className="participants-card"><div className="rockola-section-heading"><div><p className="eyebrow">GENTE EN LA SALA</p><h3>Participantes</h3></div><Users size={17} /></div><div className="participant-list">{state.participants.map((person, index) => <div key={person.id}><span className={`participant-avatar participant-avatar--${index}`}>{person.name.charAt(0)}</span><span>{person.name}{person.id === state.currentParticipantId && <small> · eres tú</small>}</span><i className="participant-online" /></div>)}</div><div className="participant-invite"><span>CÓDIGO DE SALA</span><strong>{state.roomCode}</strong><small>Compartir no sincroniza datos entre navegadores.</small></div></section>
          </aside>
        </div>
        <div className="rockola-footer-note"><span><Radio size={14} /> DEMOSTRACIÓN LOCAL</span><p>La cola y los votos se guardan en este navegador. El audio son vistas previas públicas de iTunes; el navegador no permite reproducir sin una acción del visitante.</p></div>
        {notice && <p className="toast-message toast-message--dark" role="status">{notice}<button aria-label="Cerrar aviso" onClick={() => setNotice('')}>×</button></p>}
      </div>
    </div>
  )
}

function formatDuration(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function CheckIcon() {
  return <span className="played-check">✓</span>
}