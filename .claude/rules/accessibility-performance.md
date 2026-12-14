---
paths:
  - "src/components/**"
  - "src/scene/**"
  - "src/app/**"
---

# Accesibilidad y rendimiento

- HTML semántico, teclado completo, foco visible y gestionado, Escape en modales.
- Respeta `prefers-reduced-motion`; el movimiento continuo se puede pausar.
- Lienzo decorativo con `aria-hidden`; texto y navegación nunca dependen de WebGL.
- La escena se carga de forma diferida, se pausa fuera de pantalla o en pestaña oculta y limita el DPR.
- Reserva espacio para evitar saltos de diseño.
- Presupuestos en `REQUIREMENTS.md`; no declares cumplimiento sin medir.
