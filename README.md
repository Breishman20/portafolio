# Portafolio de Breishman Avalos

CV web y portafolio interactivo de Breishman Fritzgeral Avalos Arias. Incluye demostraciones independientes de APP COAR, el sistema de incidencias y Rockola Democrática.

## Requisitos

- Node.js 20 o superior (probado con Node.js 24).
- npm.
- Navegador moderno.

## Instalar y ejecutar

Abre PowerShell en `C:\cv\portafolio` (o en la raíz del repositorio que publiques) y ejecuta:

```powershell
npm install
npm run dev
```

Vite mostrará la dirección local para abrir el sitio. Para detenerlo, cierra el proceso en la terminal.

## Pruebas y producción

```powershell
npm test
npm run build
npm run preview
```

La compilación de producción queda en `dist/`. No se requieren variables de entorno, credenciales, PHP, MySQL ni un servicio backend.

## Demostraciones y privacidad

- Cada proyecto usa datos ficticios en JSON y un servicio de almacenamiento aislado.
- Las interacciones se guardan en claves independientes de `localStorage` de ese navegador. No se comparten entre visitantes ni dispositivos.
- Cada demo tiene su propio control para restaurar los datos iniciales.
- COAR permite seleccionar temas, resolver preguntas de muestra, obtener una calificación simulada y conservar el historial local.
- Incidencias simula registro, consulta, filtros y operaciones administrativas; sus ubicaciones son ficticias.
- Rockola usa un catálogo inventado; añadir temas, votar y avanzar la cola solo simula el flujo. No consulta iTunes, no reproduce audio y no comparte una sala en tiempo real.
- El formulario de contacto solo valida lo escrito. No envía ni almacena mensajes.
- El mapa de incidencias usa Leaflet y teselas públicas de OpenStreetMap. Las teselas requieren conexión a Internet y se atribuyen en el mapa; no necesitan clave privada.

Los datos de muestra reflejan la forma de los modelos/esquemas de los proyectos originales, pero no importan filas, credenciales ni datos de sus bases locales.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub bajo tu cuenta `breishman20`; el nombre aún no está definido, por eso no hay una URL de repositorio codificada en el proyecto.
2. Sube el contenido de esta carpeta al repositorio (no es necesario subir `node_modules/` ni `dist/`).
3. En GitHub, habilita Pages con **GitHub Actions** como origen. El workflow `.github/workflows/deploy.yml` compila y publica `dist/` en cada `push` a `main`.
4. GitHub mostrará la URL real del sitio en la sección **Settings → Pages** cuando termine el primer despliegue.

La aplicación usa `HashRouter`, por lo que las páginas internas funcionan en hosting estático sin reglas de reescritura.

## Publicar en Vercel

1. Importa el repositorio que creaste en GitHub; no hay una URL preconfigurada.
2. Vercel detectará Vite. La configuración incluida también define `npm run build` y `dist/` como carpeta de salida.
3. Publica el proyecto. No se necesitan variables de entorno.

## Contenido del CV

La información profesional está centralizada en `src/data/portfolio.ts`. La vista **Ver / guardar CV** ofrece un diseño imprimible: elige **Imprimir / guardar como PDF** y luego **Guardar como PDF** en el diálogo del navegador.

## Estructura principal

```text
src/
├── components/       # Navegación y componentes compartidos
├── data/             # Perfil, proyectos y datos ficticios JSON
├── pages/            # Portafolio, CV y demos independientes
├── services/         # Persistencia local y reglas de demostración
└── styles.css        # Sistema visual responsive y estilos de impresión
```

No se han creado enlaces públicos a los proyectos originales ni al repositorio: se añadirán cuando existan.