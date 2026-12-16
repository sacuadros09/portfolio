# Requisitos y criterios de aceptación

Derivado de `PORTFOLIO_MASTER_PLAN.md`. Incluye las decisiones aprobadas al cerrar la fase 0. Lo marcado como **(propuesta)** requiere aprobación.

## Objetivo

Presentar a Santiago como Software Developer (identidad principal) y AI & Machine Learning Fellow en Anyone AI (secundaria, especialización en curso), orientado a oportunidades de desarrollo de software y AI/ML junior.

## Alcance base

Secciones en este orden: Hero, Work Experience, Personal Projects, Tech Stack, About Me, Contact Me. Además, casos de estudio en rutas propias.

**Fuera de alcance:** formulario de contacto, backend, base de datos, autenticación, API, asistente de IA (fase 11), dominio propio y cualquier servicio de pago.

## Requisitos transversales

- **Idiomas:** todo lo visible, navegación, metadatos, casos de estudio y CV en EN y ES. Rutas `/en` y `/es`, inglés por defecto; se recuerda la elección.
- **Temas:** oscuro como dirección principal; claro adaptado, no invertido.
- **Accesibilidad:** WCAG 2.2 AA como meta. HTML semántico, teclado completo, foco visible y gestionado, Escape en modales, lienzo decorativo oculto a tecnologías de asistencia, `prefers-reduced-motion`, control de pausa. Ninguna animación es requisito para acceder a información.
- **Rendimiento:** ver presupuestos abajo. Sin pantallas de carga artificiales.
- **Contenido:** solo datos verificados contra el CV vigente y enlaces reales. Sin botones muertos ni proyectos ficticios.
- **Privacidad:** nada confidencial de trabajo profesional, académico o del fellowship.
- **Sin WebGL:** texto, enlaces y navegación funcionan igual.

## Presupuestos de rendimiento (iniciales, se confirman en fase 2)

| Métrica | Meta | Cómo se mide |
|---|---|---|
| Fluidez de la escena | ~60 FPS en equipo capaz | Manual, indicando equipo |
| LCP | ≤ 2,5 s | Laboratorio |
| INP | ≤ 200 ms | No medible sin datos de campo; TBT en laboratorio como aproximación |
| CLS | ≤ 0,1 | Laboratorio |
| Lighthouse móvil, rendimiento | ≥ 90 (aspiracional) | Build de producción local |

Por ahora se mide solo en laboratorio, sin analítica. Cada medición registra dispositivo, navegador, red y configuración.

## Criterios de aceptación por fase

Regla común: la fase se cierra cuando se cumplen sus criterios, se ejecutaron las comprobaciones, se informó lo no probado y el propietario aprobó.

### Fase 0 — Preparación
- [x] Node, npm, Git, Claude Code y PowerShell inspeccionados.
- [x] Repositorio Git local con `.gitignore`.
- [x] Documentos, reglas y skills creados.
- [x] Sin dependencias, app ni UI; plan maestro sin cambios.
- [x] El propietario aprueba documentación y arquitectura.

### Fase 1 — Scaffold
- [x] Next.js (App Router), TypeScript estricto y Tailwind mínimos; sin contenido de plantilla.
- [x] Versiones consultadas antes de instalar y fijadas en `package-lock.json`; versión de Node declarada en `engines`.
- [x] Vitest configurado.
- [x] `dev`, `build`, `lint`, pruebas y comprobación de tipos pasan en PowerShell.
- [x] `npm audit` ejecutado y hallazgos reportados.
- [x] El propietario aprueba los resultados.

### Fase 2 — Prototipo Fragmented Identity
- [x] Escena aislada en `/lab/fragmented-identity`.
- [x] Al menos dos técnicas comparadas, con FPS, peso de JS y parecido. *v3: híbrido 2.5D frente a 3D en tiempo real (v1 y v2), según la referencia aprobada.*
- [x] Ensamblaje de ~2–3 s, flotación continua, desprendimiento parcial periódico y reacción al puntero.
- [x] Fallback sin WebGL o de bajo rendimiento, movimiento reducido y botón de pausa.
- [x] Render detenido fuera de pantalla o en pestaña oculta; DPR limitado.
- [ ] Probado en escritorio y en un móvil real (si no es posible, se declara). *Pendiente: móvil solo emulado.*
- [x] El propietario aprueba la escultura o elige una simplificación. *Aprobación provisional (2026-12-14); revisión visual final con el portafolio completo.*

### Fase 3 — Sistema visual y shell
- [x] Tokens implementados con contraste verificado en ambos temas.
- [x] Opciones de logo presentadas; ninguna se finaliza sin revisión.
- [x] Playwright configurado.
- [x] Rutas `/en` y `/es`, selector de idioma y de tema con preferencia recordada, sin parpadeo al cargar.
- [x] Navbar de cristal usable con teclado, táctil y móvil. *Táctil y móvil solo emulados.*
- [x] El propietario aprueba sistema visual y navegación.

### Fase 4 — Hero
- [x] Jerarquía de texto del plan; acciones de proyectos, CV, GitHub y LinkedIn solo con destinos verificados. *Faltan CV y enlaces: hoy solo se muestra "Ver proyectos".*
- [x] Contenido del hero visible y utilizable desde el primer render, sin esperar al 3D, con animaciones de entrada ligeras.
- [x] Intro completa una vez por sesión; no se repite al navegar.
- [x] 3D cargado de forma diferida; LCP y CLS medidos.
- [x] Aprobación visual y de rendimiento. *Provisional (2026-12-14): las decisiones estéticas finales y la optimización móvil se revisan con el portafolio completo; ver `ROADMAP.md`.*

### Fase 5 — Work Experience
- [x] Fechas, roles y descripciones cotejadas con los CV en EN y ES.
- [x] Experiencia ordenada por fecha de inicio, la más reciente primero.
- [x] Sin código, capturas, datos ni enlaces internos; sin logos de empresas.
- [x] Revisión de privacidad y contenido por el propietario, EN y ES. *Aprobación provisional (2026-12-14); quedan confirmaciones abiertas en `ROADMAP.md`.*

### Fase 6 — Personal Projects
- [x] Solo proyectos autorizados, con su estado real (en desarrollo o planeado). *Los cinco del encargo de la fase 6.*
- [x] Modal de cristal con gestión de foco y Escape, más enlace directo al caso de estudio.
- [ ] Caso de estudio: problema, contribución, decisiones, arquitectura, stack, retos y resultados verificados. *La plantilla los admite; solo el portafolio tiene contenido para casi todos. Ninguno tiene resultados.*
- [x] Sin enlaces rotos ni demos falsas.

### Fase 7 — Tech Stack, About y Contact
- [x] Bento por categorías, sin porcentajes ni carrusel; lo que está en aprendizaje se distingue.
- [x] About con la trayectoria del plan; foto solo con aprobación. *Sin foto.*
- [x] Contacto solo con datos aprobados, sin formulario. *Aún no hay ninguno aprobado.*
- [x] Motivo de cierre ligero, sin cargar una segunda escena costosa. *SVG y CSS.*
- [ ] Aprobación de contenido, bilingüe y visual.

### Fase 8 — Pulido
- [x] Transiciones y efectos sin scroll hijacking, simplificados en táctil y movimiento reducido. *Aprobación provisional (2026-12-14). Táctil solo emulado.*
- [x] Easter eggs que no ocultan contenido ni navegación.
- [x] Modo claro refinado, o aplazado con aprobación explícita. *Aplazado a la fase 9 con aprobación explícita (2026-12-14).*
- [x] Accesibilidad y rendimiento sin regresiones. *Laboratorio y axe; sin Safari, móvil físico, lector de pantalla ni Lighthouse.*

### Fase 9 — Calidad y lanzamiento
- [x] Vitest (lógica) y Playwright (flujos críticos) en verde. *Chromium y Pixel 7 emulado; Firefox no arranca en el equipo de desarrollo.*
- [x] Modo claro refinado (aplazado desde la fase 8).
- [x] Lista de revisión final de `ROADMAP.md` resuelta o aplazada con aprobación.
- [x] Revisión manual: escritorio y móvil emulado, ambos idiomas y temas, teclado, movimiento reducido, fallback. *Sin móvil físico, Safari ni lector de pantalla (documentado).*
- [x] SEO: títulos y descripciones localizados, Open Graph, JSON-LD, robots, sitemap, imagen social. *Canonical, hreflang y sitemap se activan con `SITE_URL` (fase 10).*
- [ ] Build de producción y Lighthouse registrados. *Build y métricas de laboratorio registrados; Lighthouse no se ejecutó (aplazado con aprobación).*
- [x] Auditoría de privacidad y seguridad (incluye historial y metadatos).
- [x] Limitaciones documentadas; el propietario aprueba (2026-12-15).

### Fase 10 — Despliegue
- [ ] Autorización para conectar cuentas y crear el remoto.
- [ ] Despliegue en el plan gratuito de Vercel; enlaces y comportamiento verificados en producción.
- [ ] Repositorio público solo tras aprobación y auditoría.

### Fase 11 — Asistente de IA (alcance aparte)
- [ ] Antes de implementar: proveedor y modelo, fuentes aprobadas, rechazo de afirmaciones sin respaldo, privacidad, anti-abuso, límites de uso, coste y pruebas.
- [ ] Decisión explícita del propietario.
