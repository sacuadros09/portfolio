---
paths:
  - "src/**/*.{ts,tsx,css}"
  - "tests/**/*.ts"
  - "*.config.{js,mjs,ts}"
---

# Código

- TypeScript estricto; evita `any`.
- Componentes de servidor por defecto; `"use client"` solo donde haya interacción.
- Ningún texto visible escrito directamente en componentes: va en `i18n/` o `content/`, en EN y ES.
- La lógica de la escena vive en `scene/`; la lógica pura, en `lib/` con pruebas.
- No añadas dependencias sin justificarlo; dependencias que cambien el stack requieren aprobación.
- Antes de cerrar: lint, tipos, pruebas y build.
