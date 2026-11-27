import { Info } from 'lucide-react'

export function DemoNote() {
  return (
    <p className="demo-note">
      <Info size={15} aria-hidden="true" />
      <span>Modo demostración: los datos son ficticios y los cambios se guardan únicamente en este navegador</span>
    </p>
  )
}