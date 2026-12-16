# Sistema de diseño — Premium Glass Motion / Fragmented Identity

Estética editorial tecnológica premium, con detalles lúdicos sin gamificar la navegación. Los valores viven en `src/app/globals.css`; esta página explica su uso. Muestrario local: `/lab/design-system`.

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

## Color — modo claro (variantes aprobadas en la fase 0, ajustadas en la fase 9)

Una sola familia de azules fríos: azul pizarra para acciones y estados, azul marino pizarra para la marca, y plata, azul hielo y gris azulado para la luz. El plateado (2,07) y el azul hielo (1,73) del oscuro no son legibles sobre `#F5F5F5`.

| Token | Valor | Contraste sobre `#F5F5F5` / `#FFFFFF` / `#E3E8EF` |
|---|---|---|
| `ink` | `#14171F` | 16,43 / 17,92 / 14,55 |
| `muted` | `#475264` | 7,24 / 7,90 / 6,41 |
| `accent` | `#2D5980` | 6,75 / 7,36 / 5,98 |
| `mark` | `#243447` | 11,62 / 12,67 / 10,29 |

En modo claro, `#72C7F0` no se usa. Sin dorado por ahora.

## Tokens implementados

La fuente es `src/app/globals.css`.

| Token (Tailwind) | Oscuro | Claro | Uso |
|---|---|---|---|
| `canvas` | `#080A0F` | `#F5F5F5` | Fondo |
| `surface` | `#171A21` | `#FFFFFF` | Superficies sólidas |
| `depth` | `#162B40` | `#E3E8EF` | Profundidad |
| `ink` (el `text` de las tablas) | `#F5F5F5` | `#14171F` | Texto |
| `muted` (`silver`) | `#A8ADB5` | `#475264` | Texto secundario |
| `accent` / `on-accent` | `#72C7F0` / `#080A0F` | `#2D5980` / `#FFFFFF` | Acento y texto sobre él |
| `line` | `rgb(168 173 181 / 0.18)` | `rgb(36 52 71 / 0.13)` | Bordes decorativos |
| `line-strong` | `#686F7B` | `#778296` | Bordes de controles (≥ 3:1) |
| `mark` | `#F5F5F5` | `#243447` | Logo y sección activa de la barra |
| `nav-active` / `nav-line` | acento al 12 % / `line` | azul hielo al 16 % / azul al 24 % | Píldora de la sección activa |
| `glow` | `accent` | azul acero al 50 % | Halos de línea de tiempo y estado |
| `shard` | acento al 60 % | azul gris al 45 % | Fragmentos decorativos |
| `mark-glow` / `contact-glow` | acento al 35 % / 16 % | azul hielo al 22 % / 24 % | Luz del cierre |
| `stage-*` | — | ver `globals.css` | Luz, reflejos y sombra del hero claro (`hero.css`) |

- **Cristal:** `.glass` (tarjetas, translúcido), `.glass-bar` (modal, casi opaco) y `.glass-nav` (barra: tinte `rgb(14 17 23 / 0.8)` en oscuro y blanco al 78 % en claro, desenfoque de 20 px). El contraste de la barra lo garantiza la opacidad sola, porque un navegador puede aceptar el desenfoque y no pintarlo. Sin `backdrop-filter` o con transparencia reducida, pasan a sólido.
- **Luz ambiental:** dos degradados radiales fijos, sin animación ni imágenes.
- **Escala:** `text-display`, `text-title`, `py-section`, `max-w-page`, `rounded-card`, `shadow-glass`.
- **Contraste:** `src/lib/contrast.test.ts` lee los tokens del CSS y comprueba ambos temas, incluidos la marca, la sección activa y el cristal sobre el peor fondo.
- El arte de los proyectos queda sobre escenario oscuro y usa los tokens del oscuro en ambos temas.

## Componentes

| Componente | Notas |
|---|---|
| `Button` | Primario y secundario; enlace si recibe `href` |
| `GlassCard`, `SectionHeading`, `TechBadge` | El encabezado lleva un fragmento como marca |
| `TextLink` | Los externos se anuncian y abren con `noopener noreferrer` |
| `Tooltip` | Puntero y foco; Escape lo cierra; no sale de la pantalla |
| `Modal` | `<dialog>` nativo; Escape, clic fuera y retorno del foco |
| `Navbar` | Flotante, solo con el logo; sigue el tema; marca la sección visible; menú desplegable por debajo de 1024 px |

## Tipografía

| Rol | Familia | Pesos |
|---|---|---|
| Títulos | Space Grotesk | 500, 700 |
| Cuerpo | Geist | 400, 500 |
| Detalles técnicos | JetBrains Mono | 400 |

Carga con `next/font` (autoalojada al compilar), subconjunto `latin`. Las tres tienen licencia SIL Open Font License en Google Fonts.

## Composición

- Hero "Cinematic Split" cercano al split convencional: texto editorial a la izquierda, escultura a la derecha, luz compartida, sin caja ni retrato tradicional. Los fragmentos pueden pasar al fondo sin tapar texto. En móvil se apila con el texto primero (propuesta).
- Experiencia: línea de tiempo vertical. Proyectos: showcase editorial y Bento cuando haya suficientes. Stack y About: Bento.

### Hero implementado (fase 4)

Aprobación visual **provisional** (2026-12-14). No se hacen cambios estéticos hasta la revisión final.

- **Composición:** desde 1024 px, texto a la izquierda y escultura a sangre a la derecha; por debajo, apilados con el texto primero.
- **Sin caja:** en oscuro el lienzo se mezcla con `lighten`, y en claro es transparente; en ambos lleva una máscara en los bordes, así que solo se ve el cristal.
- **Tema claro:** hero claro de verdad, sin superficie oscura: luz plata y azul hielo, dos reflejos diagonales y la escultura con material propio (cristal translúcido, azul acero y plata). La barra sigue clara.
- **Entrada:** una vez por sesión, por CSS. El texto sube y gana intensidad; los botones solo se desplazan. Nada espera a la animación.
- **Botones magnéticos:** hasta 6 px, solo con ratón y sin movimiento reducido.

### Experiencia (fase 5)

- Fechas en monoespaciada en el margen, riel luminoso con nodos de fragmento y texto abierto; solo el rol en curso va sobre cristal.
- Desde 1024 px, fechas a la izquierda del riel; por debajo, sobre cada entrada.
- La entrada y la luz del riel van ligadas al scroll (`animation-timeline: view()`), solo CSS. Sin soporte o con movimiento reducido, todo está visible y quieto.

- **Fase 9 (aprobado):** sin subtítulo de sección; entradas por relevancia profesional (no por fecha); separación entre entradas de 3,4 rem (5,1 rem desde 640 px). Las fichas de tecnología llevan un icono de 14 px, monocromo y al 80 % de opacidad, tomado del sistema de iconos de Tech Stack (`lib/tech-icon.ts`); sin logo disponible, solo texto.

### Proyectos (fase 6)

- Proyecto destacado a todo el ancho (arte 7, texto 5); el resto en una rejilla asimétrica de 7+5 y 5+7 columnas. Dos columnas en tableta y una en móvil.
- Cada proyecto tiene un dibujo propio en SVG, rotulado «Ilustración conceptual», sobre escenario oscuro en ambos temas. El portafolio usa la imagen real de su escultura.
- Estado con texto y forma: rombo lleno (en desarrollo) o punteado (planeado). Los planeados dicen «Stack propuesto».
- Al pasar el puntero o enfocar, las dos capas del dibujo se separan. Sin movimiento con `prefers-reduced-motion`.

### Stack, About y Contact (fase 7)

- **Stack:** bento de 12 columnas. Frontend, IA y Backend con fichas grandes; Agentes, Diseño y Pruebas con etiquetas compactas. Lo que se está aprendiendo va aparte, con rótulo y borde punteado. Sin porcentajes ni barras. Iconos monocromos.
- **About (aprobado en la fase 9):** dos párrafos editoriales a la izquierda (el primero, más grande) y tres tarjetas de cristal a la derecha: Ahora a todo el ancho, y Formación e Idiomas en dos columnas. Sin foto, sin frase destacada y sin subtítulo. Se apila en una columna por debajo de 1024 px.
- **Contact:** titular grande centrado, acciones disponibles y la marca que se ensambla una vez al entrar en pantalla. Con movimiento reducido o sin JavaScript aparece completa.
- **Footer:** mínimo a propósito: marca, nombre completo y rol, año y «Volver arriba»; sin enlaces profesionales (todos viven en Contacto); compartido con los casos de estudio.

## Cristal

Translucidez, desenfoque sutil y borde fino. Fondo de respaldo opaco si no hay `backdrop-filter`. Pocas capas con blur a la vez (coste de GPU). El texto sobre cristal cumple AA en el peor fondo posible. Los bordes que identifican un control necesitan 3:1.

## Movimiento

- Scroll natural; sin scroll hijacking ni scroll forzado.
- El contenido del hero es visible desde el primer render; las animaciones de entrada son ligeras y no lo ocultan ni lo retrasan.
- Ensamblaje inicial ~2–3 s, una vez por sesión; el contenido es usable de inmediato.
- Opcionales: botones magnéticos, brillos que siguen el puntero, fragmentos decorativos dispersos, transiciones de página.
- Táctil: sin efectos de puntero. `prefers-reduced-motion`: estado final estático, sin flotación.
- Pausar el movimiento continuo: los controles no están a la vista de forma permanente; existen en la página, ocultos visualmente, y aparecen al recibir foco con el teclado (como el enlace de salto). Además: `prefers-reduced-motion` y parada fuera de pantalla y en pestaña oculta.
- La escultura tiene tres controles de movimiento: pausar, fragmentar (teclado y botón) y, en el clic, el tornado. El botón «Fragmentar» queda `aria-disabled` en pausa.
- Motion para la interfaz (indicador de la barra y menú); WebGL directo para la escena. No añadir otro sistema de animación sin aprobación.
- Motion respeta `prefers-reduced-motion` y se carga en diferido.

### Tokens y catálogo de movimiento (fase 8)

Tokens en `globals.css` (`--ease-glass`, `--motion-*`) y, para código, en `lib/motion.ts`.

| Token | Valor | Uso |
|---|---|---|
| `--motion-fast` | 150 ms | Cambios de color (también el valor por defecto de Tailwind) |
| `--motion-base` | 250 ms | Hover, foco, modal, reflejos |
| `--motion-page` | 320 ms | Transición entre páginas |
| `--motion-slow` | 600 ms | Separación de capas en el arte de proyecto |
| `--motion-entrance` | 900 ms | Entrada del hero |
| `--motion-assembly` | 1,6 s | Marca de cierre |
| `--motion-rise` / `--motion-lift` | 1,5 rem / 3 px | Intensidad del revelado y del levantamiento |

| Interacción | Dónde | Cómo | Táctil / movimiento reducido |
|---|---|---|---|
| Revelado al hacer scroll | Encabezados, tarjetas, About, titular de contacto, bloques de caso de estudio | CSS `animation-timeline: view()`; el foco del teclado lo completa | Sin efecto con movimiento reducido o sin soporte |
| Transición entre páginas | Toda navegación interna; el arte del proyecto se transforma en la portada | CSS `@view-transition`, sin JavaScript | Sin transición con movimiento reducido o sin soporte |
| Reflejo de cristal | Tarjetas de proyecto y de Tech Stack (`data-light`) | Un solo oyente de puntero | Solo ratón |
| Botón magnético | Hero, «Caso de estudio» y acciones de contacto | `Magnetic`, hasta 6 px | Solo ratón |
| Flechas y fichas | Enlaces con flecha, fichas y nodos de la línea de tiempo | Desplazamiento de 2 a 4 px en hover y foco | Sin efecto con movimiento reducido |
| Fragmentos decorativos | Proyectos, Tech Stack, About y caso de estudio | Se mueven con el scroll, desde 1024 px | Quietos |

Las tarjetas que aparecen con revelado no usan `backdrop-filter`: detrás solo hay degradados y fragmentos, y recalcularlo en cada fotograma costaba FPS en móvil simulado.

Nada nuevo se repite solo: todo depende de una navegación, del scroll o de una acción.

### Easter eggs

1. **Desarmar la marca.** Al activar la marca de cierre (clic, toque, Enter) se separa y vuelve a ensamblarse; a la tercera vez aparece «Pérdida: 0,00. Identidad convergida.» Con movimiento reducido no se mueve, pero el mensaje aparece.
2. **Nota en la consola.** Una vez por visita, saluda a quien abre las herramientas de desarrollo y sugiere el primero.

No usan atajos de teclado, no ocultan contenido y no registran nada.

## Firma: Fragmented Identity

- Fragmentos de cristal como geometría principal; partículas digitales escasas como detalle secundario.
- Negro y plata con reflejos azul hielo contenidos en oscuro; plata y azul zafiro sobre fondo claro.
- Busto abstracto (cabeza y hombros), intencionalmente incompleto y sin rasgos faciales, basado en la referencia de cristal aprobada (generada con IA). No es foto, robot, avatar de juego ni maniquí.
- Se ensambla desde fragmentos flotantes y queda en flotación sutil. De vez en cuando unos pocos se desprenden y vuelven (nunca una explosión completa).
- Las piezas cercanas reaccionan suavemente al puntero y regresan. El scroll no lo desarma.
- **Giro hacia el puntero (aprobado):** con ratón, toda la figura gira hasta ~10° en horizontal y ~4,5° en vertical según la posición del puntero. Es una pseudo-rotación: cada fragmento tiene una profundidad y las capas giran juntas con algo de perspectiva. Más de ~12° delataría que los fragmentos son planos.
- **Tornado de cristal (aprobado):** clic, toque o el botón «Shatter» / «Fragmentar» (teclado) lanzan una secuencia de 4,3 s: expansión breve desde el clic (20–65 px), órbita alrededor del eje vertical de la figura que desacelera hasta una vuelta exacta, y atracción progresiva a su sitio mientras el vórtice se estrecha. El giro, la elevación vertical y el giro propio de cada panel se apagan hacia los 3,8 s: el final es un asentamiento, no un giro. Responde también a la altura del clic: los fragmentos del mismo lado (pelo si el clic es alto, parte baja si es bajo) se elevan o se hunden hasta ~40 px. Mismo efecto en ambos temas. Se ignoran clics repetidos, el ensamblaje de entrada, la pausa y la escena fuera de pantalla. Con movimiento reducido o sin WebGL no existe (póster estático y sin botón).
- Todo lo anterior vale 0 en reposo: el oscuro sin interacción es idéntico píxel a píxel al aprobado.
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

El logo del propietario: monograma **SCM** en un marco. Vectorizado en `brand/mark.ts` y cortado en fragmentos que encajan, para el ensamblaje de cierre. Tres tamaños: completo (footer, cierre), compacto sin marco (barra) y solo SC (favicon). Se pinta con el token `mark`: blanco en oscuro y azul marino pizarra en claro. El favicon no cambia con el tema. Las propuestas A, B y C anteriores solo se ven en `/lab/logos`.

Para sustituirla:

1. Cambiar `viewBox` y las piezas en `src/components/brand/mark.ts`. De ahí salen la barra, el favicon y el laboratorio.
2. Usar siempre `<Logo />` (footer y animaciones futuras incluidos); cada pieza tiene un `id` para animarla.
3. Si el logo nuevo no se puede expresar como rutas rellenas, ajustar `Logo.tsx` y `faviconSvg()`.

En pantallas de menos de 416 px la barra muestra solo la marca.
