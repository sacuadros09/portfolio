# Roadmap

Estados: pendiente · en curso · en revisión · aprobada. Criterios detallados en `REQUIREMENTS.md`.

| Fase | Trabajo | Puerta de aprobación | Estado |
|---|---|---|---|
| 0 | Git local, documentación, toolchain | Revisión de documentos y arquitectura | **Aprobada** (2026-12-14) |
| 1 | Scaffold mínimo de Next.js y comprobaciones | dev/build/lint/tipos verificados | **Aprobada** (2026-12-14) |
| 2 | Prototipo Fragmented Identity | Firma visual aprobada o simplificada | Pendiente |
| 3 | Tokens, logo, shell bilingüe, temas, navbar | Sistema visual y navegación | Pendiente |
| 4 | Hero completo con la escena | Visual y rendimiento | Pendiente |
| 5 | Línea de tiempo de experiencia | Privacidad y contenido | Pendiente |
| 6 | Proyectos, modales y casos de estudio | Solo contenido autorizado | Pendiente |
| 7 | Tech Stack, About, Contact | Contenido, bilingüe y visual | Pendiente |
| 8 | Transiciones, efectos, Easter eggs, modo claro | Sin regresiones | Pendiente |
| 9 | Pruebas, SEO, build y auditorías | Aprobación de lanzamiento | Pendiente |
| 10 | Despliegue en Vercel | Producción verificada | Pendiente |
| 11 | Asistente de IA (posterior) | Decisión explícita y plan de coste/privacidad | Aplazada |

## Resultados de la fase 1 (2026-12-14)

| Comprobación | Resultado |
|---|---|
| `npm ci` | Correcto, con la advertencia de ESLint descrita en `ARCHITECTURE.md` |
| `npm run lint` | Sin errores |
| `npm run typecheck` | Sin errores |
| `npm test` | 3 de 3 pruebas |
| `npm run build` | Correcto; `/en` y `/es` estáticas |
| `npm run dev` y `next start` | `/` redirige (307), `/en` y `/es` 200, `/fr` 404 |
| `npm audit` | 0 vulnerabilidades |

Comprobado por HTTP; sin revisión visual en navegador ni en móvil.

### Pendientes que deja la fase

- Página 404 localizada (hoy es la de Next.js, en inglés): fase 3.
- Selector de idioma que guarde la cookie `NEXT_LOCALE`: fase 3.
- Textos provisionales de la página y los metadatos: fases 3 y 4.
- Cerrar la advertencia de ESLint cuando los plugins admitan la versión 10.
- Telemetría de Next.js desactivada en este equipo; en Vercel, definir `NEXT_TELEMETRY_DISABLED=1`: fase 10.
- Confirmar que las reglas con `paths` se cargan en una sesión nueva (`/memory`).

## Decisiones aprobadas (fase 0)

- Variantes accesibles de color para el modo claro.
- Contenido del hero visible de inmediato, con animaciones de entrada ligeras.
- Experiencia ordenada por fecha de inicio, la más reciente primero.
- Vitest en la fase 1 y Playwright en la fase 3.
- Rutas `/en` y `/es`, con inglés por defecto.
- Se conserva el historial de Git mientras no contenga información sensible; auditar antes de hacerlo público.
- Rendimiento medido en laboratorio, sin analítica por ahora.

## Decisiones abiertas

| Decisión | Propuesta | Necesaria antes de |
|---|---|---|
| Foto de referencia para la escultura | Colocarla en `private/` | Fase 2 |
| Tema inicial | Oscuro, aunque el sistema pida claro | Fase 3 |
| Textos bilingües y URLs de GitHub/LinkedIn | — | Fase 4 |
| CV vigente y variantes públicas EN/ES | Revisar datos de contacto y metadatos | Fases 4–5 |
| Mencionar "Top 3%" | Omitir hasta tener evidencia y aprobación | Fase 5 |
| Proyectos publicables y sus enlaces | — | Fase 6 |
| Nombre del repositorio remoto | `portfolio` | Fase 10 |

## Riesgos

| Área | Riesgo | Mitigación |
|---|---|---|
| Técnico | El busto a partir de una sola foto puede no parecerse | Probar silueta y profundidad pronto; aceptar abstracción o simplificar |
| Técnico | React Three Fiber o alguna herramienta no soporta aún React/Node 26 | Revisar `peerDependencies` antes de instalar |
| Rendimiento | Transparencias, refracción y postprocesado hunden los FPS en móvil | Materiales sin transmisión física, instancing, límite de DPR |
| Rendimiento | Three.js pesa en la carga inicial | Carga diferida y póster |
| Rendimiento | La intro animada retrasa el LCP | Texto visible desde el primer render |
| Accesibilidad | Contraste insuficiente sobre cristal o en modo claro | Medir el fondo compuesto; tokens propios por tema |
| Accesibilidad | Movimiento continuo molesto o mareante | Pausa visible y movimiento reducido |
| Privacidad | La experiencia revela detalles confidenciales | Solo descripciones de alto nivel aprobadas |
| Privacidad | La foto, el CV o sus metadatos quedan en el historial | `private/` ignorado; limpiar metadatos; auditar antes de publicar |
| Privacidad | El sitio publica datos personales de más | Solo contactos aprobados |
| Implementación | Sección de proyectos escasa (todos en desarrollo o planeados) | Mostrar el estado real; Bento cuando haya contenido |
| Implementación | El prototipo 3D consume demasiado tiempo | Presupuesto de iteraciones acordado y salida 2D aceptable |
| Implementación | El bilingüismo duplica el trabajo de contenido | Diccionarios tipados desde la fase 3 |
| Implementación | Sin remoto no hay copia de seguridad | Respaldar la carpeta o autorizar un remoto privado |
| Despliegue | El plan gratuito de Vercel es para uso no comercial y tiene límites | Revisar condiciones en la fase 10 |
