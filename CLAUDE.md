# Fragmented Identity — instrucciones del proyecto

Portafolio profesional bilingüe (EN/ES) de Santiago Cuadros Mateus.

## Fuente de verdad

`PORTFOLIO_MASTER_PLAN.md` manda sobre cualquier otro documento. No lo modifiques sin aprobación explícita. Si algo lo contradice, detente y repórtalo.

## Mapa de documentación

| Archivo | Contenido | Cuándo leerlo |
|---|---|---|
| `ROADMAP.md` | Estado de fases y decisiones abiertas | Al empezar cualquier tarea |
| `REQUIREMENTS.md` | Requisitos y criterios de aceptación por fase | Antes de planear y antes de cerrar una fase |
| `DESIGN_SYSTEM.md` | Tokens, movimiento, accesibilidad | Antes de tocar UI |
| `ARCHITECTURE.md` | Stack, rutas, carpetas, decisiones | Antes de crear archivos o añadir dependencias |

## Forma de trabajo

- Una fase a la vez: leer, inspeccionar, proponer plan, implementar, verificar, reportar y **parar**. Nunca avances solo a la siguiente fase.
- Pide aprobación antes de cambiar diseño, alcance, privacidad, herramientas o arquitectura aprobados. Las decisiones pequeñas y reversibles se toman y se reportan.
- No inventes métricas, habilidades, credenciales, enlaces ni resultados.
- No afirmes que una verificación pasó si no la ejecutaste.
- No borres ni sobrescribas trabajo existente.

## Entorno

- Windows 11 y PowerShell 5.1. No asumas comandos exclusivos de Bash ni `python3`. En PowerShell 5.1 no existen `&&` ni `||`.
- Los scripts de `package.json` deben funcionar en Windows y en Linux (build de Vercel).
- Gestor de paquetes: npm. Antes de instalar, consulta la versión vigente con `npm view <paquete> version`.

## Idioma

- Documentación e informes al usuario: español.
- Identificadores de código y mensajes de commit (Conventional Commits): inglés.
- Contenido del sitio: inglés y español, siempre ambos.

## Git y privacidad

- Commits pequeños por fase aprobada. Sin remoto ni `push` sin autorización.
- Nunca en Git: secretos, foto de referencia original, CV sin aprobar, material de proyectos profesionales o del fellowship.

## Cierre de cada tarea

Informe en español y conciso: qué se hizo, por qué, resultado esperado frente al real, comandos y fallos, archivos cambiados, decisiones y pendientes. Explica brevemente los conceptos nuevos.
