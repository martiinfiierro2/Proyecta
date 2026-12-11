# Identidad de Proyecta

Los archivos SVG tienen fondo transparente y la palabra está convertida en trazados de DM Sans; no necesitan tener la fuente instalada para conservar su aspecto. Se pueden abrir en Figma, Inkscape o un navegador.

## Propuesta principal: Ensamble

La inicial P se construye con piezas geométricas y caras isométricas. Relaciona el nombre con construir y separar un objeto por piezas.

- `simbolo.svg`: símbolo a color, usado por la aplicación y el favicon.
- `logo-horizontal.svg`: símbolo y nombre, composición horizontal.
- `logo-vertical.svg`: símbolo y nombre, composición vertical.
- `simbolo-monocromo.svg` y `logo-horizontal-monocromo.svg`: una tinta.
- `simbolo-blanco.svg` y `logo-horizontal-blanco.svg`: para fondos oscuros.

## Alternativas

- `alternativas/modulo-*`: P modular, con un pequeño bloque separado.
- `alternativas/pliegue-*`: documento plegado con líneas, centrado en la planificación.

Cada alternativa incluye símbolo y composición horizontal. La página `/identidad/index.html` permite compararlas y descargar los archivos.

## Color y tipografía

- Azul: `#435dac`.
- Cara superior: `#7085c5`.
- Cara interior: `#b5c3e6`.
- Texto: `#303b37`.
- Tipografía: DM Sans. Licencia SIL Open Font License conservada en `src/assets/fonts/OFL.txt`.

Los SVG son diseños vectoriales creados para este proyecto. No se han usado imágenes generadas como planos ni componentes de fabricación. Para cambiar el color del dibujo, modifica los `fill` de sus SVG; para la interfaz, modifica `src/styles/tokens.css`.
