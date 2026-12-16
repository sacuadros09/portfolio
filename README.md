# Fragmented Identity — portafolio de Santiago Cuadros Mateus

Portafolio profesional bilingüe (EN/ES) de Santiago Cuadros Mateus.

- **Producción:** https://santiago-cuadros.vercel.app (`/en` y `/es`; `/` redirige a `/en`).
- **Repositorio:** `sacuadros09/portfolio` en GitHub, **público** (decisión del propietario, 2026-12-16). **Sin licencia de código abierto**: se puede ver, pero todos los derechos quedan reservados. Las dependencias conservan sus licencias de terceros.
- **Hosting:** Vercel, plan **Hobby** (gratuito), proyecto `santiago-cuadros`, rama de producción `main`.

Stack: Next.js 16 (App Router, generación estática), React 19, Tailwind 4 y WebGL sin librerías 3D. Node 26.x (fijado en `package.json`). Gestor de paquetes: npm.

## Documentación

`PORTFOLIO_MASTER_PLAN.md` manda sobre todo lo demás. Después: `ROADMAP.md` (estado y resultados), `HANDOFF.md` (traspaso), `REQUIREMENTS.md`, `DESIGN_SYSTEM.md` y `ARCHITECTURE.md`. Las reglas del proyecto están en `CLAUDE.md` y `.claude/rules/`.

## Desarrollo local

```
npm install
npm run dev          # http://localhost:3000
npm run lint
npm run typecheck
npm test             # pruebas unitarias (Vitest)
npm run build        # build de producción
npm run test:e2e     # Playwright; compila con ENABLE_LAB=1 y usa el puerto 3100
```

Tras `npm run test:e2e` hay que volver a ejecutar `npm run build` para tener un build normal. Si el equipo va justo: `npx playwright test --workers=1`.

## Variables de entorno

| Variable | Dónde | Efecto |
|---|---|---|
| `SITE_URL` | Producción (Vercel) = `https://santiago-cuadros.vercel.app` | Activa canonical, `hreflang`, `metadataBase`, Open Graph, `sitemap.xml` y la URL de `robots.txt`. Sin ella no se genera nada de eso. |
| `NEXT_TELEMETRY_DISABLED` | Producción y Preview = `1` | Desactiva la telemetría de Next.js. |
| `ENABLE_LAB` | **No definir en producción** | Activa las rutas experimentales `/lab/*` (solo desarrollo y pruebas). |
| `ENABLE_ALL_PROJECT_ACTIONS` | **No definir en producción** | Solo con `ENABLE_LAB`; reabre «Vista rápida» y «Caso de estudio» para probar el código conservado. |

Ningún secreto ni dato personal va en variables ni en el repositorio. El contacto aprobado vive solo en `src/content/profile.ts`.

## Mantenimiento

- **Desplegar:** cada `git push` a `main` genera un despliegue de producción en Vercel (Hobby). Las demás ramas generan *previews* protegidas por inicio de sesión de Vercel. Un cambio solo de documentación también despliega.
- **Contenido:** textos en `src/i18n/` y `src/content/`, siempre en EN y ES. Los proyectos se abren con `availability` en `src/content/projects.ts` (hoy todas las acciones están cerradas y no existen páginas de caso de estudio).
- **CV públicos:** `public/cv/santiago-cuadros-cv-{en,es}.pdf`, derivados de los originales de `private/` (sin teléfono, metadatos ni parámetros `utm`). Si cambia el dominio o el CV, hay que regenerarlos con la misma limpieza y repetir la revisión de privacidad. Su enlace «Portfolio» apunta a `https://santiago-cuadros.vercel.app`.
- **Antes de empujar:** `npm run lint`, `npm run typecheck`, `npm test` y `npm run build`.
- **Revertir:** en Vercel, *Deployments* → despliegue anterior → *Promote to Production* (o `git revert` y push).
- **Dominio propio:** no hay ninguno; solo `*.vercel.app`. Comprar uno o subir de plan requiere decisión explícita del propietario.

## Privacidad

El repositorio es público y su historial completo se auditó antes de publicarlo (sin secretos, teléfono, metadatos, `private/` ni material de proyectos profesionales). Lo que se confirme en él es visible para cualquiera: antes de cada commit, revisa que no entre nada de lo siguiente.

Nunca en Git: `private/` (CV originales, foto de referencia), `.env*` (salvo `.env.example`), secretos, teléfono ni material de proyectos profesionales o del fellowship. Los únicos PDF rastreados son los dos CV públicos aprobados. Los casos de estudio no publicados no existen como página (404) y no están en el sitemap.

## Limitaciones conocidas

Ver `ROADMAP.md` («Validación de producción de la fase 10»). Resumen: sin vía de pausa para puntero/tacto en la escultura, Lighthouse sin ejecutar, Firefox/Safari/móvil físico/lector de pantalla sin probar.
