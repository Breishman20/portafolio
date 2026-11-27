import { ArrowLeft, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'

export function DemoHeader({ number, title, description, onReset }: { number: string; title: string; description: string; onReset: () => void }) {
  return (
    <header className="demo-heading">
      <div>
        <Link className="back-link" to={`/proyectos/${number === '01' ? 'app-coar' : number === '02' ? 'reportes-prueba' : 'rockola-democratica'}`}><ArrowLeft size={15} /> Ficha del proyecto</Link>
        <p className="eyebrow">DEMO INTERACTIVA · {number} / 03</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <button className="button button--outline button--small" onClick={onReset}><RotateCcw size={14} /> Restaurar demo</button>
    </header>
  )
}