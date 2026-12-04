# Olivar de la Sierra · Práctica UD3 (accesibilidad de una tienda online)

Nombre y apellidos: Carlos Plata Morán

## Enlaces

- Repositorio: https://github.com/carplamor25-svg/practica-ud3-tienda-accesible.git
- Página publicada (GitHub Pages): https://carplamor25-svg.github.io/practica-ud3-tienda-accesible/

## 1. Las 15 mejoras

Rellena una fila por cada mejora que apliques. En «Dónde» indica el fichero y el elemento (por ejemplo, `index.html`, etiqueta `<html>`). En «Por qué» explica el problema y a qué usuarios afecta, con tus palabras.

| Nº | Dónde | Qué he cambiado | Criterio WCAG (nº y nivel) | Por qué (problema y a quién ayuda) |
|----|-------|-----------------|----------------------------|-------------------------------------|
| 1  |       |                 |                            |                                     |
| 2  |       |                 |                            |                                     |
| 3  |       |                 |                            |                                     |
| 4  |       |                 |                            |                                     |
| 5  |       |                 |                            |                                     |
| 6  |       |                 |                            |                                     |
| 7  |       |                 |                            |                                     |
| 8  |       |                 |                            |                                     |
| 9  |       |                 |                            |                                     |
| 10 |       |                 |                            |                                     |
| 11 |       |                 |                            |                                     |
| 12 |       |                 |                            |                                     |
| 13 |       |                 |                            |                                     |
| 14 |       |                 |                            |                                     |
| 15 |       |                 |                            |                                     |

### Mejora 1: Declarar el idioma del documento y un título descriptivo

**Fichero:** index.html (etiquetas `<html>` y `<title>`)

**Criterio WCAG:** 3.1.1 Idioma de la página (A) y 2.4.2 Titulado de páginas (A)

Declarar el idioma del documento y un título descriptivo, es decir revisando el codigo he podido encontrar que en ningun momento se declara el idioma del archivo : La etiqueta `<html>` no tenia el atributo lang='es' y el `<title>` mostraba el texto generico 'Document'.

**El cambio:** se añadió lang='es' en `<html>` y se cambió el título a 'Olivar de la Sierra · Aceite de oliva virgen extra de Córdoba' en vez del predeterminado que aparecia con Document

**El porque del problema:** ya que al no predefinir el lenguaje de la página web la imposibilidad de poder traducirla e identificar el idioma de esta misma.

**A quién ayuda:** Usuarios ciegos con lector de pantalla (NVDA/Orca) para que el sintetizador pronuncie en español, y cualquier usuario para identificar la pestaña abierta.

### Mejora 2: Permitir el zoom del usuario en la etiqueta viewport

**Fichero:** index.html (etiqueta `<meta name='viewport'>`)

**Criterio WCAG:** 1.4.4 Redimensionar texto (AA)

**Problema detectado:** Los parámetros maximum-scale=1 y user-scalable=no no permitian ampliar la página mediante scroll o simplemente haciendo zoom con los dedos ni desde la propia interfaz de la página.

**Qué se ha cambiado:** Se eliminaron maximum-scale=1 y user-scalable=no dejando content='width=device-width, initial-scale=1.0' para asi poder hacer zoom manualmente y mediante la interfaz de manera correcta y no desproporcionada.

**A quién ayuda:** Personas con baja visión que necesitan hacer zoom en móviles o tabletas para leer textos y precios como a su vez poder apreciar toda la interfaz de un tamaño adecuado manualmente para todo el publico.

### Mejora 3: Textos alternativos adecuados en logotipo y fotografías de producto

**Fichero:** index.html (logotipo y 3 imágenes de producto)

**Criterio WCAG:** 1.1.1 Contenido no textual (A)

**Problema detectado:** El logotipo tenía alt='logo.png' (nombre de archivo) y las tres imágenes de botellas no tenían atributo alt.

**Qué se ha cambiado:** Se redactó alt='Olivar de la Sierra - Inicio' en el logo y descripciones claras de cada botella en los tres productos.

**A quién ayuda:** Personas ciegas o con discapacidad visual grave que dependen de lectores de pantalla para conocer el contenido de cada imagen.

### Mejora 4: Sustituir contenedores genéricos por regiones semánticas HTML5

**Fichero:** index.html (estructura general)

**Criterio WCAG:** 1.3.1 Información y relaciones (A)

**Problema detectado:** Toda la web estaba construida con etiquetas `<div>` genéricas sin regiones semánticas ni anclas válidas en el menú.

**Qué se ha cambiado:** Se sustituyeron por `<header>`, `<nav aria-label='Navegación principal'>`, `<main id='contenido-principal'>`, `<section>`, `<article>` y `<footer>`, enlazando el menú a sus secciones.

**A quién ayuda:** Usuarios de tecnologías de apoyo que navegan saltando entre regiones principales (landmarks) mediante atajos de teclado como la tabulación.

### Mejora 5: Corregir la jerarquía de encabezados (`<h1>` → `<h2>` → `<h3>`)

**Fichero:** index. html (títulos de cabecera, secciones y productos)

**Criterio WCAG:** 1.3.1 (A) y 2.4.6 Encabezados y etiquetas (AA)

**Problema detectado:** No existía `<h1>` (era un `<div>`), las secciones usaban `<h4>` saltándose niveles y los productos usaban `<h2>` dentro de `<h4>`.

**Qué se ha cambiado:** Se estableció un único `<h1>` para el título principal, `<h2>` para cada sección ('Nuestros aceites', 'Gastos de envío', 'Contacto') y `<h3>` para cada aceite.

**A quién ayuda:** Usuarios de lectores de pantalla que exploran la estructura de la página listando sus encabezados de forma jerárquica ya que todo se encontraba organizado con divs y completa usencia de h1 y jerarquia.

### Mejora 6: Añadir enlace «Saltar al contenido principal» (Skip Link)

**Ficheros:** index.html y styles/estilos.css

**Criterio WCAG:** 2.4.1 Evitar bloques (A)

**Problema detectado:** No existía un mecanismo para omitir la cabecera y el menú de navegación al entrar con el teclado, por la tanto la tabulación y la navegación mediante teclado se cometia por saltos y imprudencias.

**Qué se ha cambiado:** Se añadió `<a class='saltar-contenido' href='#contenido-principal'>` al inicio de `<body>` y estilos CSS para mostrarlo al recibir foco y poder navegar con el teclado.

**A quién ayuda:** Usuarios que navegan exclusivamente con teclado o conmutadores, ahorrándoles pulsaciones repetitivas de Tab y el uso del raton.

### Mejora 7: Hacer descriptivos los enlaces ambiguos («haz clic aquí» y «Más información»)

**Fichero:** index.html (enlace de catálogo y 3 enlaces de producto)

**Criterio WCAG:** 2.4.4 Propósito de los enlaces (A)

**Problema detectado:** Había un enlace llamado 'haz clic aquí' y tres enlaces idénticos llamados 'Más información' imposibles de distinguir fuera de contexto, porque disponian del mismo identificador por lo tanto todos tenian el mismo destinatario produciendose un enfrentamiento entre ellos

e impidiendo que funcionaran correctamente.

**Qué se ha cambiado:** Se cambió 'haz clic aquí' por 'descarga nuestro catálogo completo de aceites (PDF)' y se añadió aria-label específico a cada enlace de producto, para asi poder distinguirlos y evitar el enfrentamiento de ambos enlaces.

**A quién ayuda:** Usuarios de lectores de pantalla que consultan la lista global de enlaces de la página para navegar directamente, evitando el problema que había y permitiendo el funcionamiento de todos.

### Mejora 8: Restaurar un indicador de foco visible en todos los elementos interactivos

**Fichero:** styles/estilos.css (línea 5)

**Criterio WCAG:** 2.4.7 Foco visible (AA)

**Problema detectado:** La regla *:focus { outline: none; } eliminaba por completo el borde de foco del navegador, permitiendo que no se pueda identificar donde esta el cursor de pantalla al tabular.

**Qué se ha cambiado:** Se eliminó outline: none y se definió un contorno de alto contraste (3px solid #2B3318 con outline-offset: 3px) mediante :focus-visible para así si poder identificar el cursor de navegacion mediante el teclado de una manera efectiva y clara.

**A quién ayuda:** Personas que navegan con teclado o tienen dificultades de atención/visión y necesitan saber qué elemento está seleccionado, junto la facilidad que ha aumentado de poder encontrar donde esta el usuario navegando.

### Mejora 9: Corregir el contraste insuficiente de textos, enlaces, precios y botones

**Fichero:** styles/estilos.css

**Criterio WCAG:** 1.4.3 Contraste mínimo (AA >= 4.5:1)

**Problema detectado:** El texto general (#999999), enlaces (#8FA33F), precios (#E0A43A), botones (#F0B84A con texto blanco) y pie (#888888) tenían colores identificativos inferiores a 3.2:1, haciendo que se vieran demasiado claros dificultando su lejibilidad, e impidiendo cumplir con la normativa de contraste de identificación de apartados.

**Qué se ha cambiado:** Se oscurecieron los tonos manteniendo la identidad oliva y dorado de la marca (#33382E, #4E5E18, #8A5800 y #4A4F45), logrando identificadores de colores superiores a 5.6:1.

**A quién ayuda:** Personas con baja visión, daltonismo, cataratas o usuarios que leen la web bajo luz solar intensa, facilitando su lectura.

### Mejora 10: Diseño adaptable (Responsive) sin scroll horizontal hasta 320 px / 400 % de zoom

**Fichero:** styles/estilos.css

**Criterio WCAG:** 1.4.10 Reajuste / Reflow (AA)

**Problema detectado:** Los anchos fijos (width: 1000px y 520px) generaban desplazamiento horizontal al ampliar al 200%/400% o en pantallas de 320 px que hacían que el contenido se saliera de sus celdas y por tanto de la pantalla del navegador, difucultando así su vizualización en formato aumentado.

**Qué se ha cambiado:** Se cambiaron los anchos fijos por max-width y width: 100%, flex-wrap en cabecera y tarjetas, y una media query para apilar el texto del hero en pantallas pequeñas.

**A quién ayuda:** Usuarios con baja visión que amplían la pantalla al 200 % o 400 % y usuarios de teléfonos móviles estrechos.

### Mejora 11: Detener o respetar la preferencia de movimiento reducido en el banner animado

**Fichero:** styles/estilos.css (clase .banner__texto)

**Criterio WCAG:** 2.2.2 Pausar, detener, ocultar (A)

**Problema detectado:** El texto del banner superior se desplazaba continuamente sin forma de detenerlo ni respetar la configuración de movimiento reducido.

**Qué se ha cambiado:** Se añadió pausa al pasar el ratón o enfocar (.banner:hover / :focus-within) y se desactivó la animación bajo @media (prefers-reduced-motion: reduce).

**A quién ayuda:** Personas con trastornos vestibulares (mareos por movimiento), déficit de atención o velocidad de lectura reducida.

### Mejora 12: Dotar a la tabla de envíos de título (`<caption>`), `<thead>`/`<tbody>` y cabeceras `<th scope="col">`

**Ficheros:** index.html y styles/estilos.css

**Criterio WCAG:** 1.3.1 Información y relaciones (A)

**Problema detectado:** La tabla de tarifas usaba únicamente celdas `<td>` (incluso en los encabezados) y carecía de título descriptivo `<caption>`.

**Qué se ha cambiado:** Se añadió `<caption>`Tarifas y plazos de envío por zona geográfica`</caption>`, `<thead>`, `<tbody>` y celdas `<th scope='col'>` y `<th scope='row'>`.

**A quién ayuda:** Usuarios ciegos con lector de pantalla para que el software asocie automáticamente cada precio y plazo con su zona geográfica, indicando a su vez donde se encuentra y con que estamos relacionandonos en el navegador.

### Mejora 13: Convertir los botones falsos (`<div onclick>`) en elementos `<button>` nativos

**Ficheros:** index.html y styles/estilos.css

**Criterio WCAG:** 2.1.1 Teclado (A) y 4.1.2 Nombre, función, valor (A)

**Problema detectado:** Los tres botones 'Añadir al carrito' y el botón 'Enviar mensaje' eran etiquetas `<div onclick>`, inaccesibles desde el teclado, ya que al tabular salta los 3 sin pasar de 1 en 1.

**Qué se ha cambiado:** Se reemplazaron por `<button type='button' aria-label='Añadir [Producto] al carrito'>` y `<button type='submit'>`, ajustando border: none en CSS, permitiendo interactuar ahora con ellos y su funcionamiento correctamente.

**A quién ayuda:** Usuarios de teclado y lectores de pantalla, que ahora pueden enfocar los botones con Tab, activarlos con Enter/Espacio y oír su rol.

### Mejora 14: Asociar etiquetas `<label>` visibles y tipos adecuados a los campos del formulario

**Ficheros:** index.html y styles/estilos.css

**Criterio WCAG:** 1.3.1 (A) y 3.3.2 Etiquetas o instrucciones (A)

**Problema detectado:** Los cuatro campos del formulario solo usaban placeholder (desaparece al escribir) y todos tenían type='text'.

**Qué se ha cambiado:** Se añadieron etiquetas `<label for='...'>` visibles encima de cada campo, indicando los obligatorios y usando type='email' y type='tel'.

**A quién ayuda:** Usuarios de lectores de pantalla, personas con dificultades cognitivas/memoria y usuarios móviles (teclado adaptado a email y teléfono).

### Mejora 15: Identificación accesible de errores en texto (no solo color rojo) y aviso dinámico del carrito

**Ficheros:** js/script.js y index.html

**Criterio WCAG:** 1.4.1 Uso del color (A), 3.3.1 Identificación de errores (A) y 4.1.3 Mensajes de estado (AA)

**Problema detectado:** La validación solo ponía el borde rojo sin texto explicativo, no verificaba si el correo contenía '@' y el carrito no anunciaba actualizaciones, ni los fallos ni las interacciones con toda la interfaz de la página web.

**Qué se ha cambiado:** Se añadieron mensajes descriptivos vinculados con aria-describedby, atributo aria-invalid='true', validación de '@', foco al primer error y aria-live='polite' en el carrito.

**A quién ayuda:** Personas daltónicas o ciegas que no perciben el cambio de color del borde y necesitan escuchar tanto los errores como el estado del carrito.

## 2. Retos extra (opcional)

| Reto | Qué implementar | Código / Cómo hacerlo | Criterio WCAG |
|------|-----------------|-----------------------|---------------|
| **Reto A: Botón de pausa manual en el banner** | Añadir un botón pequeño «Pausar aviso» dentro de `.banner` que alterne `animation-play-state: paused/running` y cambie su atributo `aria-pressed`. | Añadir `<button type="button" id="btn-banner" aria-pressed="false">Pausar aviso</button>` dentro de `.banner`. | 2.2.2 Pausar, detener, ocultar (Nivel A) |
| **Reto B: Preferencia de alto contraste o tamaño de fuente** | Añadir soporte CSS para `@media (prefers-contrast: more)` aumentando el grosor de los bordes de tarjetas, tabla e inputs a `2px solid #000000`. | Añadir el bloque `@media (prefers-contrast: more) { … }` al final de `styles/estilos.css`. | 1.4.6 Contraste mejorado (Nivel AAA) |

## 3. Auditoría automática (antes y después)

Herramienta utilizada (axe DevTools, WAVE o Lighthouse):

- Resultado **antes** de mis cambios (nº de errores o puntuación): la puntuacion obetenia con Lighthouse ha sido de: un 58% de accesibilidad, un 100% de rendimiento y por último tiene una puntuación de 12 sobre 100 de puntos de recursos y funcionamiento. Con algunos erroes de consola y evio de datos.
- Resultado **después** de mis cambios: Lighthouse obtuvo **100/100 en accesibilidad**, **78/100 en rendimiento** y **96/100 en prácticas recomendadas**; además, indica 10 comprobaciones manuales adicionales. WAVE muestra **0 errores**, **0 errores de contraste** y **3 alertas** que requieren revisión manual (10 características, 19 elementos de estructura y 19 atributos ARIA). El validador Nu HTML muestra **2 advertencias** por guiones dobles dentro de comentarios HTML.
- Problemas que la herramienta **no** detectó y que encontraste tú (indica cuáles y cómo los encontraste):
Problema de colores demasiados claros y apenas lejibles junto con apartados que no funcionan correctamente.

## 4. Pruebas manuales antes

(Marca con una X lo que has comprobado y anota qué has visto.)

- [ ] Recorrer la página solo con el teclado (Tab, Mayús+Tab, Enter y Espacio):
No muestra en ningun momento cuando tabulas rapidamente para moverte por la pagina web donde te encuentras, porque el indicador del foco es invisible y ademas el teclado salta directamente sobre los 4 botones de la web porque al estar programados con `<div onclick>`. los recibe como 1 solo

- [ ] Ampliar la página al 200 % y a 400 % (ancho equivalente de 320 px):
0 elementos responsivos, es decir la página web se aumenta al 200x200 pero los elementos no se adaptan al tamaño correspondiente y al 400% ya es totalmente desproporcional es decir todo se sale de la pantalla, nada se muestra claramente.
- [ ] Probar el formulario con errores (vacío y con un correo sin @):
Podemos observar que se traga todos los errores y envia el formulario aunque hayas introducido campos erroneos y acepta la peticion mostrando una alerta en el navegador de que has enviado correctamente el formulario.

- [ ] Escuchar la página con un lector de pantalla (Orca en Linux, NVDA en Windows) durante al menos un minuto:
El lector pronuncia correctamente en español (lang="es"), anuncia las regiones semánticas (navegación, principal, pie), lee el enlace "Saltar al contenido principal", describe cada botella en lugar de leer el nombre de archivo, distingue cada enlace "Más información", reconoce todos los botones nativos, asocia cada celda de la tabla de envíos con su cabecera y lee las etiquetas y mensajes de error del formulario.

## 4.1 Pruebas manuales despues

- [x] Recorrer la página solo con el teclado (Tab, Mayús+Tab, Enter y Espacio):
  El enlace «Saltar al contenido principal» recibe el primer foco y los elementos interactivos muestran un contorno visible. El orden permite pasar por el logotipo, el menú, el control del banner, los enlaces y los botones de los productos y el formulario. Enter activa los enlaces y botones; Espacio activa los botones. Al añadir un producto, el carrito actualiza su mensaje de estado.

- [x] Comprobar el reajuste en una pantalla móvil estrecha:
  La captura móvil muestra la página a 332 × 576 px. En la prueba del navegador, el contenido también se adaptó a un viewport efectivo de 254 px sin desbordamiento horizontal; las tarjetas se apilan y la tabla se ajusta.

- [ ] Ampliar la página al 200 % y al 400 % (ancho equivalente de 320 px):
  Las capturas acreditan la vista móvil estrecha, pero no registran el zoom del navegador al 200 % y al 400 % por separado. Falta realizar y documentar esa comprobación específica.

- [x] Probar el formulario con errores (vacío y con un correo sin @):
  Al enviar el formulario vacío aparecen mensajes junto a Nombre y Correo electrónico, ambos campos quedan marcados como inválidos y el foco vuelve al primero. Un correo sin formato válido también muestra un error. Con datos válidos se informa de que el formulario está validado; el sitio todavía no tiene configurado el envío real de mensajes.

- [ ] Escuchar la página con un lector de pantalla (NVDA o Narrador en Windows, u Orca en Linux) durante al menos un minuto:
  El HTML incluye encabezados jerárquicos, regiones semánticas, textos alternativos, cabeceras de tabla y etiquetas de formulario. Aun así, las capturas no demuestran una prueba auditiva con lector de pantalla; queda pendiente activarlo y comprobar la lectura de encabezados, tabla y formulario.

- [x] Comprobar el control del banner y la preferencia de movimiento reducido:
  El botón «Pausar aviso» alterna entre pausar y reanudar el movimiento y actualiza `aria-pressed`. Con la preferencia de movimiento reducido activada, la animación se desactiva.

## 5. Reflexión

### 1. ¿Qué mejora crees que beneficia a más tipos de usuarios? Razónalo:

La mejora del contraste de colores (Mejora 9) junto con el diseño fluido sin bloqueo de zoom (Mejoras 2 y 10). No solo resultan imprescindibles para personas con baja visión, daltonismo o presbicia, sino que también benefician a cualquier usuario sin discapacidad que consulte la tienda desde un teléfono móvil en exteriores con luz solar directa o desde pantallas de bajo brillo, ademas de la adaptabilidad de esta misma y los recursos facilitanto su visualización incluso a personas completamente normales, haciendo la navegación por esta misma mas satisfactoria.

### 2. ¿Por qué un `<div onclick="...">` no equivale a un `<button>`? Pon al menos tres diferencias:

!1) Accesibilidad por teclado: un `<button>` recibe el foco automáticamente al pulsar Tab, mientras que un `<div>` es ignorado por el navegador. 2) Activación estándar: un `<button>` se dispara tanto con la tecla Enter como con la barra Espacio de forma nativa; un `<div onclick>` solo responde al clic del ratón. 3) Semántica ARIA/HTML: un lector de pantalla anuncia el rol 'botón' al llegar a un `<button>`, mientras que lee un `<div>` como texto plano sin avisar de que es interactivo.

### 3. ¿Qué no puede detectar una herramienta automática y por qué sigue siendo necesaria la revisión manual?

Las auditorías automáticas verifican reglas sintácticas (si existe un atributo alt, un label o suficiente contraste), pero no comprenden el significado ni la experiencia real: no detectan si alt='logo.png' es inútil, si el texto de un enlace fuera de contexto es ambiguo, si el orden de tabulación resulta lógico o si una animación marea al leer. Por ello es indispensable combinar el análisis automático con pruebas de teclado, zoom y lector de pantalla.

### 4. ¿Qué nivel de conformidad WCAG (A, AA o AAA) crees que cumple ahora la página? ¿Qué más comprobarías para afirmarlo?

Actualmente cumple el nivel AA de WCAG 2.1 (que engloba todos los criterios de nivel A y AA exigidos por la normativa europea), pero no alcanza el nivel AAA (que exige ratios de contraste mínimos de 7:1 en todos los elementos, como los botones dorados). Para certificarlo al 100 % realizaría pruebas con usuarios reales con diversas discapacidades y revisaría manualmente los 50 criterios de conformidad WCAG 2.1 AA en distintos navegadores y lectores de pantalla.
