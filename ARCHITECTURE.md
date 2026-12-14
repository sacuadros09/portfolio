# Arquitectura

**Estado: aprobada en la fase 0.** Cambiarla requiere aprobación. Instalado hasta la fase 1: framework, estilos y calidad.

## Stack

| Área | Elección | Cuándo se instala |
|---|---|---|
| Framework | Next.js (App Router), React, TypeScript estricto | Fase 1 |
| Estilos | Tailwind CSS | Fase 1 |
| Calidad | ESLint, `tsc --noEmit`, Vitest | Fase 1 (aprobado) |
| 3D | Three.js + React Three Fiber | Fase 2 |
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
- Sin verificar: compatibilidad de React Three Fiber con la versión de React que instale Next.js (19.3.1; comprobar en fase 2 con `npm view @react-three/fiber peerDependencies`).

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Redirige (307, `redirects` en `next.config.ts`) según la cookie `NEXT_LOCALE`; `/en` por defecto |
| `/[locale]` | Página única con las seis secciones |
| `/[locale]/projects/[slug]` | Caso de estudio estático y compartible |
| `/lab/fragmented-identity` | Prototipo; se retira o bloquea antes del lanzamiento |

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
  scene/                 # escena 3D: geometría, animación, fallback
  content/               # datos tipados: experiencia, proyectos, stack
  i18n/                  # locales, diccionarios y utilidades
  lib/                   # lógica pura y probada
public/                  # solo recursos aprobados para publicar
tests/e2e/
private/                 # ignorado por Git: foto de referencia, CV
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
- *Instancing:* dibuja muchos fragmentos con una sola llamada a la GPU.
- *DPR:* relación de píxeles de la pantalla; limitarla reduce el trabajo de la GPU.
