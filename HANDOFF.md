# Traspaso — Fragmented Identity (2026-12-16, fase 10 completada)

Para retomar en una sesión nueva sin el contexto anterior. Si algo contradice a `PORTFOLIO_MASTER_PLAN.md`, manda el plan.

## Repositorio público (2026-12-16)

`sacuadros09/portfolio` se hace **público** por decisión del propietario, tras una auditoría de solo lectura sin riesgos bloqueantes. **Sin licencia** (derechos reservados), historial intacto. Cada commit a partir de ahora es público: nada de `private/`, CV originales, teléfono, secretos ni material de proyectos profesionales; los cambios a `main` despliegan en producción. Los repositorios antiguos (`Portfolio-no-sirve`, `Portafolio-final-no-sirve`) siguen privados y no se tocaron. *Secret scanning*, protección de push y alertas de Dependabot están **activados** (0 alertas); las actualizaciones automáticas de dependencias siguen desactivadas.

## Fase 10 completada (2026-12-16)

**Producción:** https://santiago-cuadros.vercel.app (proyecto Vercel `santiago-cuadros`, plan Hobby, rama `main`, despliegue de `34a640b`; repositorio privado `sacuadros09/portfolio`). Resultados, limitaciones y lo no verificado: `ROADMAP.md` («Validación de producción de la fase 10»). Mantenimiento: `README.md`. Todo está empujado y sincronizado; cada push a `main` despliega de nuevo. **La fase 10 está completada** (repositorio público sin licencia, producción en READY, seguridad de GitHub activada). **No empezar la fase 11 sin aprobación explícita.**

## Fase 10.2 (histórico, 2026-12-16)

Los CV ya apuntan a `https://santiago-cuadros.vercel.app` y están en GitHub. **Falta que el propietario importe el repositorio a mano en Vercel** con la configuración exacta de `ROADMAP.md` («Fase 10.2»). Claude no crea ni despliega proyectos de Vercel (su integración con GitHub falla) ni toca los existentes. Cuando el propietario avise: comprobar el despliegue y registrar resultados. No empezar la 10.3 sin aprobación.

## Fase 10.1 completada (2026-12-16)

Repositorio **privado** `sacuadros09/portfolio` creado; `origin` = `https://github.com/sacuadros09/portfolio.git`; `main` enviada y sincronizada. Los repositorios antiguos (`Portfolio-no-sirve`, `Portafolio-final-no-sirve`) los renombró el propietario y no se tocaron. **Vercel sin conectar; no empezar la fase 10.2 sin aprobación.** Pendiente para el despliegue: `SITE_URL`, enlace «Portfolio» de los CV, `NEXT_TELEMETRY_DISABLED=1`.

## Cierre de la fase 9 (aprobada 2026-12-15)

Decisiones finales, bloqueos reales de la fase 10, mejoras aplazadas y limitaciones de prueba: `ROADMAP.md`, «Cierre de la fase 9». **No empezar la fase 10 sin aprobación explícita del propietario** (ver «Para empezar la fase 10» más abajo).

## Auditoría técnica (fase 9) — confirmada

Resultados completos, limitaciones y bloqueos en `ROADMAP.md`, «Auditoría técnica de la fase 9». Cambios sin commit: `src/lib/{language,site,seo}.ts` (+ `language.test.ts`), `src/app/{robots,sitemap}.ts`, `src/app/[locale]/opengraph-image.tsx`, metadatos en `layout.tsx` y `projects/[slug]/page.tsx`, JSON-LD en `page.tsx`, `meta.jobTitle` en el diccionario, cabeceras en `next.config.ts`, `.env.example`, `ThemeScript.tsx`, `LanguageSwitch.tsx`, `tests/e2e/{audit,preferences}.spec.ts`. **No se empezó la fase 10.** Firefox no arranca en este equipo (código 255): reparar con `npx playwright install firefox` antes de repetir la prueba del selector allí.

## Hero sin controles visibles (aprobado y confirmado en un commit local)

Auditoría confirmada en `103da60`. Después: «Fragmentar» y «Pausa/Reproducir» salen de la vista (`src/app/hero.css`, regla `[data-controls]:not(:focus-within)`); siguen en el DOM, se anuncian y aparecen al recibir foco. La escultura, sus tiempos y efectos no cambiaron; movimiento reducido y fallback sin cambios. Pruebas: `hero.spec.ts` (foco muestra, Enter pausa/reanuda, desenfocar oculta; sin controles permanentes) en Chromium y móvil. Capturas `53-*`. **Consideración de accesibilidad pendiente (documentada, no corregida):** quien usa ratón o tacto no tiene un control para pausar (hoy: `prefers-reduced-motion`, parada fuera de pantalla y en pestaña oculta). No reintroducir controles visibles; cualquier vía nueva requiere aprobación.

## Proyectos con acciones cerradas (aprobado y confirmado en un commit local)

Decisión del propietario: cinco tarjetas visibles; «Caso de estudio» y «Vista rápida» cerrados en todas. Banderas por proyecto en `src/content/projects.ts` (`availability`), helpers `isPreviewOpen`/`isCaseStudyOpen`/`caseStudyProjects`/`findCaseStudy`; la página de caso de estudio solo se genera para los abiertos (404 y fuera del sitemap en los demás). Modales y casos conservados; se prueban con `ENABLE_ALL_PROJECT_ACTIONS=1 ENABLE_LAB=1` (ver `tests/e2e/availability.ts`). Detalle y resultados en `ROADMAP.md`. Experience sin cambios; sin «Top 3 %» en la web.

**Bloqueos restantes:** `SITE_URL` y enlace «Portfolio» de los CV (tras el despliegue); confirmar privacidad (pipeline fintech, «top 3 %» en el CV, Cali, idiomas); Firefox no arranca en este equipo; Lighthouse sin ejecutar; Safari, móvil físico y lector de pantalla sin probar; vía de pausa para puntero/tacto.

## Para empezar la fase 10 (necesita autorización)

Necesario: (1) autorizar el remoto de GitHub (`portfolio`, privado al inicio) y el `push`; (2) autorizar la conexión con Vercel y el despliegue en el plan gratuito; (3) con la URL de producción, definir `SITE_URL` y **regenerar los dos CV públicos con el enlace «Portfolio» actualizado** (misma limpieza: sin teléfono, metadatos ni `utm_source`) y repetir su revisión; (4) `NEXT_TELEMETRY_DISABLED=1` y revisión de las condiciones del plan gratuito; (5) tras el despliegue, comprobar enlaces, CV, cabeceras, sitemap y robots en producción. Antes de hacer público el repositorio: auditoría de historial y activos (ya limpia a fecha de hoy).

## Siguiente tarea

La **fase 9 está cerrada y aprobada** (2026-12-15) con limitaciones documentadas. **No empezar la fase 10 ni hacer push o despliegue sin aprobación explícita.** El resto de esta sección es el historial de los bloques de la fase 9.

- Aprobado: logo SCM y su ensamblaje, barra sin nombre visible, oscuro por defecto, claro opción C con su paleta refinada, escultura en ambos temas, giro hacia el puntero, tornado de cristal y su reconstrucción corregida, respuesta vertical sutil.
- Mejora futura **opcional, no implementada**: un verdadero vórtice sobre el eje vertical.
- **Bloque 3 aprobado y confirmado en un commit local:** About (composición, tarjetas, biografía), Projects y Tech Stack sin modificaciones. `contactPlacement` / `linksFor()` en `src/lib/contact.ts` están preparados pero sin conectar al Hero, Contact ni Footer, y sin URLs.
- **Bloque 2 (Experience) aprobado** y confirmado en un commit local: orden por relevancia, sin subtítulo, −15 % de separación e iconos monocromos. Proyectos y Tech Stack aprobados sin rediseño.
- Color del claro: logo `#243447`, acento `#2D5980`, tokens en `globals.css` y explicación en `DESIGN_SYSTEM.md`. Sin dorado.
- Las capturas llegan hasta la `54-*`; la siguiente es la `55-…`.
- `npm run lint` recorre `private/handoff-tools/*.cjs` y falla; `npx eslint --ignore-pattern "private/**"` pasa.

## Para empezar

1. Leer `CLAUDE.md`, este archivo, `ROADMAP.md` (incluye la «Lista de revisión final»), `DESIGN_SYSTEM.md`, `REQUIREMENTS.md`, `ARCHITECTURE.md`.
2. Reglas: `.claude/rules/privacy.md`, `design.md`, `code.md`, `accessibility-performance.md`.
3. Skills (`.claude/skills/`): `visual-review`, `scene-performance`, `phase-verification`.
4. `git status`: hay cambios sin commit que **no** se deben perder.
5. Servidor: comprobar el puerto 3000 antes de lanzar `npm run dev`.

## Forma de trabajo acordada

- Informes en español y concisos; código y commits en inglés (Conventional Commits).
- Sin commit, push, remoto ni despliegue sin petición expresa.
- No borrar ni sobrescribir capturas de revisión: nombres nuevos y **rutas explícitas**, sin comodines ni variables en operaciones de archivos.
- Máximo dos trabajadores de navegador.
- Entorno: Windows 11, PowerShell 5.1 (sin `&&`); Git Bash disponible; sin `python3` (sí `python`).

## Estado de las fases

| Fase | Commit | Estado |
|---|---|---|
| 0 Documentación | `b449533` | Aprobada |
| 1 Scaffold | `e16b743` | Aprobada |
| 2 Prototipo Fragmented Identity | `258642d` | Aprobada provisionalmente |
| 3 Diseño y navbar | `ba557c4` | Aprobada |
| 4 Hero | `01337f5` | Aprobada provisionalmente |
| 5 Experiencia | `42e9519` | Aprobada provisionalmente |
| 6 Proyectos | `6dc9f84` | Aprobada provisionalmente |
| 7 Stack, About, Contact | `970e2ed` | Aprobada provisionalmente |
| 8 Movimiento y Easter eggs | `aecf048` | Aprobada provisionalmente |
| 9 Revisión visual, pruebas, SEO | ver `git log` | **Aprobada** (2026-12-15), con limitaciones |
| 10 Despliegue / 11 Asistente | — | Pendiente / aplazada |

## Git

- Commit local del bloque 1: `feat: finalize visual identity themes and interactive sculpture` (sobre `aecf048`). Sin remoto, sin push, sin despliegue.
- Al hacerlo el árbol quedó limpio. `private/` (capturas, CV, referencia, herramientas) y los resultados de pruebas siguen ignorados por Git.

| Grupo | Archivos |
|---|---|
| Logo y barra | `src/components/brand/{mark.ts,Logo.tsx,FragmentAssembly.tsx}`, `src/components/layout/{Navbar.tsx,Footer.tsx}`, `src/app/closing.css` |
| Hero claro (opción C) | `src/app/hero.css`, `src/components/sections/{Hero.tsx,HeroScene.tsx}`, `src/i18n/dictionaries.ts` |
| Escultura interactiva | `src/scene/{FragmentedIdentity.tsx,SceneCanvas.tsx,renderer.ts,shaders.ts,settings.ts}`, **nuevos:** `src/scene/{shatter.ts,shatter.test.ts}`; deslizador «Giro» en `src/app/lab/fragmented-identity/LabClient.tsx` |
| Recursos de la escultura | `scripts/build-glass-fragments.mjs`, **nuevos:** `scripts/light-glass.mjs`, `public/fragmented-identity/{atlas-light.webp,poster-light.webp}` (sin EXIF, XMP ni ICC) |
| Pruebas | `src/lib/{mark,stack,contrast}.test.ts`, `tests/e2e/{hero,projects}.spec.ts` |
| Documentación | `ROADMAP.md`, `DESIGN_SYSTEM.md`, `ARCHITECTURE.md`, `HANDOFF.md` |

## Decisiones visuales aprobadas

- Tipografías (Space Grotesk, Geist, JetBrains Mono), paleta y sistema de diseño.
- **Modo oscuro por defecto** para quien llega por primera vez, aunque su sistema sea claro (`src/lib/theme.ts`). El modo claro es la alternativa secundaria.
- **El modo oscuro se conserva exactamente como está.**
- Composición y tipografía actuales del hero.
- **Logo personal SCM**, en colores monocromos.
- **Barra sin el nombre visible**; el nombre queda para lectores de pantalla.
- Animación de ensamblaje del logo al cierre y Easter eggs.
- Secciones de fases 5 a 8, de forma provisional.

## Fase 9: lo hecho

### Logo SCM

- Vectorizado desde `private/logo-marca.png` (188 × 153 px) en `src/components/brand/mark.ts`, cortado en 6 fragmentos que encajan (marco ×2, monograma ×3, M).
- Variantes: `full` (con marco: footer y cierre), `compact` (SC + M: barra), `mini` (solo SC: favicon, `faviconSvg()` sobre fondo oscuro).
- `Logo.tsx` pinta con `currentColor`. Un color propio exigiría tocar `Logo.tsx`, `FragmentAssembly.tsx`, `faviconSvg()` y el contraste en ambos temas.
- Regenerar trazados: `private/handoff-tools/logo-trace/` (`split.py`, `slice.py`, `trace.cjs`, `mark9.cjs`). Usan Pillow y el paquete `potrace`, instalado aparte en una carpeta temporal; no es dependencia del proyecto. Las rutas internas apuntan a la carpeta temporal antigua y hay que ajustarlas.
- El PNG es de baja resolución: hay leves irregularidades en grande. Pedir SVG, AI o PDF.

### Modo claro

| Opción | Qué era | Resultado |
|---|---|---|
| Original (fases 4–8) | Hero oscuro con borde fracturado | El propietario pidió revisarlo |
| A | Panel oscuro enmarcado, barra clara | **Rechazada** |
| B | Hero oscuro a todo el ancho con degradado hacia la página | **Rechazada** |
| **C** | Hero completamente claro con escultura de material propio | **Base preferida**; falta refinar color |

Cómo está hecha la opción C:

- **Fondo:** bloque «The light theme's own stage» al final de `src/app/hero.css` (plata, azul hielo, dos reflejos diagonales, sombra bajo la escultura; variante para < 1024 px). Sin superficies oscuras y sin costura con «Experiencia».
- **Cristal:** `scripts/light-glass.mjs` (rampas `sapphire` y `silver`, curva de alfa). Para cambiar el color: editarlo y ejecutar `node scripts/build-glass-fragments.mjs` (necesita `private/glass-reference.png`). Los archivos oscuros deben quedar sin cambios en `git status`.
- **Motor:** mismo lienzo y animación; textura según `data-theme`, atributo `data-glass` en la escena; no repite el ensamblaje al cambiar de tema. El lienzo ahora admite transparencia en ambos temas; el oscuro se comprobó idéntico.
- **Barra:** sigue el tema; se eliminó el cambio a oscuro sobre el hero (`useOverStage` y `data-stage`).
- **Colores del tema claro:** `src/app/globals.css`, bloque de tema claro. `src/lib/contrast.test.ts` los vigila.

### Escultura interactiva (aprobada)

- **Giro hacia el puntero:** pseudo-rotación en el shader (`uTilt`), ~10° horizontal y ~4,5° vertical; ajustable con `settings.tilt`.
- **Tornado de cristal:** `uShatter` en `shaders.ts`; duración y reglas (clics repetidos ignorados, pausa, ensamblaje, fuera de pantalla) en `src/scene/shatter.ts`, con pruebas. 4,3 s: expansión 0–0,7 s, órbita 0,5–3,5 s (una vuelta exacta), atracción 1,7–3,9 s. Se cronometra con reloj real (`performance.now()`), no por fotogramas.
- **Teclado:** botón «Shatter» / «Fragmentar» junto a «Pause»; `aria-disabled` en pausa. Con movimiento reducido o sin WebGL no hay lienzo ni botón.
- `FragmentedIdentity` expone `data-lost="fps" | "failure"` cuando cae al póster; las pruebas solo omiten el caso `fps` (equipo lento) y fallan ante `failure`.
- **Mejora futura opcional, no implementada:** vórtice sobre el eje vertical verdadero.

### Capturas

`private/review-fase9/` (ignorada por Git): `1`–`8` opción A, `09`–`13` opción B, `14`–`20` opción C, `21` oscuro, `22`–`35` color del claro, `36`–`43` giro y tornado, `44-final-*` revisión final (4 anchos × EN/ES × 2 temas, movimiento reducido y sin WebGL). La siguiente es la `45-…`.

## Validación del bloque 1 (2026-12-15)

| Comprobación | Resultado |
|---|---|
| Lint (`npx eslint --ignore-pattern "private/**"`), tipos, build | Sin errores |
| Pruebas unitarias | 49 de 49 |
| Suite completa de navegador (Chromium, Firefox, móvil) | 235 pasan, 14 omitidas por diseño (tacto, WebGL solo en Chromium, menú móvil), 0 fallos |
| Pruebas de clic y toque, 5 repeticiones, Chromium y móvil | 30 pasan, 10 omitidas por diseño, 0 fallos |
| Revisión responsive, 360 / 768 / 1280 / 1920 px, EN y ES, ambos temas | Sin desbordes laterales; WebGL activo; controles sin solaparse con el título |
| Movimiento reducido (390 y 1280 px, ambos temas) | Póster estático, sin lienzo ni botones nuevos |
| WebGL desactivado (ambos temas) | Fallback con imagen; el texto y la navegación funcionan |
| Fuera de pantalla | El bucle pasa de `always` a `never` |
| Oscuro en reposo | Idéntico píxel a píxel con la escena en pausa (antes y después del tornado) |

**Rendimiento** (build de producción, Chromium con pantalla a 144 Hz, laboratorio, equipo en reposo; no son datos de campo). El «antes» es el mismo código sin el tornado:

| Perfil | FPS en reposo | FPS con cursor | FPS durante el tornado | p95 de fotograma en el tornado |
|---|---|---|---|---|
| Escritorio, oscuro / claro: antes | 144 / 144 | 144 / 144 | 144 / 144 | 7,1 / 7,1 ms |
| Escritorio, oscuro / claro: ahora | 144 / 142 | 144 / 142 | 144 / 143 | 7,1 / 7,1 ms |
| Móvil CPU 4×, oscuro / claro: ahora | 145 / 145 | 145 / 145 | 144 / 144 | 7,1 / 7,1 ms |

Carga (`perfhero`, 6 pasadas por perfil, mediana): LCP 192 ms oscuro y 188 ms claro en escritorio; 608 / 508 ms en móvil con CPU 4×; CLS 0,0000; bloqueo 23–30 ms en escritorio y 141–174 ms en móvil; transferido 437 KB oscuro y 553 KB claro. Una primera pasada coincidió con otras tareas y dio 100–124 FPS; se repitió con la máquina en reposo. **Medir en reposo.**

Scripts en `private/handoff-tools/validacion/`; capturas base del oscuro en `private/handoff-tools/baseline-oscuro/`. Guardan en la carpeta donde estén: copiarlos a una carpeta temporal antes de ejecutarlos, para no escribir sobre la base. `canvasdark.cjs` y `dark9.cjs` reciben un prefijo; `perfhero.cjs`, una etiqueta, y necesita `npm run build` previo.

`npm run test:e2e` compila con `ENABLE_LAB=1`; ejecutar `npm run build` después. La suite completa conviene en segundo plano.

## Errores y limitaciones conocidos

- **Selector de idioma:** un clic antes de la hidratación pierde la sección y no guarda la cookie; causa un fallo intermitente en Firefox (`tests/e2e/preferences.spec.ts`). No apareció en la última suite, pero **no está corregido**: no se enmascara ni se omite.
- En equipos sin GPU (WebGL por CPU) la escena puede caer al póster por FPS bajos; es el comportamiento previsto. Las pruebas de clic solo omiten ese caso (`data-lost="fps"`).
- Cualquier clic dentro del lienzo dispara el tornado, no solo sobre la silueta. El lienzo muestra `cursor: pointer`, también en pausa.
- La respuesta vertical es sutil a propósito (~3–5 px de media en el pelo entre clic alto y bajo; fragmentos sueltos hasta ~40 px).
- La opción C añade ~116 KB en modo claro (`atlas-light` 187 KB frente a 68 KB del oscuro). Reducible con pérdida de nitidez.
- El cristal claro es más sutil que el oscuro.
- Sin probar: Safari, móvil físico, lector de pantalla, Lighthouse, pestaña oculta con la escena activa (solo por lectura del código) y aspecto visual del claro en Firefox.

## Pendiente de decidir o refinar

- Logo original vectorial (SVG, AI o PDF).
- Referencia de la escultura al doble de resolución, demora de aparición y posición en móvil.
- Opcional: vórtice vertical verdadero.
- **Bloquean el lanzamiento:** correo, GitHub y LinkedIn públicos; CV públicos en EN y ES sin teléfono ni metadatos; revisión de privacidad; contenido del caso de Batalla Naval; publicar o no los proyectos planeados.
- El resto, priorizado en `ROADMAP.md`, «Lista de revisión final» (SEO, Lighthouse, dispositivos reales, accesibilidad con lector de pantalla, etc.).

## Privacidad

`private/` nunca va a Git ni a `public/`: foto, CV, logos originales y referencia de la escultura. Los CV contienen teléfono y correo: no repetirlos en informes. `PORTFOLIO_MASTER_PLAN.md` no se modifica (SHA-256 empieza por `94875cd90234721e`).

## Bloque 4 — Enlaces profesionales y CV (aprobado, commit local)

- `src/content/profile.ts` es la única fuente de contacto: GitHub, LinkedIn y correo aprobados; CV por idioma en `public/cv/santiago-cuadros-cv-{en,es}.pdf`.
- **Hero:** "Ver proyectos" es el único CTA. Sin botón de CV ni iconos de perfil (decisión del propietario); `Hero` ya no recibe `profile` ni `locale`.
- **Contacto** (aprobado tal cual): correo principal, GitHub, LinkedIn y Descargar CV; sin mensaje de "pendiente". **Pie:** mínimo (marca, nombre y rol, año, «Volver arriba»), sin enlaces profesionales ni en los casos de estudio; todo vive solo en Contacto.
- `contactPlacement` solo define `contact`; el Hero y el pie no tiene destinos a propósito.
- PDFs públicos: derivados de los originales de `private/` (intactos) sin teléfono, sin Info/XMP/Producer, sin `utm_source`, sin objetos huérfanos ni actualizaciones incrementales; LinkedIn con el enlace aprobado. `.gitignore` solo exceptúa esos dos archivos; `/private/` sigue excluido.
- Pendiente: el enlace "Portfolio" del CV aún apunta a `portafolio-final-zeta.vercel.app`; actualizar tras el despliegue (hay que regenerar los PDF).
