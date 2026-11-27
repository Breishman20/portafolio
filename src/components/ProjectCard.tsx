import { ArrowUpRight, Award } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../types'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card project-card--${project.accent}`}>
      <Link className="project-card__link" to={`/proyectos/${project.slug}`} aria-label={`Ver detalles de ${project.name}`}>
        <div className={`project-art project-art--${project.slug}`} aria-hidden="true">
          <span className="project-art__number">{project.number} / 03</span>
          <div className="project-art__graphic">
            {project.slug === 'app-coar' && <CoarArtwork />}
            {project.slug === 'reportes-prueba' && <MapArtwork />}
            {project.slug === 'rockola-democratica' && <MusicArtwork />}
          </div>
          <span className="project-art__kind">{project.kind}</span>
        </div>
        <div className="project-card__body">
          {project.award && <span className="award-pill"><Award size={14} /> {project.award}</span>}
          <div className="project-card__heading">
            <div>
              <p className="eyebrow">{project.number} — {project.kind}</p>
              <h3>{project.name}</h3>
            </div>
            <span className="round-arrow"><ArrowUpRight size={19} /></span>
          </div>
          <p>{project.summary}</p>
          <div className="tag-row">
            {project.technologies.slice(0, 4).map((tech) => <span className="tag" key={tech}>{tech}</span>)}
          </div>
          <span className="text-link">Explorar proyecto <ArrowUpRight size={15} /></span>
        </div>
      </Link>
    </article>
  )
}

function CoarArtwork() {
  return (
    <div className="art-coar">
      <div className="art-window art-window--coar">
        <span className="window-dot" /><span className="window-dot" /><span className="window-dot" />
        <div className="art-coar__top"><span>Tu espacio de estudio</span><b>●</b></div>
        <div className="art-coar__score"><small>PROGRESO DE HOY</small><strong>04 <i>/ 06</i></strong><span>preguntas resueltas</span></div>
        <div className="art-coar__bar"><i /></div>
        <div className="art-coar__subject"><b>RM</b><span>Razonamiento matemático</span><ArrowUpRight size={13} /></div>
      </div>
      <span className="art-orbit art-orbit--one" /><span className="art-orbit art-orbit--two" />
    </div>
  )
}

function MapArtwork() {
  return (
    <div className="art-map">
      <div className="art-map__roads art-map__roads--one" /><div className="art-map__roads art-map__roads--two" />
      <span className="map-pin map-pin--one">•</span><span className="map-pin map-pin--two">•</span><span className="map-pin map-pin--three">•</span>
      <div className="map-card"><span className="map-card__status" /> <span>Luminaria apagada <small>En seguimiento</small></span></div>
      <span className="map-label">CHINCHA · DEMO</span>
    </div>
  )
}

function MusicArtwork() {
  return (
    <div className="art-music">
      <div className="record record--outer"><div className="record record--inner"><div className="record-label"><span>RD</span></div></div></div>
      <div className="music-now"><span className="playing-bars"><i /><i /><i /><i /></span><span>LA COMUNIDAD ELIGE</span><strong>03:42</strong></div>
      <span className="music-track">Una sala. Un ritmo.</span>
    </div>
  )
}