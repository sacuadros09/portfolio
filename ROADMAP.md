# Roadmap

Estados: pendiente · en curso · en revisión · aprobada provisionalmente · aprobada. Criterios detallados en `REQUIREMENTS.md`.

| Fase | Trabajo | Puerta de aprobación | Estado |
|---|---|---|---|
| 0 | Git local, documentación, toolchain | Revisión de documentos y arquitectura | **Aprobada** (2026-12-14) |
| 1 | Scaffold mínimo de Next.js y comprobaciones | dev/build/lint/tipos verificados | **Aprobada** (2026-12-14) |
| 2 | Prototipo Fragmented Identity | Firma visual aprobada o simplificada | **Aprobada provisionalmente** (2026-12-14) |
| 3 | Tokens, logo, shell bilingüe, temas, navbar | Sistema visual y navegación | **Aprobada** (2026-12-14) |
| 4 | Hero completo con la escena | Visual y rendimiento | **Aprobada provisionalmente** (2026-12-14) |
| 5 | Línea de tiempo de experiencia | Privacidad y contenido | **Aprobada provisionalmente** (2026-12-14) |
| 6 | Proyectos, modales y casos de estudio | Solo contenido autorizado | **Aprobada provisionalmente** (2026-12-14) |
| 7 | Tech Stack, About, Contact | Contenido, bilingüe y visual | **Aprobada provisionalmente** (2026-12-14) |
| 8 | Transiciones, efectos, Easter eggs, modo claro | Sin regresiones | **Aprobada provisionalmente** (2026-12-14) |
| 9 | Pruebas, SEO, build y auditorías | Aprobación de lanzamiento | **Completada y aprobada** (2026-12-15), con limitaciones documentadas |
| 10 | Despliegue en Vercel | Producción verificada | **Completada** (2026-12-16): repositorio público, producción validada y seguridad de GitHub activada |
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

## Resultados de la fase 4 (2026-12-14)

Hero en `/en` y `/es`; "Ver proyectos" es su único CTA; vista en `/lab/hero`.

### Aprobación visual provisional

Al propietario le gusta el hero actual. Se conservan diseño, composición y animaciones, y las decisiones estéticas finales se toman con el portafolio completo.

Pendiente para la revisión final:

| Punto | Estado actual |
|---|---|
| Logo personal original | Se usa A · Filo, provisional |
| Escultura Fragmented Identity | V3, aprobada provisionalmente |
| Integración del tema claro | Escenario oscuro dentro de la página clara |
| Transición fracturada entre secciones | Solo en tema claro |
| Descripción profesional | Texto propuesto, EN y ES |
| Botón de pausa de la animación | Abajo a la derecha de la escultura. Puede cambiar de aspecto o lugar, pero debe seguir habiendo una forma de pausar (WCAG 2.2.2) |
| Optimización de rendimiento en móvil | Ver mediciones; falta móvil físico |
| CV y enlaces profesionales | Aprobados: solo Contacto (correo, GitHub, LinkedIn, CV por idioma); ni el Hero ni el pie los muestran |

### Rendimiento (laboratorio)

Build de producción local, Chrome con ventana, equipo con gráficos Intel UHD integrados. Dos rondas por perfil. No son datos de campo.

| Medida | Escritorio sin limitar red | Escritorio, 1,6 Mbps + 150 ms | Móvil simulado (CPU 4×) |
|---|---|---|---|
| LCP (el título) | 0,7–2,0 s | 1,0–2,2 s | 1,1–1,3 s (1,4–1,6 s con red limitada) |
| CLS | ≤ 0,004 | ≤ 0,004 | 0 |
| Bloqueo del hilo principal | 0,2–0,8 s | 0,2–0,4 s | 0,9–1,6 s (1,5–2,2 s con red limitada) |
| Primer dibujo de la escultura | 1,9–3,5 s | 3,6–4,2 s | 3,7–4,7 s (5,8–6,5 s con red limitada) |
| FPS en ensamblaje / reposo | 127–137 / 143 | 83–97 / 103–115 | 95 / 112 |

- Transferido: JavaScript 191 KB (fase 3: 180 KB), fuentes 91 KB, atlas 67 KB, CSS 8 KB.
- El bucle no dibuja cuando el hero está fuera de pantalla.
- En una prueba de control sin escena (movimiento reducido), el bloqueo fue de 0,1–0,16 s en escritorio y de ~1 s en móvil simulado: en móvil viene sobre todo de la página base.
- Pedir los archivos de la escena en paralelo mejoró ~0,1 s, dentro del ruido; no se incluyó.
- **Lighthouse no se ejecutó.**

### Pendientes y limitaciones

- **Resuelto en el bloque 4:** GitHub, LinkedIn, correo y CV público EN/ES publicados exclusivamente en Contacto. Pendiente solo la URL final del portafolio dentro del CV, tras el despliegue.
- **Texto descriptivo** propuesto, sin aprobar (`src/i18n/dictionaries.ts`).
- La escultura aparece 1–1,5 s después del texto en escritorio y más en móvil.
- En móvil la escultura queda debajo del texto: al cargar solo asoma.
- La pausa no se recuerda al recargar.
- Sin probar: Safari, móvil físico, lector de pantalla, zoom del navegador y Lighthouse.
- Las pruebas de navegador son lentas en este equipo porque el WebGL sin ventana se calcula en CPU; usan movimiento reducido salvo las que tratan de movimiento, con dos en paralelo.

## Resultados de la fase 5 (2026-12-14)

Línea de tiempo en `/en#experience` y `/es#experience`, con datos de `src/content/experience.ts` transcritos de los dos CV.

| Periodo | Organización | Etiqueta |
|---|---|---|
| nov 2026 – actual | Anyone AI | Fellowship |
| sep 2025 – ene 2026 | Universidad Icesi – Reporte Donante | Rol de desarrollo |
| feb 2025 – dic 2025 | InnLab | Rol de desarrollo |
| dic 2025 – jun 2026 | Sperientia / Rhinosight | Práctica |

*(Orden por relevancia profesional, decidido por el propietario en la fase 9; antes era por fecha de inicio.)*

### Diferencias encontradas en los CV

- Fechas, cargos, funciones y tecnologías coinciden en inglés y español.
- El CV en español tiene una errata: «Desarrolador» (InnLab). El sitio la corrige.
- El CV en español deja en inglés «Work Experience», «(Remote)» y la línea de idiomas.
- Ambos escriben «Ai» en el cargo del fellowship; el sitio usa «AI».
- El orden del CV no es por fecha de inicio: Sperientia aparece después de InnLab e Icesi.

### Aprobación provisional

Se conservan la línea de tiempo y el diseño actual.

**Refinamientos estéticos para la fase 9:**

- Espaciado vertical.
- Subtítulo de la sección.
- Tipografía y coherencia visual general.

**Indicador de la barra, corregido:** un enlace directo a `#experience`, un retroceso corto en el límite entre secciones o una sección vuelta a renderizar dejaban marcado «Inicio». Ahora la sección activa se calcula por posición en cada desplazamiento, con pruebas para esos casos.

### Sin confirmar (siguen pendientes)

- **Tipo de vínculo** en Icesi e InnLab: el CV no dice si fue empleo, contrato o práctica; se muestran como «Rol de desarrollo».
- **Privacidad:** confirmar la mención del pipeline fintech (descripción de alto nivel del CV).
- **«Top 3 %»:** está en el CV y no se publica hasta tener evidencia y aprobación.
- Los CV incluyen teléfono y correo: antes de ofrecer la descarga hacen falta variantes públicas revisadas y sin metadatos.
- ~~Enlaces profesionales del hero~~ Decisión final: el Hero solo lleva "Ver proyectos"; los enlaces viven solo en Contacto, y el pie queda mínimo (hecho).
- Los enlaces de los CV llevan `?utm_source=chatgpt.com`: corregirlos en el origen.

## Resultados de la fase 6 (2026-12-14)

Sección en `/en#projects` y `/es#projects`, con un caso de estudio por proyecto en `/[locale]/projects/[slug]`. Los datos están en `src/content/projects.ts`.

| Proyecto | Estado |
|---|---|
| Batalla Naval Futbolera (destacado) | En desarrollo |
| AI Research Agent | Planeado |
| FitMind AI | Planeado |
| DataLens AI | Planeado |
| Fragmented Identity — Portafolio | En desarrollo |

Ninguno tiene repositorio, demo ni capturas publicadas.

| Comprobación | Resultado |
|---|---|
| `npm run lint` y `npm run typecheck` | Sin errores |
| `npm test` | 33 de 33 |
| Pruebas de navegador afectadas, 2 en paralelo (última pasada) | 69 pasan, 3 omitidas |
| `npm run build` | Correcto, con 10 páginas de caso de estudio; con `HIDE_PLANNED_PROJECTS=1`, 4 |
| `npm audit` | 0 vulnerabilidades |

Revisión visual por capturas, no de cada combinación. Sin probar: Safari, móvil físico, lector de pantalla y Lighthouse.

### Aprobación provisional

El propietario está muy satisfecho con la sección y con los casos de estudio. Se conservan el diseño, el proyecto destacado, la rejilla bento, los modales y las páginas. Los cinco proyectos siguen visibles durante el desarrollo, con lo planeado separado de lo implementado.

### Pendientes

| Pendiente | Detalle | Cuándo |
|---|---|---|
| Visibilidad de los proyectos planeados en producción | Mostrarlos u ocultarlos con `HIDE_PLANNED_PROJECTS=1` | Revisión final |
| Capturas reales | Ningún proyecto tiene; solo el portafolio usa una imagen real (su escultura) | Cuando existan |
| Repositorios y demos | Ningún proyecto tiene enlaces | Cuando existan |
| Batalla Naval Futbolera | Problema, contribución, decisiones, arquitectura, retos y resultados | Antes del lanzamiento |
| Portafolio | Resultados verificados | Fase 9 |
| Proyectos planeados | El caso de estudio técnico se escribe cuando se construyan | Sin fecha |
| Textos en EN y ES, incluida la mención de Claude Code | Revisión de redacción | Fase 9 |
| Prueba posiblemente inestable | Ver abajo | Fase 9 |
| Refinamiento estético | Con el portafolio completo | Fase 9 |

**Prueba a vigilar en la fase 9:** `tests/e2e/preferences.spec.ts`, «language choice is remembered and keeps the section», falla a veces en Firefox. **Causa identificada en la fase 7:** un clic en el selector de idioma antes de que React se active lleva a `/es` o `/en` sin la sección y sin guardar la cookie (reproducido en Chromium y Firefox con los scripts retrasados). Con la página activada funciona. Pendiente decidir si se corrige el selector o solo la prueba.

## Resultados de la fase 7 (2026-12-14)

Secciones `#stack`, `#about` y `#contact` en EN y ES, más footer. Fuentes: los dos CV y el plan maestro.

### Criterios sobre tecnologías

- **Aprendiendo ahora:** solo lo que el CV dice estar ampliando: Machine Learning, Deep Learning, NLP, evaluación de LLMs y Agent Engineering.
- **Zustand y Vitest** se incluyen por Batalla Naval Futbolera, en desarrollo.
- **Fuera:** Next.js, Playwright, Motion y WebGL (solo los respalda este portafolio, implementado con un agente) y las tecnologías propuestas de proyectos planeados.

### Aprobación provisional

Al propietario le gustan las secciones actuales, en especial la animación de ensamblaje del logo. Se conservan diseño, composición y animaciones.

### Para la fase 9

| Punto | Detalle |
|---|---|
| Color de los iconos de tecnologías | Hoy son monocromos |
| Espaciado y equilibrio visual de Tech Stack | Con el portafolio completo |
| Personalidad y composición de About | Con el portafolio completo |
| Clasificación de tecnologías y revisión de contenido | Practicado o aprendiendo, exclusiones y textos en EN y ES |
| Logo personal original | Sustituye a A · Filo en `brand/mark.ts` |
| Fallo de hidratación del selector de idioma (confirmado) | Un clic antes de que React se active pierde la sección y no guarda la cookie |
| Rendimiento y accesibilidad | Incluye Lighthouse, Safari, móvil físico, lector de pantalla y el peso del documento (50 KB) |

### Sin aprobar (siguen pendientes)

- Enlaces públicos (GitHub, LinkedIn, correo): sin ellos Contact no tiene ningún canal. **Bloquea el lanzamiento.**
- CV públicos en EN y ES, sin teléfono ni metadatos.
- Fotografía: no se muestra.
- Datos personales: Cali, idiomas, y fútbol y juegos. Están visibles en desarrollo.

### Validación

| Comprobación | Resultado |
|---|---|
| `npm run lint` y `npm run typecheck` | Sin errores |
| `npm test` | 41 de 41 |
| `closing.spec.ts`, 2 en paralelo | 33 de 33 en Chromium, Firefox y Pixel 7 emulado |
| Pruebas afectadas de fases anteriores | 49 pasan, 4 omitidas, 1 falla (selector de idioma en Firefox, ver fase 6) |
| `npm run build` | Correcto; los laboratorios responden 404 |
| `npm audit` | 0 vulnerabilidades |
| Auditoría de privacidad | Sin teléfono ni correo en archivos ni en el build; imágenes sin EXIF ni XMP |

Rendimiento de `/en` (build local, Chrome con ventana, Intel UHD, sin limitar red): LCP 1,0–1,2 s en cuatro de cinco pasadas (3,6 s la primera, en frío); CLS ≤ 0,005; cierre a ~142 FPS, 60 con CPU 4×. Transferido: JavaScript 194 KB (antes 191), imágenes 130 KB, documento 50 KB (antes 8, sobre todo por los iconos). Sin Lighthouse.

## Resultados de la fase 8 (2026-12-14)

Revelados, transiciones entre portada y casos de estudio, reflejos, botones magnéticos, hover y foco, fragmentos decorativos, dos Easter eggs y tokens de movimiento. Catálogo en `DESIGN_SYSTEM.md`. Sin dependencias nuevas. Hero y ensamblaje de cierre conservados.

### Aprobación provisional

El propietario aprueba provisionalmente la fase. Se conservan animaciones, microinteracciones, Easter eggs, optimizaciones y correcciones. El juicio estético definitivo se hace en la fase 9 con el portafolio completo.

**Aprobado explícitamente:** aplazar el refinamiento del modo claro a la fase 9.

### Errores encontrados y corregidos

| Error | Causa | Corrección |
|---|---|---|
| Un clic en «Caso de estudio» se perdía con la tarjeta a medio aparecer | El foco del ratón completaba el revelado y movía la tarjeta bajo el puntero | Solo el foco de teclado lo completa; con prueba |
| La vista rápida reabierta de inmediato podía cerrarse sola | El evento `close` llega tarde y pisaba el estado nuevo | `Modal.tsx` responde a `cancel` e ignora `close` si está abierto |
| Menos FPS en móvil simulado (104 frente a 119) | Desenfoque recalculado en las tarjetas que aparecen | Sin `backdrop-filter` en ellas |

### Rendimiento frente a la fase 7

Los dos builds servidos a la vez y medidos alternados, 8 pasadas, mediana. Chrome con ventana, Intel UHD, sin limitar red. Laboratorio, sin Lighthouse.

| Medida en `/en` | Escritorio F7 → F8 | Móvil simulado (390 px, CPU 4×) F7 → F8 |
|---|---|---|
| FPS al hacer scroll | 119 → 131 | 143 → 143 |
| Fotograma p95 | 14,0 → 13,9 ms | 7,1 → 7,1 ms |
| LCP | 332 → 298 ms | 418 → 450 ms |
| Bloqueo en la carga | 11 → 9 ms | 109 → 102 ms |
| CLS | 0 → 0 | 0 → 0 |

Las diferencias están dentro de la variación entre pasadas. Transferido: documento 50 → 51 KB, CSS 11 → 12 KB, JavaScript 194 KB sin cambio apreciable.

### Validación

| Comprobación | Resultado |
|---|---|
| `npm run lint` y `npm run typecheck` | Sin errores |
| `npm test` | 41 de 41 |
| Navegador, 2 en paralelo (Chromium, Firefox, Pixel 7 emulado) | 163 pasan, 4 omitidas, 1 falla intermitente (selector de idioma en Firefox; 12 de 12 al repetirla) |
| `npm run build` | Correcto |
| `npm audit` | 0 vulnerabilidades |
| Privacidad | Sin teléfono ni correo en archivos ni en el build |

Sin probar: Safari, móvil físico, lector de pantalla y Lighthouse.

### Para la fase 9

- Modo claro: refinamiento aplazado a esta fase con aprobación.
- Juicio visual de intensidad: revelados, reflejos, fragmentos y transiciones.
- Firefox no tiene transición entre páginas ni, según versión, revelado al hacer scroll: se ve sin efecto.
- Fallo de hidratación del selector de idioma, sigue sin corregir.
- Siguen todos los pendientes anotados en las fases 6 y 7.

## Fase 9: revisión visual

### Bloque 1: barra, marca, temas y escultura interactiva (**aprobado**, 2026-12-15)

- La barra muestra solo el logo; el nombre queda para lectores de pantalla. **Aprobado**, junto con el logo SCM monocromo y el ensamblaje de cierre.
- Logo SCM del propietario, vectorizado desde `private/logo-marca.png` (188 × 153 px) en `brand/mark.ts`: completo (footer y cierre), compacto sin marco (barra) y solo SC (favicon). Se pinta con el token `mark`.
- Oscuro sigue siendo el tema por defecto; no hubo que cambiarlo.
- Claro: se probaron un panel enmarcado y un degradado, ambos rechazados. La **opción C** (hero completamente claro, recursos propios de la escultura y barra clara) es la **dirección definitiva**. El oscuro no cambia.
- Refinamiento de color del claro (**aprobado**): logo en `#243447`, familia de azules fríos, fondos menos cian, sección activa y cierre ajustados, y colores centralizados en tokens. Sin dorado. Capturas `22`–`35` en `private/review-fase9/`.
- **Escultura interactiva (aprobada, ambos temas):** giro hacia el puntero (~10° / ~4,5°), reacción local más marcada y **tornado de cristal** al hacer clic, tocar o usar el botón «Shatter» / «Fragmentar» (4,3 s; expansión, vórtice, reconstrucción guiada y asentamiento sin giro lateral al final). Respuesta vertical sutil según la altura del clic. Capturas `36`–`44` en `private/review-fase9/`.
- Aprobado: logo SCM y su ensamblaje, barra sin nombre visible, oscuro por defecto, claro opción C, escultura en ambos temas.
- **Mejora futura opcional (no implementada):** un verdadero vórtice sobre el eje vertical (órbita también en el plano vertical, no solo alzamiento y ondulación). Solo si el propietario lo pide.
- **Validación del bloque (2026-12-15):** lint, tipos, 49 pruebas unitarias y build sin errores; suite de navegador 235 pasan, 14 omitidas por diseño, 0 fallos; clic y toque repetidos 5 veces sin fallos; sin desbordes de 360 a 1920 px en EN y ES y ambos temas; movimiento reducido y WebGL desactivado con respaldo correcto. Rendimiento en reposo (laboratorio, 144 Hz): 144 FPS en reposo, con cursor y durante el tornado, también con CPU 4×, igual que antes del tornado; LCP ≤ 608 ms, CLS 0. Las pruebas de clic solo omiten el respaldo por FPS bajos (`data-lost="fps"`) y fallan ante un fallo de WebGL. Detalle en `HANDOFF.md`.
- La **fase 9 sigue en curso**: este bloque queda aprobado, pero faltan SEO, Lighthouse, dispositivos reales, el resto de la lista final y la aprobación global.

### Bloque 2: Experience (**aprobado**, 2026-12-15)

- Diseño, espaciado, iconos de tecnologías y orden por relevancia aprobados: Anyone AI, Universidad Icesi, InnLab, Sperientia / Rhinosight. Sin cambios en fechas, cargos, responsabilidades ni tecnologías.
- Subtítulo de la sección eliminado en EN y ES. Separación entre entradas −15 % (3,4 rem en móvil, 5,1 rem desde 640 px).
- Iconos pequeños y monocromos en las fichas, reutilizando los de Tech Stack (`lib/tech-icon.ts`); las herramientas sin logo (Premiere, After Effects, Illustrator, Flow) quedan solo con texto.
- Proyectos y Tech Stack: aprobados en su diseño actual, sin rediseño.
- Capturas `45-experiencia-*` en `private/review-fase9/`.

### Bloque 3: About, Projects y Tech Stack (**aprobado**, 2026-12-15)

- **About aprobado:** composición compacta, tres tarjetas (Ahora, Formación, Idiomas) sin foto, espaciado y diseño visual. Eliminados en EN y ES: el subtítulo, «Lo que aporta el diseño», «Fuera de la pantalla» y la frase destacada.
- **Biografía:** dos párrafos redactados por el propietario (versión en español) y su equivalente en inglés. Presentan a Santiago como desarrollador de software con experiencia en frontend y backend y, ahora, especializado en IA y Machine Learning en Anyone AI; el diseño aparece como formación complementaria. Contenido en `src/content/about.ts`.
- **Projects y Tech Stack:** aprobados visualmente, sin modificaciones.
- **Enlaces de contacto integrados (bloque 4):** `contactPlacement` y `linksFor()` en `src/lib/contact.ts` fijan el orden solo en Contact (correo, GitHub, LinkedIn, CV); ni el Hero ni el Footer tienen destinos. Destinos en `src/content/profile.ts`; CV públicos en `public/cv/` (excepción acotada en `.gitignore`).
- Capturas `46-about-*` en `private/review-fase9/`.

## Decisiones aprobadas (fase 0)

- Variantes accesibles de color para el modo claro.
- Contenido del hero visible de inmediato, con animaciones de entrada ligeras.
- Experiencia ordenada por fecha de inicio, la más reciente primero. *(Cambiado por el propietario en la fase 9, bloque 2: ahora por relevancia profesional; las fechas reales no cambian.)*
- Vitest en la fase 1 y Playwright en la fase 3.
- Rutas `/en` y `/es`, con inglés por defecto.
- Se conserva el historial de Git mientras no contenga información sensible; auditar antes de hacerlo público.
- Rendimiento medido en laboratorio, sin analítica por ahora.

## Auditoría técnica de la fase 9 (2026-12-15, sin commit)

Línea base: commit `22880ed`. Sin rediseño de componentes aprobados. Medido en laboratorio sobre el build de producción (`next start`), Windows 11, Chrome headed 1280 × 800, red local; **no son datos de campo**.

### Corregido

- **Selector de idioma (hidratación):** un clic antes de que React se active perdía la sección y no guardaba la cookie. Ahora un script en línea (`src/lib/language.ts`, dentro de `ThemeScript`) escucha en el documento, en fase de captura, y hace lo mismo que el manejador de React: cookie `NEXT_LOCALE`, ruta y `#sección`. Los enlaces llevan `data-language`. El manejador de React se mantiene para páginas que React pinta en el navegador (404). Pruebas: `src/lib/language.test.ts` y «a language click before React is active…» (scripts de la aplicación bloqueados; incluye un caso de estudio). Pasan en Chromium y Pixel 7 emulado. **Firefox no se pudo ejecutar** (ver «Sin verificar»).
- **SEO:** títulos y descripciones por idioma (home y casos de estudio), Open Graph (`og:locale` en_US/es_CO), Twitter `summary_large_image`, imagen social generada (`[locale]/opengraph-image.tsx`, solo texto), JSON-LD `Person` (nombre, rol, descripción, `sameAs` con GitHub y LinkedIn; sin correo ni ciudad), `robots.txt` y `sitemap.xml`. Canonical, `hreflang` (con `x-default`), `metadataBase`, URL del JSON-LD y sitemap dependen de la variable `SITE_URL` (ver `.env.example`); **sin ella se omiten** y no se inventa dominio. Con `SITE_URL` vacío el build avisa de `metadataBase` y la imagen social usa `localhost` como origen: desaparece al definirla.
- **Cabeceras de seguridad** (`next.config.ts`): `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`; `poweredByHeader` desactivado. Sin CSP: el script del tema y el JSON-LD son en línea y exigirían nonces o hashes; queda como mejora.
- Pruebas nuevas: `tests/e2e/audit.spec.ts` (metadatos, JSON-LD, imagen social, cabeceras, robots, sitemap vacío sin `SITE_URL`).

### Resultados

| Comprobación | Resultado |
|---|---|
| Lint, tipos | Sin errores |
| Unitarias | 62 pasan |
| Build de producción | Compila; `/lab/*` responde 404 en producción |
| Suite de navegador, Chromium + Pixel 7 emulado, un worker | 169 pasan, 5 omitidas por diseño, 0 fallos |
| `npm audit` | 0 vulnerabilidades |
| LCP (escritorio, EN / ES) | 1,41 s / 2,06 s; elemento: el `<h1>` (texto, no la escena) |
| CLS | 0 / 0,0001 |
| Transferencia de `/en` (sin caché) | Documento 79 KB, JS 206 KB en 14 archivos (el mayor 71 KB), fuentes 3 archivos 91 KB, CSS 12 KB, atlas de la escultura 67 KB; el servidor comprime en gzip |
| Escena fuera de pantalla | `data-frameloop` pasa a `never` y el contador de fotogramas se detiene; al volver reanuda |
| Pestaña oculta | Igual (se simuló `document.hidden` + `visibilitychange`; no se probó una pestaña realmente en segundo plano) |
| Anchos 320, 360, 390, 768, 1024, 1280, 1536 y 1920 px × EN/ES × oscuro/claro (64 combinaciones, movimiento reducido) | Sin desbordes horizontales ni `<h1>` recortado |
| Teclado | 16 primeras paradas en orden lógico, todas visibles y con foco marcado |
| Axe (WCAG 2.2 AA + best practices), ambos temas, escritorio y móvil | Sin violaciones |
| Historial de Git | Solo los dos PDF públicos aprobados; sin PDF originales, fotos, `.env`, claves, teléfono ni `utm_source` (los PDF se revisaron aparte); autor con correo `noreply` |

### Sin verificar

- **Firefox:** `firefox.exe` de Playwright sale con código 255 incluso con `--version`; no se pudo lanzar en esta sesión (funcionó en sesiones anteriores). Probablemente instalación dañada tras el corte de energía: `npx playwright install firefox` la repara, pero descarga un navegador y no se ejecutó sin permiso. El arreglo del selector está probado en Chromium y móvil, no en Firefox.
- **Lighthouse:** no está instalado y añadirlo es una dependencia nueva; no se ejecutó.
- Safari/WebKit, móvil físico, lector de pantalla, zoom del navegador, contraste alto de Windows, orden de tabulación en móvil real, FPS en gama baja, pestaña realmente oculta.
- Rich Results Test / validador de schema.org e imagen social vista en una red social (necesitan URL pública).

### Bloqueos de lanzamiento y decisiones pendientes

1. **Dominio de producción:** definir `SITE_URL` en el despliegue (fase 10) y **actualizar el enlace «Portfolio» de los dos CV públicos** (hoy apunta a `portafolio-final-zeta.vercel.app`; hay que regenerar los PDF).
2. **Privacidad (P1):** el CV público y la sección Experience mencionan el «pipeline fintech de IA» del fellowship, y el CV público dice «top 3 %»; el propietario debe confirmar ambas menciones (la web no publica el 3 %). Datos personales visibles (Cali, idiomas) por confirmar.
3. **Casos de estudio:** solo «Batalla Naval Futbolera» y «Fragmented Identity» están en desarrollo; **ninguno tiene resultados verificados** y «Batalla Naval» sigue sin problema, contribución, decisiones, arquitectura, retos ni resultados. Los otros tres proyectos son planes: decidir si se publican (`HIDE_PLANNED_PROJECTS=1` los oculta). Sin repositorios ni demos reales.
4. Contenido P2 de la lista final (hero, vínculo en Icesi e InnLab, clasificación de tecnologías, logo vectorial original).

## Repositorio público (2026-12-16)

- **Auditoría de solo lectura previa (aprobada):** 148 archivos y 20 commits sin secretos, claves, teléfono, metadatos, `private/`, CV originales ni fotos; los dos CV públicos (también en el historial) limpios; imágenes sin EXIF/XMP; autoría solo con el correo `noreply`. Sin riesgos bloqueantes.
- **Decisión del propietario:** hacer público **solo** `sacuadros09/portfolio`, **sin licencia de código abierto** (todos los derechos reservados; las licencias de terceros de las dependencias se conservan) y **sin reescribir el historial**. Aceptados: el correo de contacto, Cali, idiomas y los nombres de trabajos de curso (PrettyTable, pipeline fintech) mencionados en documentos internos.
- **Resultado (2026-12-16):** visibilidad cambiada a **PÚBLICO** con `gh repo edit` solo para `sacuadros09/portfolio` (los repositorios `*-no-sirve` siguen privados). Acceso anónimo comprobado (API y web 200; el `HEAD` anónimo coincide con `main`); sin licencia (`licenseInfo` nulo); historial intacto. El push de la documentación lanzó un despliegue de producción del commit `f6d65d9` en **READY**; `/en`, `/es`, el CV y `robots.txt` responden 200 y `/en/lab` 404.
- **Seguridad en GitHub (autorizada por el propietario, 2026-12-16):** *secret scanning*, protección de push y alertas de Dependabot **activados**; 0 alertas abiertas de secretos y 0 de Dependabot (el análisis del historial puede tardar). Siguen desactivados, a propósito: actualizaciones automáticas de dependencias, validación de secretos y patrones no proveedores; no hay análisis de código ni flujos en `.github`. Perfil de comunidad 14 % (sin licencia ni `SECURITY.md`, a propósito).
- **Despliegues de producción** (todos READY, proyecto `santiago-cuadros`): `34a640b` (CV con el dominio real), `f6d65d9` (decisión de repositorio público), `cb87737` (resultados de la publicación). El de este último commit de documentación no se registra aparte, por indicación del propietario.

## Validación de producción de la fase 10 (2026-12-16)

**URL pública definitiva:** https://santiago-cuadros.vercel.app. Proyecto `santiago-cuadros` (Next.js, Node 26.x), un único despliegue de producción **READY** del commit `34a640b` (`main`), importado a mano por el propietario. Los otros tres proyectos (`portafolio-final`, `portfolio`, `industrial`) siguen sin cambios (fechas de actualización intactas). Claude no creó ni lanzó ningún despliegue.

**Comprobado en producción** (peticiones HTTP, lectura del HTML y prueba de humo con Chromium escritorio 1440×900 y Pixel 7, ambos idiomas; 0 fallos, 0 errores de consola, 0 peticiones ≥ 400):

| Área | Resultado |
|---|---|
| Rutas | `/` → 307 a `/en`; `/en` y `/es` 200, `lang` correcto, h1 visible, sin desbordamiento horizontal |
| Navegación, tema, idioma | enlace del menú a `#projects`; tema oscuro↔claro (escritorio); cambio EN→ES en escritorio y móvil |
| Escultura | WebGL activo en ambos idiomas y viewports; controles ocultos hasta recibir foco; Pausa/Reanudar con teclado cambia `data-frameloop` `always`→`demand`→`always`; Shatter con teclado y arrastre con puntero sin errores (el efecto visual no se juzgó en producción) |
| Proyectos | 5 tarjetas, 10 botones deshabilitados, 0 enlaces a casos de estudio |
| Contacto | correo aprobado (`mailto`), GitHub, LinkedIn y CV; externos con `noopener`; pie sin enlaces profesionales |
| CV | ambos PDF descargan; su SHA-256 es idéntico al del repositorio (enlace «Portfolio» = dominio de producción, sin teléfono, metadatos ni `utm`) |
| SEO | canonical, `hreflang` en/es/x-default, `og:*`, `twitter:*` e imagen OG 1200×630 (200 `image/png`) con el dominio real; `robots.txt` permite todo y apunta al sitemap; `sitemap.xml` solo `/en` y `/es` con alternates |
| Cabeceras | `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restrictiva, `Cross-Origin-Opener-Policy: same-origin`, HSTS (Vercel); sin `X-Powered-By` |
| 404 | `/lab`, `/en/lab`, `/en/lab/hero`, `/en/projects/anyone-ai`, `/es/projects/anyone-ai` y rutas inexistentes |
| Privacidad | `/private/*`, `/.env`, `/.git/config`, `/package.json`, `PORTFOLIO_MASTER_PLAN.md`, `HANDOFF.md` → 404; los únicos activos de `public/` son los dos CV y cuatro `webp` de la escultura; sin teléfono, `utm` ni enlaces antiguos en el HTML (solo «Cali, Colombia», aprobado) |
| GitHub | `sacuadros09/portfolio` (**privado** en el momento de la validación; público después, ver «Repositorio público»); `origin/main` = local = `34a640b` en el momento de la validación |
| Vercel | cuenta `sacuadros09`, plan **Hobby**; variables solo `NEXT_TELEMETRY_DISABLED` (Production y Preview) y `SITE_URL` (Production); sin `ENABLE_LAB` ni `ENABLE_ALL_PROJECT_ACTIONS` |

**No verificado / limitaciones:**
- Los valores de las variables de Vercel son «sensitive» y no se leen; `SITE_URL` se confirma por su efecto (canonical, sitemap y OG con el dominio correcto). `NEXT_TELEMETRY_DISABLED` no está en Development (no afecta a producción).
- No se revisaron los registros de compilación ni la facturación en el panel; la evidencia es el estado READY, el plan `hobby` que devuelve la API y el contenido servido.
- Las URL de despliegue y las previews quedan tras la protección de Vercel; no se probaron.
- Sin ejecutar: Lighthouse, rendimiento real en producción (LCP/CLS medidos solo en local), Firefox (no arranca en este equipo), Safari, móvil físico y lector de pantalla. La suite local completa no se repitió (por indicación). El tema claro y la navegación solo se probaron en escritorio.
- Sin vía de pausa para puntero/tacto en la escultura.
- Condiciones del plan Hobby (uso personal/no comercial): no auditadas.
- Los commits de documentación posteriores se empujaron con autorización del propietario (cada push a `main` despliega, sin cambios visibles).

## Fase 10.2: Vercel (2026-12-16) — completada (importación manual del propietario)

- **Estado:** la conexión de Claude con Vercel funciona (cuenta `sacuadros09`, plan **Hobby**), pero su integración con GitHub devuelve 401 / `repo_not_found`, así que el propietario aprobó **importar a mano**. Claude **no** creó ni desplegó ningún proyecto y **no tocó** los existentes (`portafolio-final`, `portfolio` —el antiguo, de Vite—, `industrial`). El nombre `portfolio` está ocupado en Vercel por ese proyecto antiguo.
- **Dominio:** `santiago-cuadros.vercel.app` respondía 404 `DEPLOYMENT_NOT_FOUND` (sin dueño aparente); se confirma al importar.
- **CV públicos actualizados** (commit «point public CVs to the production address»): el enlace «Portfolio» apunta a `https://santiago-cuadros.vercel.app`; contenido y maquetación idénticos (texto extraído idéntico, 2 páginas); regenerados desde los originales de `private/` (hashes sin cambios), sin teléfono, metadatos, `utm_source` ni objetos huérfanos; la prueba unitaria comprueba también las direcciones guardadas en hexadecimal.

**Configuración exacta para el panel (vercel.com/new):**

| Campo | Valor |
|---|---|
| Cuenta | Personal (`sacuadros09`, Hobby) |
| Repositorio | `sacuadros09/portfolio` (solo este) |
| Project Name | `santiago-cuadros` (el dominio propuesto debe ser `santiago-cuadros.vercel.app`; si es otro, **no pulsar Deploy** y avisar) |
| Framework Preset | Next.js (autodetectado) |
| Root Directory | `./` |
| Build / Install / Output | valores por defecto (`next build`, `npm install`, salida de Next.js) |
| Node.js | por defecto: `package.json` fija `engines.node = 26.x`, que anula el ajuste del proyecto |
| Variables, entornos Production, Preview y Development | `NEXT_TELEMETRY_DISABLED` = `1` |
| Variable, solo Production | `SITE_URL` = `https://santiago-cuadros.vercel.app` |
| Variables que **no** se crean | `ENABLE_LAB`, `ENABLE_ALL_PROJECT_ACTIONS`, `HIDE_PLANNED_PROJECTS` |
| Rama de producción | `main` (Settings → Git) |
| Protección | Standard Protection: el dominio de producción debe abrirse sin iniciar sesión |
| Dominios / plan | Solo `*.vercel.app`; sin comprar dominio ni mejorar el plan |

**Tras el primer despliegue (lo comprueba Claude):** portada EN/ES, cabeceras de seguridad, `robots.txt`, `sitemap.xml` con `SITE_URL`, canonical y `hreflang`, `/lab/*` y los casos de estudio en 404, descarga de ambos CV, y que los enlaces de los PDF coinciden con el dominio real. **Riesgo no verificado:** si Vercel no admitiera `engines.node = 26.x`, el build fallaría por la versión de Node; habría que decidir entre ajustar `engines` o la versión del proyecto.

## Fase 10.1: repositorio en GitHub (2026-12-16) — completada

- **Conflicto resuelto por el propietario:** los dos repositorios anteriores se renombraron a `Portfolio-no-sirve` y `Portafolio-final-no-sirve` y se pasaron a privado. No se modificó ninguno.
- **Creado:** `sacuadros09/portfolio`, **PRIVADO**, vacío al crearlo; remoto `origin` (HTTPS) configurado y `main` enviada con `git push -u origin main`. Cuenta verificada: `sacuadros09` (id 79917786); autor y confirmador de los commits: `79917786+sacuadros09@users.noreply.github.com` (coincide con la cuenta).
- **Verificado antes del push:** historial sin `private/`, CV originales, fotos, `.env`, claves, teléfono ni tokens; solo se rastrean los dos CV públicos (`public/cv/`) y `.env.example`; `private/`, `.env`, `.next/` y `test-results/` ignorados.
- **Sin Vercel ni despliegue.** La fase 10.2 no ha empezado.

## Cierre de la fase 9 (2026-12-15)

**Aprobada por el propietario**, con las limitaciones de abajo documentadas. La fase 10 **no** ha empezado y espera aprobación explícita.

### Decisiones finales aprobadas

- Las cinco tarjetas de proyectos siguen visibles; «Vista rápida» y «Caso de estudio» siguen **desactivados en los cinco** hasta que se aprueben uno a uno (`availability`). Los casos de estudio sin terminar siguen inaccesibles (404) y fuera del sitemap; su desarrollo queda **aplazado a propósito**. Diseños y estados de desarrollo sin cambios.
- El contenido de Experience de Anyone AI y los dos CV públicos aprobados **no cambian**. El «Top 3 %» queda **solo en el CV**, no en la web.
- Texto del Hero y logo SCM: **aprobados**.
- **Privacidad:** el propietario aprueba publicar su ubicación (**Cali, Colombia**), sus idiomas (**español nativo, inglés B2**), el correo, GitHub y LinkedIn ya aprobados, los dos CV públicos y el contenido actual de Anyone AI (incluida la mención del pipeline fintech). Siguen vigentes: nada de teléfono, CV originales, `private/`, foto de referencia ni material de proyectos profesionales o del fellowship. No se publican aficiones ni fútbol personales.

### Bloqueos reales para empezar la fase 10 (necesitan al propietario)

1. Autorización para crear el remoto de GitHub (nombre propuesto: `portfolio`, privado al inicio) y hacer `push`.
2. Autorización para conectar Vercel (plan gratuito) y desplegar.
3. Conocer la URL de producción: definir `SITE_URL` en Vercel y **actualizar el enlace «Portfolio» dentro de los dos CV públicos** (hoy `portafolio-final-zeta.vercel.app`; regenerar ambos PDF con la misma limpieza).
4. Repasar las condiciones del plan gratuito (uso no comercial) y fijar `NEXT_TELEMETRY_DISABLED=1`.

### Mejoras aplazadas (no bloquean)

Casos de estudio y resultados verificados; capturas, repositorios y demos reales; vórtice vertical verdadero; vía de pausa para puntero y tacto; CSP con nonces; logo vectorial original; `apple-touch-icon` y favicon para Safari antiguo; menú sin JavaScript por debajo de 1024 px; orden de tabulación en móvil real; afinar intensidad de efectos; advertencia de ESLint 10.

### Limitaciones de prueba (documentadas, sin resolver)

- **Accesibilidad:** quien usa ratón o tacto no tiene un control para pausar la escultura (WCAG 2.2.2); hoy se cubre con `prefers-reduced-motion`, la parada fuera de pantalla y en pestaña oculta. Sin lector de pantalla, zoom del navegador ni contraste alto de Windows probados.
- **Navegadores:** Firefox no arranca en este equipo (`firefox.exe` sale con 255; `npx playwright install firefox` lo repararía), así que el arreglo del selector de idioma solo está probado en Chromium y Pixel 7 emulado. Sin Safari/WebKit ni móvil físico.
- **Rendimiento:** Lighthouse sin ejecutar (instalarlo es una dependencia nueva); cifras de laboratorio, no de campo; pestaña oculta simulada con `visibilitychange`; sin FPS en gama baja.
- **SEO:** canonical, `hreflang` y sitemap solo se generan con `SITE_URL`; sin validar con Rich Results Test ni imagen social en una red real.

## Decisiones de contenido de la fase 9 (2026-12-15, sin commit hasta aprobación visual)

1. **Proyectos:** las cinco tarjetas siguen visibles, con diseño, descripciones, ilustraciones y estado intactos. «Caso de estudio» y «Vista rápida» están **cerrados en los cinco, sin excepción**: botones deshabilitados, discretos (borde fino, texto atenuado, opacidad reducida, `cursor-not-allowed`), con texto para lectores de pantalla «Aún no disponible» / «Not available yet» (`projects.unavailable`).
   - Cada proyecto tiene `availability: { preview, caseStudy }` en `src/content/projects.ts` (todo `false`); se abre cada acción por separado cambiando su indicador.
   - Con `caseStudy: false` la página **no se construye** (`generateStaticParams` usa `caseStudyProjects`, `dynamicParams = false`): responde 404, no está en el sitemap y no puede indexarse. El «siguiente caso» solo enlaza a los abiertos.
   - El código de los modales y de los casos de estudio se conserva. Para probarlo, un build con `ENABLE_ALL_PROJECT_ACTIONS=1` **y** los labs activos (`ENABLE_LAB=1`) abre todo; un build normal lo ignora y no puede publicar páginas sin terminar. Las pruebas del estado abierto se omiten en el build normal, y las del cerrado, en el abierto (`tests/e2e/availability.ts`).
   - Sin repositorios, demos ni logros inventados.
2. **Anyone AI:** la experiencia queda sin cambios y el CV aprobado se conserva. **No se añade «Top 3 %» a la web** (el CV público ya lo dice; es decisión del propietario). Los proyectos del fellowship se añadirán aparte.
3. **Validación:** lint y tipos sin errores; 65 pruebas unitarias; build normal compila y no genera ninguna página de caso de estudio. Navegador, un worker, Chromium y Pixel 7 emulado: **modo cerrado** 50 pasan, 22 omitidas (solo del modo abierto), 0 fallos; **modo abierto** 48 pasan, 12 omitidas, 0 fallos. Una primera corrida dio timeouts por carga del equipo (VS Code, Discord y el Chrome del propietario abiertos), más fallos propios de pruebas que asumían los botones activos; se corrigieron y se repitieron sin ocultar nada. Capturas `54-proyectos-cerrados-*` (EN/ES, ambos temas, 1280 y 390 px): sin desbordes, 10 botones deshabilitados y ningún enlace en la sección.

## Lista de revisión final

Reúne lo pendiente de las fases 2 a 8, en orden de prioridad. Los apartados de cada fase quedan como historial; el número entre paréntesis indica su origen.

### P1. Bloquea el lanzamiento (necesita al propietario)

- [x] Correo público y URL de GitHub y LinkedIn: aprobados y publicados solo en Contacto (bloque 4).
- [x] CV públicos en EN y ES (`public/cv/`) sin teléfono, metadatos ni `utm_source`; **pendiente** actualizar el enlace «Portfolio» tras el despliegue.
- [x] Privacidad: aprobada la divulgación de Cali, español nativo, inglés B2, correo, GitHub, LinkedIn, ambos CV y el contenido actual de Anyone AI (incluido el pipeline fintech). Sin aficiones ni fútbol personales en la web.
- [~] Batalla Naval Futbolera: su caso de estudio queda cerrado (404) hasta que haya contenido real; no es bloqueo del lanzamiento (6).
- [x] Proyectos planeados: las cinco tarjetas se publican con sus acciones cerradas (decisión de la fase 9).

### P2. Contenido y decisiones por confirmar

- [x] Logo SCM aprobado. Aplazado: pedir el original vectorial.
- [x] Texto descriptivo del hero: aprobado.
- [ ] Tipo de vínculo en Icesi e InnLab (5).
- [x] «Top 3 %»: permanece exclusivamente en el CV; no se publica en la web.
- [ ] Clasificación de tecnologías, exclusiones y revisión de textos EN y ES, incluida la mención de Claude Code (6, 7).
- [ ] Resultados verificados del portafolio (6).
- [ ] Aplazado: capturas, repositorios y demos reales cuando existan; casos de estudio sin terminar, aplazados a propósito (6).
- [ ] Fotografía: mostrarla o no (7).

### P3. Errores y calidad

- [x] Hidratación del selector de idioma: corregida con un script en línea (ver auditoría); sin repetir en Firefox por el fallo del navegador de pruebas.
- [ ] Lighthouse sobre el build de producción (2, 4, 7, 8).
- [ ] Móvil físico: rendimiento, tacto y encuadre (2, 3, 4).
- [ ] Safari/WebKit, lector de pantalla, zoom del navegador y contraste alto de Windows (2, 3).
- [ ] Orden de tabulación en móvil (3).
- [ ] Sin JavaScript y por debajo de 1024 px, el menú no abre (3).
- [~] SEO: implementado (metadatos, OG, JSON-LD, robots, sitemap, imagen social); canonical, hreflang y sitemap se activan con `SITE_URL` al conocer el dominio.
- [ ] `apple-touch-icon` y favicon para Safari antiguo (3).
- [ ] Rendimiento en móvil de la escultura y peso del documento, 51 KB (4, 7, 8).
- [ ] Prueba con WebGL desactivado repetida tras los efectos de la fase 8 (8).
- [ ] Advertencia de ESLint, cuando los plugins admitan la versión 10 (1).
- [x] Auditoría de privacidad del historial de Git y de metadatos: limpia (ver auditoría).

### P4. Refinamiento estético (con el portafolio completo)

- [x] Modo claro: opción C con la paleta refinada, aprobado (4, 8; bloque 1 de la fase 9).
- [ ] Escultura interactiva: aprobada; queda opcional el vórtice vertical verdadero (fase 9).
- [ ] Intensidad de revelados, reflejos, fragmentos y transiciones; tarjetas sin desenfoque (8).
- [ ] Escultura: aprobada en ambos temas; siguen referencia al doble de resolución, demora de aparición y posición en móvil (2, 4).
- [x] Botón de pausa y Fragmentar: Hero sin controles visibles, **aprobado visualmente**. Siguen en la página, ocultos visualmente, y aparecen en su lugar al recibir foco con el teclado (como el enlace de salto).
- [ ] **Consideración de accesibilidad pendiente:** quien usa ratón o tacto no tiene un control para pausar la escultura (WCAG 2.2.2 pide un mecanismo para contenido en movimiento de más de 5 s). Hoy se cubre solo con `prefers-reduced-motion`, la parada fuera de pantalla y en pestaña oculta. No se reintroducen controles visibles; si se retoma, valorar una vía discreta para puntero y tacto (por ejemplo, revelar al pasar el cursor por la esquina) con aprobación (4).
- [x] Experience: espaciado, subtítulo y tipografía; aprobado (5; fase 9, bloque 2).
- [x] Proyectos y Tech Stack: aprobados visualmente sin modificaciones (6, 7; fase 9, bloque 3).
- [x] About: composición, tarjetas, espaciado y biografía aprobados (7; fase 9, bloque 3).

### P5. Despliegue o posterior

- [ ] Nombre del repositorio remoto (`portfolio`, propuesto) y copia de seguridad (fase 10).
- [ ] Condiciones del plan gratuito de Vercel y `NEXT_TELEMETRY_DISABLED=1` (1, 10).
- [ ] Casos de estudio de los proyectos planeados, cuando se construyan (6).

## Riesgos

| Área | Riesgo | Mitigación |
|---|---|---|
| Técnico | La escultura no convence dentro del portafolio completo | Revisión visual final pendiente; versiones anteriores respaldadas |
| Técnico | Alguna herramienta no soporta aún React/Node 26 | Revisar `peerDependencies` antes de instalar |
| Rendimiento | La escena baja de FPS en móviles modestos | Una llamada de dibujo, límite de DPR e imagen estática |
| Rendimiento | La intro animada retrasa el LCP | Texto visible desde el primer render |
| Accesibilidad | Contraste insuficiente sobre cristal o en modo claro | Medir el fondo compuesto; tokens propios por tema |
| Visual | La escultura tiene un material por tema y puede divergir al regenerarla | `build-glass-fragments.mjs` genera ambos; el oscuro se compara antes de publicar |
| Accesibilidad | Movimiento continuo molesto o mareante | Pausa visible y movimiento reducido |
| Privacidad | La experiencia revela detalles confidenciales | Solo descripciones de alto nivel aprobadas |
| Privacidad | La foto, el CV o sus metadatos quedan en el historial | `private/` ignorado; limpiar metadatos; auditar antes de publicar |
| Privacidad | El sitio publica datos personales de más | Solo contactos aprobados |
| Implementación | Tres de los cinco proyectos son solo planes | Estado visible, stack «propuesto» y opción de ocultarlos |
| Implementación | El prototipo 3D consume demasiado tiempo | Presupuesto de iteraciones acordado y salida 2D aceptable |
| Implementación | El bilingüismo duplica el trabajo de contenido | Diccionarios tipados desde la fase 3 |
| Implementación | Sin remoto no hay copia de seguridad | Respaldar la carpeta o autorizar un remoto privado |
| Despliegue | El plan gratuito de Vercel es para uso no comercial y tiene límites | Revisar condiciones en la fase 10 |
