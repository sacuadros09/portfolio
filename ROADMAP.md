# Roadmap

Estados: pendiente · en curso · en revisión · aprobada provisionalmente · aprobada. Criterios detallados en `REQUIREMENTS.md`.

| Fase | Trabajo | Puerta de aprobación | Estado |
|---|---|---|---|
| 0 | Git local, documentación, toolchain | Revisión de documentos y arquitectura | **Aprobada** (2026-12-14) |
| 1 | Scaffold mínimo de Next.js y comprobaciones | dev/build/lint/tipos verificados | **Aprobada** (2026-12-14) |
| 2 | Prototipo Fragmented Identity | Firma visual aprobada o simplificada | **Aprobada provisionalmente** (2026-12-14) |
| 3 | Tokens, logo, shell bilingüe, temas, navbar | Sistema visual y navegación | **Aprobada** (2026-12-14) |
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

## Resultados de la fase 2 (2026-12-14)

Prototipo en `/lab/fragmented-identity`.

**Versiones:** v1 (relieve low-poly) y v2 (escultura procedural) rechazadas en la revisión visual. La **v3** sigue la referencia aprobada `private/glass-reference.png`: híbrido 2.5D con 45 fragmentos recortados de la imagen y animados por capas, en WebGL directo. Se descartó el 3D en tiempo real porque no alcanzaba los reflejos de la referencia. Copias de v1 y v2 en `private/`.

Laboratorio: build de producción local, Chrome con ventana, Intel UHD Graphics (integrada), pantalla de 144 Hz (tope de la medida), sin limitar red. Dos rondas; v2 medida el mismo día.

| Medida | v2 | v3 |
|---|---|---|
| FPS en ensamblaje, 1440×900, DPR 1,5 | 119 | 135–140 |
| FPS en ensamblaje, 1920×1080, DPR 1,75 | 90 | 131–135 |
| FPS en ensamblaje, móvil emulado (390 px, CPU 4×) | 92 | 137–139 |
| FPS en reposo | 95–140 | 140–144 |
| Primer dibujo, escritorio / CPU 4× | ~1 s / ~3,3 s | 0,4–1,5 s / ~1,2 s |
| TBT | 0,2–1,9 s | 0–0,23 s |
| JavaScript de la ruta (comprimido) | 384 KB | 143 KB (`/en`: 134 KB) |

- El propietario aprobó provisionalmente la v3, la arquitectura híbrida, la referencia (generada con IA) y la publicación de sus derivados.
- Una llamada de dibujo; atlas WebP de 68 KB; imagen estática de 65 KB para movimiento reducido o sin WebGL.
- Sin dibujo fuera de vista, con la pestaña oculta, en pausa ni con movimiento reducido.
- Sin probar: móvil físico, Safari, Firefox, Lighthouse y lector de pantalla.

### Pendientes de la fase

- **Móvil físico:** rendimiento, tacto y encuadre.
- **Navegadores:** Safari y Firefox; además Lighthouse y lector de pantalla.
- **Revisión visual final** con el portafolio completo, incluido el movimiento.
- La referencia mide 1122×1402 y se amplía algo en pantallas grandes: conviene una versión al doble de resolución.

## Resultados de la fase 3 (2026-12-14)

| Comprobación | Resultado |
|---|---|
| `npm run lint` y `npm run typecheck` | Sin errores ni avisos |
| `npm test` | 23 de 23 (incluye contraste de ambos temas) |
| `npm run test:e2e` | 76 pasan y 5 se omiten (casos solo de móvil o de escritorio): Chromium, Firefox y Pixel 7 emulado |
| `npm run build` | Correcto; `/en`, `/es` e `/icon` estáticos; los laboratorios responden 404 |
| `npm audit` | 0 vulnerabilidades |
| `/en` en build de producción local | JavaScript 180 KB comprimido (antes 134 KB), fuentes 91 KB, CSS 7 KB, CLS 0 |

Revisión visual por capturas en anchos de 320 a 1920 px; no de cada combinación de ancho, idioma y tema.

### Aprobado por el propietario

- Tipografías, paleta y sistema de diseño.
- Temas oscuro y claro, con oscuro por defecto.
- Logo **A · Filo** como marca **provisional**; el propietario lo sustituirá por su logo original.
- Barra de cristal algo más translúcida, sin perder contraste.

### Limitaciones de accesibilidad y navegadores

- **Safari/WebKit:** sin probar. El WebKit de Playwright no arranca en este equipo porque el control de aplicaciones de Windows bloquea sus bibliotecas sin firma; las pruebas lo incluyen en Linux o con `E2E_WEBKIT=1`.
- **Móvil físico y táctil real:** sin probar; solo emulado.
- **Lector de pantalla:** sin probar. axe detecta solo una parte de los problemas.
- **Zoom del navegador, contraste alto de Windows y Lighthouse:** sin probar. El reflujo se comprobó a 320 px.
- **Orden de tabulación:** la prueba automática no cubre móvil ni WebKit.
- **Sin JavaScript:** por debajo de 1024 px el menú no se abre, así que la barra no ofrece los enlaces de sección; el contenido se recorre con scroll.
- **Desenfoque:** en la prueba con Firefox sin ventana no se llegó a pintar. El contraste de la barra no depende de él.
- **Favicon:** solo SVG; las versiones antiguas de Safari no lo muestran y no hay `apple-touch-icon`.
- **Turbopack:** el servidor de desarrollo se cerró una vez con un fallo interno (`task is missing in memory or persistent storage`); se resolvió borrando `.next/dev`.

### Pendientes que deja la fase

- Sustituir la marca provisional cuando el propietario entregue su logo.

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
| Logo personal definitivo | El original del propietario, en lugar de A · Filo | Fase 9 |
| Fondo de la escultura en tema claro | Mantener un escenario oscuro en el hero | Fase 4 |
| Textos bilingües y URLs de GitHub/LinkedIn | — | Fase 4 |
| CV vigente y variantes públicas EN/ES | Revisar datos de contacto y metadatos | Fases 4–5 |
| Mencionar "Top 3%" | Omitir hasta tener evidencia y aprobación | Fase 5 |
| Proyectos publicables y sus enlaces | — | Fase 6 |
| Nombre del repositorio remoto | `portfolio` | Fase 10 |

## Riesgos

| Área | Riesgo | Mitigación |
|---|---|---|
| Técnico | La escultura no convence dentro del portafolio completo | Revisión visual final pendiente; versiones anteriores respaldadas |
| Técnico | Alguna herramienta no soporta aún React/Node 26 | Revisar `peerDependencies` antes de instalar |
| Rendimiento | La escena baja de FPS en móviles modestos | Una llamada de dibujo, límite de DPR e imagen estática |
| Rendimiento | La intro animada retrasa el LCP | Texto visible desde el primer render |
| Accesibilidad | Contraste insuficiente sobre cristal o en modo claro | Medir el fondo compuesto; tokens propios por tema |
| Visual | La escultura usa mezcla aditiva y solo funciona sobre fondo oscuro | En la fase 4, escenario oscuro para el hero en ambos temas |
| Accesibilidad | Movimiento continuo molesto o mareante | Pausa visible y movimiento reducido |
| Privacidad | La experiencia revela detalles confidenciales | Solo descripciones de alto nivel aprobadas |
| Privacidad | La foto, el CV o sus metadatos quedan en el historial | `private/` ignorado; limpiar metadatos; auditar antes de publicar |
| Privacidad | El sitio publica datos personales de más | Solo contactos aprobados |
| Implementación | Sección de proyectos escasa (todos en desarrollo o planeados) | Mostrar el estado real; Bento cuando haya contenido |
| Implementación | El prototipo 3D consume demasiado tiempo | Presupuesto de iteraciones acordado y salida 2D aceptable |
| Implementación | El bilingüismo duplica el trabajo de contenido | Diccionarios tipados desde la fase 3 |
| Implementación | Sin remoto no hay copia de seguridad | Respaldar la carpeta o autorizar un remoto privado |
| Despliegue | El plan gratuito de Vercel es para uso no comercial y tiene límites | Revisar condiciones en la fase 10 |
