import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { CircleMarker, MapContainer, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { Activity, AlertTriangle, ArrowUpRight, CheckCircle2, ChevronDown, ClipboardList, MapPin, Plus, RotateCcw, ShieldCheck, X } from 'lucide-react'
import categoriesData from '../data/incidencias/categories.json'
import statusesData from '../data/incidencias/statuses.json'
import type { Incident } from '../types'
import { addIncident, changeIncidentStatus } from '../services/demoRules'
import { getIncidents, resetIncidents, saveIncidents } from '../services/incidenciasDemoService'
import { DemoHeader } from '../components/DemoHeader'
import { DemoNote } from '../components/DemoNote'

const categories = categoriesData
const statuses = statusesData
const center: [number, number] = [-13.409, -76.133]

export function IncidentsDemoPage() {
  const [incidents, setIncidents] = useState<Incident[]>(() => getIncidents())
  const [statusFilter, setStatusFilter] = useState('Todas')
  const [categoryFilter, setCategoryFilter] = useState('Todas')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [adminMode, setAdminMode] = useState(false)
  const [notice, setNotice] = useState('')
  const [draftLocation, setDraftLocation] = useState<[number, number]>(center)
  const selectedIncident = incidents.find((incident) => incident.id === selectedId) ?? null

  const filteredIncidents = useMemo(() => incidents.filter((incident) =>
    (statusFilter === 'Todas' || incident.status === statusFilter) &&
    (categoryFilter === 'Todas' || incident.category === categoryFilter),
  ), [incidents, statusFilter, categoryFilter])

  function updateIncidents(next: Incident[]) {
    setIncidents(next)
    saveIncidents(next)
  }

  function restoreDemo() {
    if (!window.confirm('¿Restaurar las incidencias ficticias iniciales?')) return
    setIncidents(resetIncidents())
    setSelectedId(null)
    setNotice('Datos de demostración restaurados.')
  }

  function submitIncident(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const title = String(formData.get('title') ?? '').trim()
    const category = String(formData.get('category') ?? '')
    const description = String(formData.get('description') ?? '').trim()
    const incident: Incident = {
      id: `INC-${Date.now()}`,
      title,
      category,
      description,
      latitude: draftLocation[0],
      longitude: draftLocation[1],
      status: 'Pendiente',
      reporter: 'Visitante de demostración',
      createdAt: new Date().toISOString(),
    }
    updateIncidents(addIncident(incidents, incident))
    setSelectedId(incident.id)
    setIsFormOpen(false)
    setNotice('Incidencia ficticia agregada en este navegador.')
    event.currentTarget.reset()
  }

  function updateStatus(id: string, status: string) {
    updateIncidents(changeIncidentStatus(incidents, id, status))
    setNotice('Estado actualizado localmente.')
  }

  function deleteSelected() {
    if (!selectedIncident || !window.confirm('¿Eliminar esta incidencia de la demo local?')) return
    updateIncidents(incidents.filter((incident) => incident.id !== selectedIncident.id))
    setSelectedId(null)
    setNotice('Incidencia ficticia eliminada.')
  }

  const pendingCount = incidents.filter((item) => item.status === 'Pendiente').length
  const inProgressCount = incidents.filter((item) => item.status === 'En proceso').length
  const resolvedCount = incidents.filter((item) => item.status === 'Resuelto').length

  return (
    <div className="demo-page demo-page--incidents page-shell">
      <DemoHeader number="02" title="Panel de incidencias" description="Registro, ubicación y seguimiento de reportes urbanos ficticios." onReset={restoreDemo} />
      <DemoNote />
      <div className="incident-demo">
        <div className="incident-topbar"><div className="incident-brand"><span className="incident-brand__mark">r.</span><div>REPORTES<span>GESTIÓN CIUDADANA · DEMO</span></div></div><div className="incident-topbar__actions"><span className="online-badge"><i /> SISTEMA DE PRUEBA</span><button className={`button button--small ${adminMode ? 'button--admin-active' : 'button--outline'}`} onClick={() => setAdminMode(!adminMode)}><ShieldCheck size={14} /> {adminMode ? 'Modo admin activo' : 'Modo admin demo'}</button></div></div>
        <div className="incident-welcome"><div><p className="eyebrow">PANEL DE CONTROL / CHINCHA</p><h2>Incidencias locales<span>.</span></h2><p>Una vista de ejemplo para reportar y dar seguimiento a problemas del entorno.</p></div><button className="button button--dark" onClick={() => setIsFormOpen(true)}><Plus size={16} /> Nueva incidencia</button></div>
        <div className="incident-stats"><article><span className="stat-icon stat-icon--yellow"><AlertTriangle size={17} /></span><small>PENDIENTES</small><strong>{String(pendingCount).padStart(2, '0')}</strong><span>Por revisar</span></article><article><span className="stat-icon stat-icon--blue"><Activity size={17} /></span><small>EN PROCESO</small><strong>{String(inProgressCount).padStart(2, '0')}</strong><span>En seguimiento</span></article><article><span className="stat-icon stat-icon--green"><CheckCircle2 size={17} /></span><small>RESUELTAS</small><strong>{String(resolvedCount).padStart(2, '0')}</strong><span>Atendidas</span></article><article><span className="stat-icon stat-icon--neutral"><ClipboardList size={17} /></span><small>TOTAL REPORTES</small><strong>{String(incidents.length).padStart(2, '0')}</strong><span>En esta demostración</span></article></div>
        <div className="incident-workspace">
          <section className="incident-map-panel"><div className="panel-heading"><div><p className="eyebrow">VISTA GEOGRÁFICA</p><h3>Mapa de reportes</h3></div><button className="icon-button" aria-label="Restaurar vista del mapa" onClick={() => setSelectedId(null)}><RotateCcw size={15} /></button></div><div className="leaflet-map"><MapContainer center={center} zoom={14} scrollWheelZoom={false} zoomControl={true}>
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <MapClickPicker enabled onPick={(point) => { setDraftLocation(point); setNotice(`Punto de prueba seleccionado: ${point[0]}, ${point[1]}`) }} />
            <FocusOnIncident incident={selectedIncident} />
            {filteredIncidents.map((incident) => <CircleMarker key={incident.id} center={[incident.latitude, incident.longitude]} radius={selectedId === incident.id ? 10 : 7} pathOptions={{ color: statusColor(incident.status), fillColor: statusColor(incident.status), fillOpacity: 0.85, weight: 2 }} eventHandlers={{ click: () => setSelectedId(incident.id) }}><Popup><strong>{incident.title}</strong><br />{incident.category} · {incident.status}</Popup></CircleMarker>)}
          </MapContainer></div><div className="map-caption"><span><i className="legend-dot legend-dot--pending" />Pendiente</span><span><i className="legend-dot legend-dot--progress" />En proceso</span><span><i className="legend-dot legend-dot--resolved" />Resuelto</span></div><p className="map-disclaimer"><MapPin size={13} /> Ubicaciones simuladas alrededor de Chincha. Mapa base de OpenStreetMap.</p></section>
          <section className="incident-list-panel"><div className="panel-heading"><div><p className="eyebrow">GESTIÓN DE REPORTES</p><h3>Incidencias <span>{filteredIncidents.length}</span></h3></div><button className="icon-button" aria-label="Crear incidencia" onClick={() => setIsFormOpen(true)}><Plus size={17} /></button></div>
            <div className="incident-filters"><label><span>Estado</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option>Todas</option>{statuses.map((status) => <option key={status.id}>{status.id}</option>)}</select><ChevronDown size={13} /></label><label><span>Categoría</span><select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}><option>Todas</option>{categories.map((category) => <option key={category.id}>{category.name}</option>)}</select><ChevronDown size={13} /></label></div>
            <div className="incident-list">{filteredIncidents.map((incident) => <button key={incident.id} className={`incident-row ${selectedId === incident.id ? 'incident-row--selected' : ''}`} onClick={() => setSelectedId(incident.id)}><span className={`incident-row__icon incident-row__icon--${incident.status === 'Pendiente' ? 'pending' : incident.status === 'En proceso' ? 'progress' : 'resolved'}`}>{categories.find((category) => category.name === incident.category)?.icon ?? '•'}</span><span className="incident-row__copy"><strong>{incident.title}</strong><small>{incident.category} · {incident.id}</small><span className={`status-pill status-pill--${statusClass(incident.status)}`}>{incident.status}</span></span><ArrowUpRight size={15} /></button>)}{filteredIncidents.length === 0 && <div className="empty-state">No hay incidencias con estos filtros.</div>}</div>
          </section>
        </div>
        <div className="incident-lower-grid"><section className="incident-detail-panel"><div className="panel-heading"><div><p className="eyebrow">FICHA DEL REPORTE</p><h3>{selectedIncident ? selectedIncident.id : 'Selecciona un punto'}</h3></div>{selectedIncident && <span className={`status-pill status-pill--${statusClass(selectedIncident.status)}`}>{selectedIncident.status}</span>}</div>{selectedIncident ? <div className="selected-incident"><h4>{selectedIncident.title}</h4><p>{selectedIncident.description}</p><div className="incident-meta-grid"><span><small>CATEGORÍA</small>{selectedIncident.category}</span><span><small>REPORTÓ</small>{selectedIncident.reporter}</span><span><small>UBICACIÓN</small>{selectedIncident.latitude.toFixed(4)}, {selectedIncident.longitude.toFixed(4)}</span></div>{adminMode && <div className="admin-actions"><label>Actualizar estado<select value={selectedIncident.status} onChange={(event) => updateStatus(selectedIncident.id, event.target.value)}>{statuses.map((status) => <option key={status.id}>{status.id}</option>)}</select></label><button className="delete-button" onClick={deleteSelected}><X size={14} /> Eliminar</button></div>}</div> : <p className="empty-copy">Selecciona una incidencia en el mapa o en el listado para consultar su información y seguimiento.</p>}</section><aside className="admin-hint"><span className="admin-hint__icon"><ShieldCheck size={18} /></span><div><strong>Panel administrativo</strong><p>Activa el modo admin de demostración para cambiar estados y eliminar reportes ficticios. No hay autenticación real.</p><button onClick={() => setAdminMode(!adminMode)}>{adminMode ? 'Desactivar modo admin' : 'Probar acciones admin'} <ArrowUpRight size={13} /></button></div></aside></div>
        {notice && <p className="toast-message" role="status">{notice}<button aria-label="Cerrar aviso" onClick={() => setNotice('')}><X size={14} /></button></p>}
      </div>

      {isFormOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsFormOpen(false) }}><section className="incident-modal" role="dialog" aria-modal="true" aria-labelledby="incident-form-title"><div className="modal-heading"><div><p className="eyebrow">NUEVO REPORTE · SOLO DEMO</p><h2 id="incident-form-title">Registrar incidencia</h2></div><button className="icon-button" aria-label="Cerrar formulario" onClick={() => setIsFormOpen(false)}><X size={18} /></button></div><form onSubmit={submitIncident}><label>Título<input name="title" required maxLength={120} placeholder="Ej. Señal de tránsito dañada" /></label><label>Categoría<select name="category" required defaultValue=""><option value="" disabled>Selecciona una categoría</option>{categories.map((category) => <option key={category.id}>{category.name}</option>)}</select></label><label>Descripción<textarea name="description" required minLength={8} maxLength={500} rows={3} placeholder="Describe el problema de forma breve" /></label><div className="location-inputs"><label>Latitud<input type="number" value={draftLocation[0]} step="0.0001" min="-90" max="90" onChange={(event) => setDraftLocation([Number(event.target.value), draftLocation[1]])} required /></label><label>Longitud<input type="number" value={draftLocation[1]} step="0.0001" min="-180" max="180" onChange={(event) => setDraftLocation([draftLocation[0], Number(event.target.value)])} required /></label></div><p className="form-hint"><MapPin size={13} /> Selecciona un punto en el mapa antes de abrir el formulario o ajusta las coordenadas.</p><button className="button button--dark button--full" type="submit"><Plus size={16} /> Guardar incidencia ficticia</button></form></section></div>}
    </div>
  )
}

function MapClickPicker({ enabled, onPick }: { enabled: boolean; onPick: (point: [number, number]) => void }) {
  useMapEvents({ click(event) { if (enabled) onPick([Number(event.latlng.lat.toFixed(4)), Number(event.latlng.lng.toFixed(4))]) } })
  return null
}

function FocusOnIncident({ incident }: { incident: Incident | null }) {
  const map = useMap()
  useEffect(() => {
    if (incident) map.flyTo([incident.latitude, incident.longitude], Math.max(map.getZoom(), 15), { duration: 0.5 })
  }, [incident, map])
  return null
}

function statusColor(status: string) {
  if (status === 'Pendiente') return '#d28a2e'
  if (status === 'En proceso') return '#5b7cce'
  return '#57917c'
}

function statusClass(status: string) {
  return status === 'Pendiente' ? 'pending' : status === 'En proceso' ? 'progress' : 'resolved'
}