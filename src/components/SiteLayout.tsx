import { useEffect, useState } from 'react'
import { ArrowUpRight, Github, Menu, X } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { profile } from '../data/portfolio'

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const { pathname } = useLocation()
  const closeMenu = () => setMenuOpen(false)
  const homeSection = (section: string) => `/?section=${section}`

  useEffect(() => {
    if (pathname !== '/') window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('')
      return
    }
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-20% 0px -65% 0px' })
    const sections = ['sobre-mi', 'proyectos', 'trayectoria', 'contacto']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [pathname])

  function skipToContent() {
    document.getElementById('contenido')?.focus()
  }

  function scrollToTop() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <>
      <button className="skip-link" type="button" onClick={skipToContent}>Saltar al contenido</button>
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="wordmark" to="/" onClick={closeMenu} aria-label="Breishman Avalos, inicio">
            <span className="wordmark__symbol">b<span>.</span></span>
            <span className="wordmark__name">BREISHMAN<br /><small>AVALOS ARIAS</small></span>
          </Link>
          <button className="menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="Navegación principal">
            <Link className={activeSection === 'sobre-mi' ? 'is-active' : ''} aria-current={activeSection === 'sobre-mi' ? 'location' : undefined} to={homeSection('sobre-mi')} onClick={closeMenu}>Sobre mí</Link>
            <Link className={activeSection === 'proyectos' ? 'is-active' : ''} aria-current={activeSection === 'proyectos' ? 'location' : undefined} to={homeSection('proyectos')} onClick={closeMenu}>Proyectos <span className="nav-count">03</span></Link>
            <Link className={activeSection === 'trayectoria' ? 'is-active' : ''} aria-current={activeSection === 'trayectoria' ? 'location' : undefined} to={homeSection('trayectoria')} onClick={closeMenu}>Trayectoria</Link>
            <Link className={`nav-contact ${activeSection === 'contacto' ? 'is-active' : ''}`} aria-current={activeSection === 'contacto' ? 'location' : undefined} to={homeSection('contacto')} onClick={closeMenu}>Hablemos <ArrowUpRight size={15} /></Link>
          </nav>
          <div className="header-social"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub de Breishman Avalos"><Github size={17} /></a><span>CHINCHA, PE</span></div>
        </div>
      </header>
      <main id="contenido" tabIndex={-1}><Outlet /></main>
      <footer className="site-footer">
        <Link className="wordmark wordmark--footer" to="/">
          <span className="wordmark__symbol">b<span>.</span></span>
          <span className="wordmark__name">BREISHMAN<br /><small>AVALOS ARIAS</small></span>
        </Link>
        <p>Hecho con intención en Chincha, Perú.<br /><span>© {new Date().getFullYear()} · Portafolio personal</span></p>
        <button className="footer-top" type="button" onClick={scrollToTop}>Volver arriba ↑</button>
      </footer>
    </>
  )
}