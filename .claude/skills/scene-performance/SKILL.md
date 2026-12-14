---
name: scene-performance
description: Mide el rendimiento de la escena 3D y de la carga de página. Úsala al comparar técnicas del prototipo o tras cambiar la escena.
---

# Rendimiento de la escena

1. Mide sobre el build de producción, no sobre `next dev`.
2. Registra dispositivo, navegador, resolución, DPR y red.
3. Anota: FPS en ensamblaje y en reposo, llamadas de dibujo, triángulos, JS de la escena, LCP, CLS, TBT.
4. Comprueba que el render se detiene fuera de pantalla y con la pestaña oculta.
5. Comprueba fallback y movimiento reducido.
6. Compara con los presupuestos de `REQUIREMENTS.md`. Si no se cumplen, propone qué simplificar (fragmentos, materiales, DPR, efectos).

Las cifras de laboratorio no son datos de campo; indícalo en el informe.
