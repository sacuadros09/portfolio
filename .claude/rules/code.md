---
paths:
  - "src/**/*.{ts,tsx,css}"
  - "tests/**/*.ts"
  - "*.config.{js,mjs,ts,mts}"
---

# Código

- Antes de usar una API de Next.js, consulta la documentación de la versión instalada en `node_modules/next/dist/docs/`.
- TypeScript estricto; evita `any`.
- Componentes de servidor por defecto; `"use client"` solo donde haya interacción.
- Ningún texto visible escrito directamente en componentes: va en `i18n/` o `content/`, en EN y ES.
- La lógica de la escena vive en `scene/`; la lógica pura, en `lib/` con pruebas.
- No añadas dependencias sin justificarlo; dependencias que cambien el stack requieren aprobación.
- Antes de cerrar: lint, tipos, pruebas y build.
