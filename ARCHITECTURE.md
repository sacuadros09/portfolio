# Arquitectura

**Estado: aprobada en la fase 0; escena híbrida 2.5D aprobada en la fase 2.** Cambiarla requiere aprobación. Instalado hasta la fase 3: framework, estilos, calidad, escena, Motion y Playwright.

## SEO, idioma y cabeceras (auditoría de la fase 9)

- `src/lib/site.ts`: `siteUrl()` lee `SITE_URL` (build). Sin ella no hay canonical, hreflang, `metadataBase` ni sitemap; nunca se escribe un dominio en el código.
- `src/lib/seo.ts`: `pageMetadata()` (título, descripción, Open Graph, Twitter, alternates). `src/app/{robots,sitemap}.ts` y `[locale]/opengraph-image.tsx`.
- `src/lib/language.ts`: script en línea del selector de idioma (cookie + ruta + sección antes de la hidratación), incluido en `ThemeScript`.
- `next.config.ts`: cabeceras de seguridad; sin CSP (scripts en línea).

## Disponibilidad de acciones de proyecto

`Project.availability` (`preview`, `caseStudy`) decide, por proyecto, si «Vista rápida» y «Caso de estudio» están abiertas. Cerradas: botón deshabilitado en la tarjeta y sin página (`generateStaticParams` = `caseStudyProjects`). `ENABLE_ALL_PROJECT_ACTIONS=1` solo surte efecto con los labs activos, para probar el código conservado.

## Stack

| Área | Elección | Cuándo se instala |
|---|---|---|
| Framework | Next.js (App Router), React, TypeScript estricto | Fase 1 |
| Estilos | Tailwind CSS | Fase 1 |
| Calidad | ESLint, `tsc --noEmit`, Vitest | Fase 1 (aprobado) |
| Escena | Híbrido 2.5D en WebGL directo, sin librería 3D (sustituye a Three.js + React Three Fiber) | Fase 2 (aprobado) |
| Animación de UI | Motion | Cuando haga falta (fase 3 o 4) |
| E2E | Playwright | Fase 3 (aprobado) |
| Auditoría | Lighthouse, solo en laboratorio; sin analítica por ahora | Desde fase 2 |

Sin base de datos, autenticación ni API. Las versiones exactas están en `package-lock.json`.

### Instalado en la fase 1

Next.js 16.5.1 · React 19.3.1 · TypeScript 6.0.3 · Tailwind CSS 4.3.5 (`@tailwindcss/turbopack`) · ESLint 10.17.0 · Vitest 5.1.2 · Vite 8.4.3.

- **TypeScript 6, no 7:** `typescript-eslint` exige `<6.1.0`.
- **ESLint 10:** hay una advertencia de compatibilidad conocida (ver abajo).
- **`agentRules` y `agentUpgrade` desactivados:** Next.js no escribe `AGENTS.md` ni avisa de actualizaciones; las actualizaciones de seguridad se revisan con `npm audit`.
- **`cacheComponents` sin activar:** render estático clásico con `generateStaticParams`.

### Instalado en la fase 2

`sharp` 0.35.6, solo en desarrollo, para generar los recursos de la escena. Three.js, React Three Fiber y `@types/three` se probaron en las dos primeras versiones y se retiraron.

### Instalado en la fase 3

| Paquete | Tipo | Motivo |
|---|---|---|
| `motion` 15.0.2 | Producción | Previsto en el plan; microinteracciones de la barra |
| `@playwright/test` 1.66.0 | Desarrollo | Previsto; pruebas de flujos en navegadores |
| `@axe-core/playwright` 4.14.1 | Desarrollo | **Añadido:** auditoría automática de accesibilidad dentro de las pruebas |

- **Tema:** `data-theme` en `<html>`, oscuro por defecto; `ThemeScript` aplica el guardado antes de pintar y también en la página 404.
- **Idioma:** el selector guarda `NEXT_LOCALE` y recarga la página conservando la sección.
- **Marca y favicon:** `components/brand/mark.ts` es la única fuente; `app/icon.ts` genera el SVG al compilar.
- **404:** `[locale]/[...rest]` llama a `notFound()` para mostrar la página traducida.
- **Laboratorios:** `/lab/design-system` y `/lab/logos`, con la misma puerta que el de la escena; escritos en español, fuera de los diccionarios. La escena queda fijada en tema oscuro.
- **Pruebas E2E:** `npm run test:e2e` compila con `ENABLE_LAB=1` y sirve en el puerto 3100. Después hay que volver a ejecutar `npm run build` para tener un build normal.

### Escena Fragmented Identity

- **Híbrido 2.5D:** `scripts/build-glass-fragments.mjs` recorta la referencia de cristal en piezas que, sumadas, reconstruyen la imagen.
- **Recursos versionados:** `public/fragmented-identity/` (atlas e imagen estática, sin metadatos; una versión oscura y otra `-light`) y `scene/glass.json` (posición de las piezas, común a ambas). El sitio funciona sin `private/`; solo regenerar los recursos necesita la referencia. El material claro se calcula en `scripts/light-glass.mjs`.
- **Render:** WebGL directo, un cuadrado texturado por pieza; la animación corre en el vertex shader. En oscuro las piezas suman luz sobre el color de la página; en claro suman cristal premultiplicado sobre un lienzo transparente, así que los bordes encajan igual. Al cambiar de tema se cambia la textura sin reiniciar la animación.
- **Calidad:** el nivel del dispositivo limita el DPR; si bajan los FPS se reduce y, en último caso, se muestra la imagen estática (también con movimiento reducido o sin WebGL).
- **Ruta de laboratorio:** activa en `dev`; en un build solo con `ENABLE_LAB=1`. En un build normal responde 404 y no incluye el código de la escena, aunque los recursos de `public/` sí se sirven.

### Cambios aprobados respecto al plan maestro (2026-12-14)

`PORTFOLIO_MASTER_PLAN.md` se conserva sin cambios. El propietario aprobó:

| El plan dice | Se hace |
|---|---|
| Three.js / React Three Fiber si conviene | WebGL directo |
| Contornos reconocibles inspirados en el retrato | Busto sin rasgos, basado en una referencia de cristal generada con IA y aprobada para este portafolio |

El retrato original y la referencia completa siguen fuera de Git.

### Advertencia conocida de ESLint

`eslint-config-next` 16.5.1 incluye plugins que aún no declaran soporte para ESLint 10:

| Plugin | Rango declarado |
|---|---|
| `eslint-plugin-import` 2.32.0 | hasta `^9` |
| `eslint-plugin-jsx-a11y` 6.10.2 | hasta `^9` |
| `eslint-plugin-react` 7.37.5 | hasta `^9.7` |

| Señal | Qué es | ¿Falla algo? |
|---|---|---|
| `npm warn ERESOLVE overriding peer dependency` al instalar | Advertencia de metadatos | No; la instalación termina bien |
| `npm ls` marca `eslint@10.17.0` como `invalid` y sale con código 1 | La misma advertencia | Solo ese comando; no usarlo como puerta de CI |
| `npm ci --strict-peer-deps` falla con `ERESOLVE` | El conflicto en modo estricto | Sí, en modo estricto; no se usa |
| Mensajes `error` de `npm run lint` | Errores reales del código | Sí; hay que corregirlos |

No se usan `--force`, `--legacy-peer-deps`, `overrides` ni `.npmrc`: npm resuelve el conflicto con su comportamiento por defecto y muestra la advertencia. Las reglas de los tres plugins se probaron con código erróneo y respondieron; eso no garantiza todas sus reglas. La alternativa, ESLint 9, elimina la advertencia pero ya no tiene soporte. Revisar al actualizar `eslint-config-next`.

## Entorno verificado (2026-12-14)

Windows 11 · PowerShell 5.1.26100 · Node 26.14.0 · npm 11.21.3 · Git 2.52.0 · Claude Code 2.1.346.

- Node 26 es LTS activo y Vercel lo lista como versión soportada. La documentación de Next.js pide Node ≥ 20.9.

## Hero

- `components/sections/Hero.tsx` es de servidor; `HeroScene.tsx` carga la escena en diferido. Con movimiento reducido no se descarga el motor y se ve la imagen estática.
- `content/profile.ts` guarda enlaces y CV. `null` significa "sin aprobar" y no se muestra. Los CV aprobados van en `public/cv/`, sin metadatos.
- `app/hero.css` reúne la composición, la mezcla del lienzo y la entrada.
- El motor de la escena solo ganó la opción `startAssembled` (segunda visita); shaders y animación no cambiaron.
- `lib/intro.ts` marca `data-intro="seen"` antes de pintar, con `sessionStorage`.

## Experiencia

`content/experience.ts` reúne los datos en ambos idiomas; `lib/experience.test.ts` comprueba orden, periodos, idiomas y que no se publiquen contactos. `components/sections/Experience.tsx` es de servidor y no añade JavaScript; la animación está en `app/experience.css`.

## Proyectos

- `content/projects.ts` es la única fuente: texto en EN y ES, estado, tecnologías, imagen y enlaces opcionales y el caso de estudio. Cambiar un proyecto no requiere tocar componentes.
- **Añadir una imagen real:** copiarla a `public/` sin metadatos y rellenar `image`. Sustituye al dibujo conceptual.
- **Añadir enlaces:** `links.repository` y `links.demo`; solo se muestran si existen.
- **Ocultar:** `hidden: true` quita un proyecto. `HIDE_PLANNED_PROJECTS=1` en el build quita todos los planeados, con sus páginas.
- Las secciones vacías de un caso de estudio se listan como «Por documentar»; no se rellenan.
- El modal (`ProjectPreview`) es el único código de cliente de la sección.

## Stack, About y Contact

- `content/stack.ts`: cada tecnología declara su respaldo (`experience`, `cv` o `project`) y si se está aprendiendo. `lib/stack.test.ts` comprueba que lo practicado exista en un rol o proyecto y que ninguna tecnología propuesta entre como habilidad.
- **Iconos:** `simple-icons` (CC0) es dependencia de desarrollo; `node scripts/tech-icons.mjs` copia solo los trazados usados a `content/tech-icons.ts`. Sin logo disponible se usa un monograma o dos fragmentos.
- `content/about.ts`: relato y datos personales aprobables; `photo` es `null` hasta tener permiso.
- `content/profile.ts`: única fuente de GitHub, LinkedIn, correo y CV para hero, Contact y footer. `null` no se muestra.
- **Cierre:** `brand/FragmentAssembly.tsx` anima las piezas de `brand/mark.ts` con SVG y CSS; para cambiar el logo basta editar ese archivo. Es el único código de cliente nuevo.
- `/lab/contact` muestra Contact y footer con datos ficticios.

## Movimiento

`app/motion.css` reúne transiciones de página, revelados, reflejos, fragmentos y respuestas a hover. El código de cliente nuevo se limita a `GlassLight` (posición del puntero) y `ConsoleNote`. Las transiciones entre páginas son nativas del navegador: los enlaces siguen siendo cargas normales.

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Redirige (307, `redirects` en `next.config.ts`) según la cookie `NEXT_LOCALE`; `/en` por defecto |
| `/[locale]` | Página única con las seis secciones |
| `/[locale]/projects/[slug]` | Caso de estudio estático y compartible |
| `/lab/fragmented-identity`, `/lab/design-system`, `/lab/logos`, `/lab/hero`, `/lab/contact` | Herramientas de revisión; 404 en un build normal |

## Carpetas

```
src/
  app/
    [locale]/            # layout, página y projects/[slug]
    lab/                 # prototipo aislado
  components/
    layout/              # navbar, selectores, footer
    sections/            # hero, experience, projects, stack, about, contact
    ui/                  # primitivas (botón, tarjeta, modal)
    brand/               # marca (mark.ts, Logo.tsx) y conceptos del laboratorio
  scene/                 # escena: plano de piezas, render, animación, fallback; shatter.ts: reglas del tornado de cristal al hacer clic
  content/               # datos tipados: experiencia, proyectos, stack
  i18n/                  # locales, diccionarios y utilidades
  lib/                   # lógica pura y probada
public/                  # solo recursos aprobados para publicar
  fragmented-identity/   # atlas e imagen estática de la escultura
scripts/                 # generación de recursos (no se ejecuta en el build)
tests/e2e/
private/                 # ignorado por Git: retrato original, referencia de cristal, CV
```

## Decisiones de diseño técnico

1. **Render estático** por defecto; componentes de cliente solo donde haya interacción.
2. **i18n propio y tipado**, sin librería: dos idiomas y contenido estático. Un tipo compartido hace fallar el build si falta una traducción.
3. **Preferencia de idioma** en cookie; **tema** en `localStorage` con un script mínimo previo al render para evitar parpadeo.
4. **Escena aislada** en `scene/`, cargada con `dynamic(..., { ssr: false })` desde un componente de cliente. Un póster estático ocupa el mismo espacio (sin CLS) y sirve de fallback.
5. **Contenido del hero en HTML desde el servidor**, visible en el primer render; las animaciones de entrada son ligeras y no retrasan el contenido.
6. **Modal** con `<dialog>` nativo; el caso de estudio es una ruta independiente (sin rutas interceptadas).
7. **Contenido** en archivos TypeScript; sin CMS.

## Conceptos

- *Componente de servidor:* se renderiza antes de llegar al navegador y no añade JavaScript.
- *Atlas:* una sola imagen con todos los fragmentos, para dibujarlos con una sola llamada a la GPU.
- *DPR:* relación de píxeles de la pantalla; limitarla reduce el trabajo de la GPU.
