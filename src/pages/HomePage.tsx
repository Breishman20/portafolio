import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Github, Mail, MapPin, Sparkles } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { profile, skillGroups, projects, experience, certifications } from '../data/portfolio'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'

export function HomePage() {
  const { search } = useLocation()
  const reduceMotion = useReducedMotion()
  const [contactMessage, setContactMessage] = useState('')

  useEffect(() => {
    const section = new URLSearchParams(search).get('section')
    if (!section) return
    window.setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }), 60)
  }, [search, reduceMotion])

  return (
    <div className="home-page">
      <section className="hero section-wrap">
        <div className="hero__copy">
          <p className="hero-kicker"><span className="live-dot" /> PORTAFOLIO · DESARROLLO DE SOFTWARE</p>
          <h1><span>Breishman</span><span className="hero__name-middle">Fritzgeral</span><span className="hero__last">Avalos <i>Arias.</i></span></h1>
          <p className="hero__role">{profile.title}</p>
          <p className="hero__statement">Construyo experiencias digitales para <em>resolver problemas reales.</em></p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/cv"><Download size={16} /> Ver / guardar CV</Link>
            <Link className="button button--quiet" to="/?section=proyectos">Explorar proyectos <ArrowDown size={16} /></Link>
          </div>
          <div className="hero__links">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
            <a href={`mailto:${profile.email}`}><Mail size={16} /> Correo <ArrowUpRight size={13} /></a>
            <span><MapPin size={15} /> {profile.location}</span>
          </div>
        </div>
        <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.1 }} aria-label="Composición gráfica con iniciales BA">
          <div className="hero-art__grid" />
          <div className="hero-art__ring hero-art__ring--outer" /><div className="hero-art__ring hero-art__ring--inner" />
          <div className="hero-art__monogram"><span>B</span><i>A</i></div>
          <span className="hero-art__vertical">SOFTWARE · WEB · MOBILE</span>
          <span className="hero-art__index">01—03</span>
          <div className="hero-float hero-float--top"><Sparkles size={14} /><span>Curiosidad por construir</span></div>
          <div className="hero-float hero-float--bottom"><span className="hero-float__avatar">BA</span><span>En constante<br /><b>aprendizaje</b></span><i /></div>
          <div className="hero-art__corner">13°25' S<br />76°08' O</div>
        </motion.div>
        <div className="hero-bottomline"><span>01 / PORTAFOLIO PERSONAL</span><span>SCROLL PARA EXPLORAR ↓</span></div>
      </section>

      <Reveal className="intro-section section-wrap" id="sobre-mi">
        <div className="section-label"><span>01</span> PERFIL</div>
        <div className="intro-grid">
          <h2>Software con intención.<br /><span>Aprendizaje en movimiento.</span></h2>
          <div className="intro-copy"><p>{profile.profile}</p><p className="intro-location"><MapPin size={15} /> {profile.location}</p><Link className="text-link" to="/cv">Conoce mi trayectoria <ArrowRight size={16} /></Link></div>
        </div>
        <div className="intro-stamp"><span>BA</span><small>BUILD<br />WITH<br />PURPOSE</small></div>
      </Reveal>

      <Reveal className="projects-section section-wrap" id="proyectos">
        <div className="section-heading">
          <div><div className="section-label"><span>02</span> TRABAJO SELECCIONADO</div><h2>Proyectos que<br /><em>puedes explorar.</em></h2></div>
          <p>Tres ideas desarrolladas desde el código hasta una experiencia que se puede probar. Cada demo funciona de forma independiente, con datos ficticios en este navegador.</p>
        </div>
        <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
        <div className="project-footnote"><span className="live-dot" /> Las demostraciones son simulaciones locales. El código original aún no tiene enlaces públicos.</div>
      </Reveal>

      <Reveal className="skills-section section-wrap" id="habilidades">
        <div className="section-label"><span>03</span> HERRAMIENTAS Y TECNOLOGÍAS</div>
        <div className="skills-intro"><h2>Una caja de herramientas<br /><em>en constante evolución.</em></h2><p>Tecnologías utilizadas en mis proyectos y aprendizaje. Sin barras de porcentaje: cada herramienta tiene su contexto.</p></div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => <article className="skill-group" key={group.title}><span className="skill-group__index">0{index + 1}</span><h3>{group.title}</h3><div className="tag-row">{group.items.map((skill) => <span className="tag tag--skill" key={skill}>{skill}</span>)}</div></article>)}
        </div>
      </Reveal>

      <Reveal className="trajectory-section section-wrap" id="trayectoria">
        <div className="section-label"><span>04</span> CAMINO Y APRENDIZAJE</div>
        <div className="trajectory-grid">
          <div className="trajectory-heading"><h2>Una ruta que<br /><em>se construye.</em></h2><div className="education-card"><span className="education-card__icon">01</span><div><small>FORMACIÓN ACADÉMICA</small><h3>{profile.degree}</h3><p>{profile.university}</p></div></div><div className="cert-list"><small>FORMACIÓN COMPLEMENTARIA</small>{certifications.map((item) => <p key={item}><span>↗</span>{item}</p>)}</div></div>
          <div className="timeline">{experience.map((item, index) => <article className="timeline-item" key={item.title}><div className="timeline-marker"><span>0{index + 1}</span></div><div className="timeline-content"><div className="timeline-meta"><span>{item.date}</span><i /></div><h3>{item.title}</h3><p className="timeline-org">{item.organization}</p><p>{item.description}</p><small>{item.technologies}</small></div></article>)}</div>
        </div>
      </Reveal>

      <Reveal className="contact-section section-wrap" id="contacto">
        <div className="contact-panel"><div className="section-label"><span>05</span> SIGUIENTE CONVERSACIÓN</div><div className="contact-content"><div><h2>¿Construimos<br /><em>algo útil?</em></h2><p>Estoy abierto a aprender, colaborar y conversar sobre proyectos de software.</p><div className="contact-links"><a className="contact-link contact-link--main" href={`mailto:${profile.email}`}><span><small>ESCRÍBEME</small>{profile.email}</span><ArrowUpRight size={22} /></a><a className="contact-link" href={profile.github} target="_blank" rel="noreferrer"><span><small>CÓDIGO Y PROYECTOS</small>github.com/breishman20</span><ArrowUpRight size={20} /></a><a className="contact-link" href={`tel:${profile.phoneLink}`}><span><small>LLÁMAME</small>{profile.phone}</span><ArrowUpRight size={20} /></a></div></div><form className="contact-form" onSubmit={(event) => { event.preventDefault(); setContactMessage('Formulario validado. No se envió ni se guardó información; utiliza el correo para contactarme.') }}><p className="eyebrow">FORMULARIO DE CONTACTO</p><label>Tu nombre<input name="name" required maxLength={80} placeholder="Nombre" /></label><label>Tu correo<input name="email" type="email" required maxLength={120} placeholder="nombre@correo.com" /></label><label>Mensaje<textarea name="message" required minLength={8} maxLength={1000} rows={3} placeholder="¿Sobre qué te gustaría conversar?" /></label><button className="button button--primary" type="submit">Validar mensaje <ArrowUpRight size={15} /></button><p className="contact-form__status" role="status" aria-live="polite">{contactMessage}</p></form></div><p className="contact-note">No hay un servicio de envío conectado: el formulario solo valida en tu navegador y no conserva los datos.</p></div>
      </Reveal>
    </div>
  )
}