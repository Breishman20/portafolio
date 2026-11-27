import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <section className="not-found"><p className="eyebrow">404 · RUTA NO ENCONTRADA</p><h1>Esta página<br /><em>no está aquí.</em></h1><Link className="button button--primary" to="/">Volver al inicio</Link></section>
}