import { ArrowLeft, ArrowUpRight, Check, Code2, ExternalLink, Sparkles } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { projects } from '../data/portfolio'
import { DemoNote } from '../components/DemoNote'

export function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  if (!project) return <Navigate to="/" replace />

  return (
    <div className={`project-detail page-shell project-detail--${project.accent}`}>
      <div className="project-detail__top"><Link className="back-link" to="/?section=proyectos"><ArrowLeft size={16} /> Volver a proyectos</Link><span>PROYECTO {project.number} / 03</span></div>
      <header className="project-detail__hero">
        <p className="eyebrow">{project.kind}</p>
        <h1>{project.name}<span>.</span></h1>
        <p className="project-detail__tagline">{project.tagline}</p>
        {project.award && <div className="award-pill award-pill--large"><Sparkles size={15} /> {project.award}</div>}
        <div className="project-detail__buttons"><Link className="button button--primary" to={project.demoPath}>Probar demo interactiva <ArrowUpRight size={16} /></Link><span className="source-unavailable"><Code2 size={15} /> Código sin enlace público aún</span></div>
      </header>
      <div className={`project-detail__visual project-art--${project.slug}`} aria-hidden="true"><div className="project-art__graphic"><span className="project-detail__visual-mark">{project.number}</span></div></div>
      <DemoNote />
      <div className="project-detail__body">
        <section><p className="eyebrow">EL CONTEXTO</p><h2>El problema<br /><em>que aborda.</em></h2><p>{project.problem}</p></section>
        <section><p className="eyebrow">EL PROPÓSITO</p><h2>Una respuesta<br /><em>con tecnología.</em></h2><p>{project.objective}</p></section>
      </div>
      <section className="project-detail__features"><div><p className="eyebrow">EN QUÉ SE ENFOCA</p><h2>Funcionalidades<br /><em>principales.</em></h2></div><div className="feature-list">{project.features.map((feature) => <p key={feature}><Check size={17} />{feature}</p>)}</div></section>
      <section className="project-detail__tech"><div><p className="eyebrow">STACK ORIGINAL</p><h2>Herramientas<br /><em>elegidas para esto.</em></h2></div><div className="tag-row">{project.technologies.map((technology) => <span className="tag tag--skill" key={technology}>{technology}</span>)}</div></section>
      {project.slug === 'rockola-democratica' && <p className="external-service-note"><ExternalLink size={14} /> La versión original consulta el catálogo de iTunes y depende de su disponibilidad; esta demo usa canciones inventadas sin audio externo.</p>}
      <div className="project-detail__footer"><span>¿Quieres ver cómo funciona?</span><Link className="text-link" to={project.demoPath}>Entrar a la demostración <ArrowUpRight size={16} /></Link></div>
    </div>
  )
}