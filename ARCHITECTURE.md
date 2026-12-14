# Arquitectura

**Estado: aprobada en la fase 0.** Cambiarla requiere aprobación. Nada está instalado.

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

Sin base de datos, autenticación ni API. No se fijan números de versión hasta consultarlos al instalar.

## Entorno verificado (2026-12-14)

Windows 11 · PowerShell 5.1.26100 · Node 26.14.0 · npm 11.21.3 · Git 2.52.0 · Claude Code 2.1.346.

- Node 26 es LTS activo y Vercel lo lista como versión soportada. La documentación de Next.js pide Node ≥ 20.9.
- Sin verificar: compatibilidad de React Three Fiber con la versión de React que instale Next.js (comprobar en fase 2 con `npm view @react-three/fiber peerDependencies`).

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Redirige a `/en` o `/es` según la preferencia guardada; `/en` por defecto |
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
