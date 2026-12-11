# Proyecta

Un espacio para preparar proyectos de Tecnología a partir de una conversación. Esta primera fase implementa la **interfaz en React**: texto, notas de voz y transcripción mediante el navegador.

![Interfaz de Proyecta](docs/capturas/inicio-desktop.png)

## Arrancar

Requisitos: Node.js 22.12 o posterior y npm. No necesitas XAMPP, una base de datos, cuentas ni claves de API.

```powershell
cd C:\Users\Martin\OneDrive\Documentos\Github\Proyecta
git switch feat/interfaz-chat
npm ci
npm start
```

Abre **http://localhost:5175**. El puerto está fijado para no arrancar silenciosamente en otro si está ocupado. La aplicación también acepta `http://127.0.0.1:5175`.

## Qué funciona ahora

- Escribir y enviar mensajes; `Enter` envía y `Shift+Enter` añade una línea.
- Sugerencias iniciales que rellenan el borrador sin enviarlo.
- Conversaciones independientes, selección, borradores y eliminación, mantenidos en memoria.
- Grabar una nota de voz de hasta dos minutos, escucharla, revisar su texto y enviarla.
- Dictado en español mediante `SpeechRecognition` cuando el navegador lo ofrece.
- Descartar una nota restaura el texto que existía antes de grabar.
- Si falla el dictado, el audio se conserva y se puede escribir su transcripción.
- Vista móvil, menú de conversaciones, navegación por teclado y movimiento reducido.
- Galería de identidad con tres propuestas y once SVG de símbolos y logos.

**Todavía no hay generación de respuestas, proyectos, presupuestos, despieces, usuarios ni almacenamiento persistente.** La interfaz lo indica; no se simulan respuestas de una IA. Al recargar o cerrar la pestaña se pierden las conversaciones y los audios. Las notas se graban desde el micrófono; no se transcriben archivos de audio importados.

## Voz: funcionamiento y límites

La grabación usa `getUserMedia` y `MediaRecorder`. Para probarla, permite el micrófono y abre la aplicación en localhost o HTTPS. El acceso desde una IP de red por HTTP puede impedir el micrófono.

La transcripción utiliza el servicio Web Speech del navegador: no requiere una API nuestra ni una clave, pero no está disponible en todos los navegadores. Algunos servicios necesitan conexión y pueden enviar audio a sus servidores. **No se promete transcripción sin conexión ni exclusivamente dentro del dispositivo.** Conviene probar primero con Chrome o Edge actualizado y revisar el texto antes de enviarlo.

El tratamiento de permisos denegados, micrófono ocupado, fallo de red, ausencia de dictado, cancelación y liberación de recursos está separado de la presentación. Cambiar de conversación o cancelar detiene la grabación y libera sus pistas.

Referencias: [SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition), [MediaRecorder](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder).

## Organización

```text
src/
  app/                 Composición de la pantalla y estado de la sesión
  assets/fonts/        DM Sans y su licencia OFL
  components/          Marca, botones, ventanas, barra lateral y audio
  config/              Textos del producto y configuración de la voz
  features/
    chat/
      components/      Inicio, mensajes y editor
      model/           Creación de mensajes y reductor de conversaciones
      styles/          Estilos propios del chat
    voice/
      hooks/           Estado y ciclo de vida de una nota
      services/        Adaptador de micrófono, grabación y dictado
      styles/          Estados de grabación, avisos y controles
  styles/              Variables, base, disposición, elementos y animaciones
public/identidad/       Logos SVG y página para verlos y descargarlos
docs/                  Organización y comprobaciones de esta fase
scripts/               Comprobación de estructura e imports
```

No se han creado carpetas vacías para funciones futuras. JavaScript usa módulos ES y React con componentes funcionales; el empaquetado es Vite y los iconos son Phosphor. No hay un framework CSS ni una librería de estado global.

## Dónde cambiar cada cosa

| Quiero cambiar… | Archivo |
| --- | --- |
| Colores, tipografía, anchuras o velocidades | `src/styles/tokens.css` |
| Distribución general y puntos de adaptación | `src/styles/layout.css` |
| Cabecera, barra lateral, botones o ventanas | `src/styles/components.css` |
| Presentación del chat y del editor | `src/features/chat/styles/chat.css` |
| Estados visuales de las notas de voz | `src/features/voice/styles/voice.css` |
| Texto de bienvenida, ejemplos o límite de mensaje | `src/config/product.js` |
| Idioma, duración de notas y mensajes de error | `src/config/voice.js` |
| Animaciones de entrada y accesibilidad de movimiento | `src/styles/motion.css` |
| Dibujos y colores de los logos | Los SVG de `public/identidad/` |

`src/styles/index.css` declara el orden de las capas CSS. Los colores de los componentes referencian las variables de `tokens.css`; no hay un archivo de retoques con sobrescrituras acumuladas.

## Logos

Abre **http://localhost:5175/identidad/index.html** o entra en `public/identidad/`.

La propuesta activa es **Ensamble**, una P construida con piezas isométricas. También se incluyen **Módulo** y **Pliegue**, cada una con símbolo y nombre. La propuesta principal tiene variantes horizontal, vertical, monocroma y blanca. Son SVG transparentes y editables; los textos de los archivos están trazados para que se vean igual sin instalar fuentes.

La tipografía de la aplicación es DM Sans, alojada localmente, con licencia en `src/assets/fonts/OFL.txt`. Los símbolos son diseños vectoriales creados para Proyecta. Más detalles en `public/identidad/README.md`.

## Ramas y forma de trabajar

- `main`: preparación y base React del proyecto.
- `feat/interfaz-chat`: primera interfaz, identidad y voz. Es la rama de trabajo actual.

Cada apartado futuro parte de `main` cuando el bloque anterior haya sido revisado e integrado. No se crean ahora ramas vacías para presupuestos, base de datos o motor gráfico.

```powershell
git switch main
git pull --ff-only
git switch -c feat/nombre-del-apartado
```

El nombre de la rama describe el bloque. Los cambios se documentan y se comprueban antes de integrar. La publicación inicial no configura un despliegue web.

## Verificar

```powershell
npm run lint
npm run check:structure
npm run build
npm run preview
```

`preview` sirve la compilación en http://localhost:4175. Las comprobaciones de navegador realizadas y sus límites están en [docs/VERIFICACION.md](docs/VERIFICACION.md).

## Cambios de esta primera fase

- Base independiente en React/Vite y repositorio separado del portfolio.
- Paleta clara y suave, DM Sans, componentes y CSS separados por responsabilidad.
- Chat con conversaciones en memoria y editor de texto con atajos.
- Notas de voz con previsualización, dictado, revisión y tratamiento de errores.
- Recursos de micrófono, temporizadores y URL de audio liberados al dejar de usarse.
- Identidad SVG en tres propuestas y página de descarga.
- Documentación para arrancar, modificar estilos y continuar por ramas.

Más detalle de responsabilidades en [docs/ESTRUCTURA.md](docs/ESTRUCTURA.md).
