import { lazy, Suspense } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout'

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })))
const ProjectPage = lazy(() => import('./pages/ProjectPage').then((module) => ({ default: module.ProjectPage })))
const CvPage = lazy(() => import('./pages/CvPage').then((module) => ({ default: module.CvPage })))
const CoarDemoPage = lazy(() => import('./pages/CoarDemoPage').then((module) => ({ default: module.CoarDemoPage })))
const IncidentsDemoPage = lazy(() => import('./pages/IncidentsDemoPage').then((module) => ({ default: module.IncidentsDemoPage })))
const RockolaDemoPage = lazy(() => import('./pages/RockolaDemoPage').then((module) => ({ default: module.RockolaDemoPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })))

export function App() {
  return (
    <HashRouter>
      <Suspense fallback={<div className="route-loading" role="status">Cargando vista…</div>}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="proyectos/:slug" element={<ProjectPage />} />
            <Route path="cv" element={<CvPage />} />
            <Route path="demo/coar" element={<CoarDemoPage />} />
            <Route path="demo/incidencias" element={<IncidentsDemoPage />} />
            <Route path="demo/rockola" element={<RockolaDemoPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </HashRouter>
  )
}