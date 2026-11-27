import { ArrowLeft, Download, Github, Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { certifications, experience, profile, projects, skillGroups } from '../data/portfolio'

export function CvPage() {
  return (
    <div className="cv-page page-shell">
      <div className="cv-toolbar"><Link className="back-link" to="/"><ArrowLeft size={16} /> Volver al portafolio</Link><button className="button button--primary" onClick={() => window.print()}><Download size={16} /> Imprimir / guardar como PDF</button></div>
      <article className="cv-document">
        <header className="cv-header"><div><p className="eyebrow">CURRÍCULUM VITAE</p><h1>{profile.name}</h1><p className="cv-title">{profile.title}</p></div><div className="cv-contact"><a href={`mailto:${profile.email}`}><Mail size={14} />{profile.email}</a><a href={`tel:${profile.phoneLink}`}><Phone size={14} />{profile.phone}</a><span><MapPin size={14} />{profile.location}</span><a href={profile.github} target="_blank" rel="noreferrer"><Github size={14} />github.com/breishman20</a></div></header>
        <CvSection title="Perfil profesional"><p>{profile.profile}</p></CvSection>
        <CvSection title="Formación académica"><h3>{profile.university}</h3><p>{profile.degree}</p></CvSection>
        <CvSection title="Experiencia y proyectos">{experience.map((item) => <div className="cv-entry" key={item.title}><div className="cv-entry__meta"><h3>{item.title}</h3><span>{item.date}</span></div><p className="cv-entry__org">{item.organization}</p><p>{item.description}</p><small>{item.technologies}</small></div>)}</CvSection>
        <CvSection title="Proyectos destacados"><div className="cv-projects">{projects.map((project) => <div key={project.slug}><h3>{project.name}</h3><p>{project.summary}</p><small>{project.technologies.join(' · ')}</small></div>)}</div></CvSection>
        <CvSection title="Habilidades técnicas"><div className="cv-skills">{skillGroups.map((group) => <p key={group.title}><b>{group.title}:</b> {group.items.join(', ')}.</p>)}</div></CvSection>
        <CvSection title="Certificaciones y reconocimientos"><ul>{certifications.map((item) => <li key={item}>{item}</li>)}<li>Primer puesto · Hackatón de Desarrollo Web, UPSJB Filial Chincha, 2026.</li></ul></CvSection>
      </article>
      <p className="cv-print-hint">Usa “Imprimir / guardar como PDF” y selecciona “Guardar como PDF” en el diálogo del navegador.</p>
    </div>
  )
}

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="cv-section"><h2>{title}</h2><div>{children}</div></section>
}