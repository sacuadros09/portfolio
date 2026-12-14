---
name: phase-verification
description: Verifica y cierra una fase del roadmap antes de pedir aprobación. Úsala al terminar el trabajo de una fase o cuando se pregunte si una fase está lista.
---

# Verificación de fase

1. Lee la fase actual en `ROADMAP.md` y sus criterios en `REQUIREMENTS.md`.
2. Ejecuta los scripts que existan en `package.json` (lint, tipos, pruebas, build). Anota comando y resultado real.
3. Marca cada criterio: cumplido (con evidencia), no cumplido o no probado.
4. Ejecuta `git status` y confirma que no hay secretos, CV, fotos privadas ni salidas de build.
5. Actualiza el estado en `ROADMAP.md` a "En revisión", nunca a "Aprobada" sin respuesta del propietario.
6. Informa en español y detente. No empieces la fase siguiente.
