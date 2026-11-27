import type { Project } from '../types'

export const profile = {
  name: 'Breishman Fritzgeral Avalos Arias',
  shortName: 'Breishman Avalos',
  title: 'Estudiante de Ingeniería de Sistemas | Desarrollador de Software',
  location: 'Chincha, Ica, Perú',
  email: 'breishmanavalosarias@gmail.com',
  phone: '936 486 165',
  phoneLink: '+51936486165',
  github: 'https://github.com/breishman20',
  profile: 'Estudiante de Ingeniería de Sistemas con interés en el diseño, desarrollo e implementación de soluciones de software. Cuento con experiencia en el desarrollo de aplicaciones web y móviles, manejo de bases de datos y construcción de interfaces de usuario. Me interesa aprender nuevas tecnologías, resolver problemas mediante la programación y participar en proyectos que generen impacto.',
  statement: 'Ideas claras. Software útil. Aprendizaje continuo.',
  university: 'Universidad Privada San Juan Bautista (UPSJB)',
  degree: 'Ingeniería de Sistemas · Filial Chincha, Perú',
}

export const skillGroups = [
  { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'] },
  { title: 'Backend', items: ['PHP', 'Laravel', 'API REST'] },
  { title: 'Datos', items: ['MySQL', 'SQL Server'] },
  { title: 'Aplicaciones móviles', items: ['Kotlin', 'Jetpack Compose'] },
  { title: 'Herramientas', items: ['Git', 'GitHub', 'Android Studio', 'Visual Studio Code'] },
]

export const projects: Project[] = [
  {
    slug: 'app-coar',
    number: '01',
    name: 'APP COAR',
    kind: 'Aplicación móvil · Educación',
    tagline: 'Preparación que convierte el estudio en progreso visible.',
    summary: 'Plataforma educativa para estudiantes que se preparan para el proceso de admisión a los Colegios de Alto Rendimiento del Perú.',
    problem: 'Quienes se preparan para el proceso COAR necesitan organizar su estudio, practicar preguntas y conocer cómo avanzan en cada área.',
    objective: 'Reunir contenidos, prácticas y evaluaciones en una experiencia móvil que acompañe el aprendizaje y permita revisar resultados.',
    features: ['Áreas y temas de estudio', 'Preguntas con alternativas', 'Prácticas y simulacros', 'Resultados y seguimiento del progreso'],
    technologies: ['Kotlin', 'Jetpack Compose', 'PHP', 'MySQL', 'Retrofit', 'MVVM'],
    demoPath: '/demo/coar',
    accent: 'lime',
  },
  {
    slug: 'reportes-prueba',
    number: '02',
    name: 'Sistema de incidencias',
    kind: 'Aplicación web · Participación ciudadana',
    tagline: 'Cada reporte ubica un problema y ayuda a darle seguimiento.',
    summary: 'Sistema web para registrar incidencias locales, ubicarlas en un mapa y seguir su estado desde el reporte hasta su resolución.',
    problem: 'Los problemas urbanos pueden pasar desapercibidos cuando no existe una forma clara de registrarlos, ubicarlos y consultar su avance.',
    objective: 'Facilitar el reporte ciudadano y entregar a la gestión administrativa una vista organizada de categorías, ubicaciones y estados.',
    features: ['Registro y ubicación en mapa', 'Filtros por categoría y estado', 'Seguimiento de incidencias', 'Gestión administrativa de estados'],
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Leaflet', 'OpenStreetMap'],
    demoPath: '/demo/incidencias',
    accent: 'blue',
    award: '1.er lugar · Hackatón de Desarrollo Web UPSJB, 2026',
  },
  {
    slug: 'rockola-democratica',
    number: '03',
    name: 'Rockola Democrática',
    kind: 'Aplicación web · Música colaborativa',
    tagline: 'Una sala, una cola compartida y la música elegida entre todos.',
    summary: 'Aplicación colaborativa para crear salas, agregar canciones a una cola común y votar por lo que debería sonar a continuación.',
    problem: 'En reuniones y eventos, la selección musical suele depender de una sola persona y no refleja fácilmente las preferencias del grupo.',
    objective: 'Permitir que quienes participan propongan canciones y organicen la cola mediante votos, con una vista central de reproducción.',
    features: ['Sala local de demostración y participantes ficticios', 'Búsqueda de canciones y vistas previas de iTunes', 'Cola ordenada por votos', 'Reproducción de muestras con controles del navegador'],
    technologies: ['PHP', 'MySQL / MariaDB', 'JavaScript', 'Bootstrap', 'iTunes Search API (original)'],
    demoPath: '/demo/rockola',
    accent: 'violet',
  },
]

export const experience = [
  {
    date: 'Nov. 2026',
    title: 'Primer lugar · Hackatón de Desarrollo Web',
    organization: 'Universidad Privada San Juan Bautista · Filial Chincha',
    description: 'Desarrollo de una plataforma web para registrar y dar seguimiento a incidencias locales con mapa interactivo y gestión de roles.',
    technologies: 'PHP · MySQL · MVC',
  },
  {
    date: 'Nov. 2026 — presente',
    title: 'Desarrollo de software · APP COAR',
    organization: 'Proyecto educativo',
    description: 'Aplicación móvil para la preparación académica de postulantes, con módulos educativos, evaluaciones y seguimiento del progreso.',
    technologies: 'Kotlin · Jetpack Compose · API REST · MVVM',
  },
  {
    date: 'Abr. 2026 — Jul. 2026',
    title: 'Desarrollo web · Sistema de Gestión Agrícola QR',
    organization: 'Proyecto colaborativo · equipo de 4 integrantes',
    description: 'Solución web para identificar y gestionar lotes agrícolas mediante códigos QR.',
    technologies: 'Laravel · MVC',
  },
  {
    date: 'Feb. 2026 — Oct. 2026',
    title: 'Profesor de Matemáticas y Física',
    organization: 'Academia Rojas · Chincha',
    description: 'Clases presenciales y virtuales, fortaleciendo comunicación, enseñanza y adaptación a distintas necesidades de aprendizaje.',
    technologies: 'Matemáticas · Física · Enseñanza',
  },
]

export const certifications = [
  'Asistente de Desarrollo Web · UPSJB, 2026',
  'Programación con Inteligencia Artificial · Big School, 2025',
  'Algorítmica y Programación · EGG Corporation, 2023 (Programa de Becas)',
]