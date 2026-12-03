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
-----------------------------------------------------------------------------------------------------
Mejora 1: 

Fichero: index.html (etiquetas <html> y <title>) | Criterio WCAG: 3.1.1 Idioma de la página (A) y 2.4.2 Titulado de páginas (A)

Declarar el idioma del documento y un título descriptivo, es decir revisando el codigo he podido encontrar que en ningun momento se declara el idioma del archivo : La etiqueta <html> no tenia el atributo lang='es' y el <title> mostraba el texto generico 'Document'.

El cambio: se añadió lang='es' en <html> y se cambió el título a 'Olivar de la Sierra · Aceite de oliva virgen extra de Córdoba' en vez del predeterminado que aparecia con Document

El porque del problema: ya que al no predefinir el lenguaje de la página web la imposibilidad de poder traducirla e identificar el idioma de esta misma. 

A quién ayuda: Usuarios ciegos con lector de pantalla (NVDA/Orca) para que el sintetizador pronuncie en español, y cualquier usuario para identificar la pestaña abierta.
-----------------------------------------------------------------------------------------------------
## 2. Retos extra (opcional)

| Reto | Qué he hecho | Criterio WCAG | Por qué |
|------|--------------|---------------|---------|
| A    |              |               |         |
| B    |              |               |         |

## 3. Auditoría automática (antes y después)

Herramienta utilizada (axe DevTools, WAVE o Lighthouse):

- Resultado **antes** de mis cambios (nº de errores o puntuación):
- Resultado **después** de mis cambios:
- Problemas que la herramienta **no** detectó y que encontraste tú (indica cuáles y cómo los encontraste):

## 4. Pruebas manuales antes

(Marca con una X lo que has comprobado y anota qué has visto.)

- [ ] Recorrer la página solo con el teclado (Tab, Mayús+Tab, Enter y Espacio):
No muestra en ningun momento cuando tabulas rapidamente para moverte por la pagina web donde te encuentras, porque el indicador del foco es invisible y ademas el teclado salta directamente sobre los 4 botones de la web porque al estar programados con <div onclick>. los recibe como 1 solo 

- [ ] Ampliar la página al 200 % y a 400 % (ancho equivalente de 320 px):
0 elementos responsivos, es decir la página web se aumenta al 200x200 pero los elementos no se adaptan al tamaño correspondiente y al 400% ya es totalmente desproporcional es decir todo se sale de la pantalla, nada se muestra claramente.
- [ ] Probar el formulario con errores (vacío y con un correo sin @):
- [ ] Escuchar la página con un lector de pantalla (Orca en Linux, NVDA en Windows) durante al menos un minuto:

## 4.1 Pruebas manuales despues

## 5. Reflexión

1. ¿Qué mejora crees que beneficia a más tipos de usuarios? Razónalo:
2. ¿Por qué un `<div onclick="...">` no equivale a un `<button>`? Pon al menos tres diferencias:
3. ¿Qué no puede detectar una herramienta automática y por qué sigue siendo necesaria la revisión manual?
4. ¿Qué nivel de conformidad WCAG (A, AA o AAA) crees que cumple ahora la página? ¿Qué más comprobarías para afirmarlo?
