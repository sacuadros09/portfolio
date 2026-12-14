# Sistema de diseño — Premium Glass Motion / Fragmented Identity

Estética editorial tecnológica premium, con detalles lúdicos sin gamificar la navegación. Los valores son puntos de partida y se validan en la fase 3.

## Color — modo oscuro (aprobado en el plan)

| Token | Valor | Uso | Contraste sobre `#080A0F` / `#171A21` / `#162B40` |
|---|---|---|---|
| `canvas` | `#080A0F` | Fondo | — |
| `surface` | `#171A21` | Superficies | — |
| `depth` | `#162B40` | Profundidad | — |
| `silver` | `#A8ADB5` | Texto secundario | 8,78 / 7,72 / 6,40 |
| `accent` | `#72C7F0` | Acento, enlaces, foco | 10,51 / 9,24 / 7,67 |
| `text` | `#F5F5F5` | Texto principal | 18,16 / 15,97 / 13,25 |

Todos superan AA sobre fondos sólidos. Sobre cristal translúcido hay que medir el fondo compuesto real.

## Color — modo claro (aprobado en la fase 0)

El plateado (2,07) y el azul hielo (1,73) no son legibles sobre `#F5F5F5`, así que necesitan variantes.

| Token | Valor | Contraste sobre `#F5F5F5` |
|---|---|---|
| `canvas` | `#F5F5F5` | — |
| `surface` | `#FFFFFF` | — |
| `text` | `#14171F` | 16,43 |
| `silver` | `#4A515C` | 7,34 |
| `accent` | `#0F6489` | 6,01 |

En modo claro, `#72C7F0` queda solo como decoración.

## Tipografía

| Rol | Familia | Pesos propuestos |
|---|---|---|
| Títulos | Space Grotesk | 500, 700 |
| Cuerpo | Geist | 400, 500 |
| Detalles técnicos | JetBrains Mono | 400 |

Carga con `next/font` (autoalojada), subconjunto `latin`. Verificar licencia en la fase 3.

## Composición

- Hero "Cinematic Split" cercano al split convencional: texto editorial a la izquierda, escultura a la derecha, luz compartida, sin caja ni retrato tradicional. Los fragmentos pueden pasar al fondo sin tapar texto. En móvil se apila con el texto primero (propuesta).
- Experiencia: línea de tiempo vertical. Proyectos: showcase editorial y Bento cuando haya suficientes. Stack y About: Bento.

## Cristal

Translucidez, desenfoque sutil y borde fino. Fondo de respaldo opaco si no hay `backdrop-filter`. Pocas capas con blur a la vez (coste de GPU). El texto sobre cristal cumple AA en el peor fondo posible. Los bordes que identifican un control necesitan 3:1.

## Movimiento

- Scroll natural; sin scroll hijacking ni scroll forzado.
- El contenido del hero es visible desde el primer render; las animaciones de entrada son ligeras y no lo ocultan ni lo retrasan.
- Ensamblaje inicial ~2–3 s, una vez por sesión; el contenido es usable de inmediato.
- Opcionales: botones magnéticos, brillos que siguen el puntero, fragmentos decorativos dispersos, transiciones de página.
- Táctil: sin efectos de puntero. `prefers-reduced-motion`: estado final estático, sin flotación.
- Control visible para pausar el movimiento continuo.
- Motion para la interfaz, Three.js/R3F para la escena. No añadir otro sistema de animación sin aprobación.

## Firma: Fragmented Identity

- Fragmentos de cristal como geometría principal; partículas digitales escasas como detalle secundario.
- Negro y plata con reflejos azul hielo contenidos.
- Busto abstracto (cabeza y hombros), intencionalmente incompleto y sin rasgos faciales, basado en la referencia de cristal aprobada (generada con IA). No es foto, robot, avatar de juego ni maniquí.
- Se ensambla desde fragmentos flotantes y queda en flotación sutil. De vez en cuando unos pocos se desprenden y vuelven (nunca una explosión completa).
- Las piezas cercanas reaccionan suavemente al puntero y regresan. El scroll no lo desarma.
- En el cierre (Contact), una animación más pequeña y barata forma la marca personal.

## Prohibido

Contornos neón intensos, terminales falsas, animación de escribir y borrar, exceso de partículas, navegación tipo juego, intros largas y aspecto de plantilla genérica.

## Accesibilidad de interacción

- Foco visible con `accent` del tema activo.
- Objetivos táctiles de al menos 44×44 px (propuesta; AA exige 24×24).
- Modales con foco atrapado, Escape y retorno del foco.
- El estado nunca se comunica solo con color.
- `lang` correcto por idioma; lienzo con `aria-hidden`.

## Marca

Marca personal minimalista inspirada en fragmentos de cristal. No se finaliza sin revisión del propietario.
