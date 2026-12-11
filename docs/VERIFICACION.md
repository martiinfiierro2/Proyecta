# Verificación de la primera interfaz

11 de diciembre de 2026. Node 24.15 y Edge mediante Playwright CLI.

## Código y compilación

- ESLint sin errores ni avisos.
- Imports, recursos CSS y estructura de `src` comprobados con `npm run check:structure`.
- Compilación Vite de producción generada correctamente.

## Navegador: 29 comprobaciones

20 comprobaciones de interfaz y navegación:

- Pantallas 1440×900, 1024×768, 800×900, 390×844, 360×740 y 720×450: sin desbordamiento horizontal y envío dentro del área visible.
- Mensajes vacíos, sugerencias sin envío automático, Shift+Enter y envío con Enter.
- Limpieza del editor, conversaciones independientes y conservación de borradores al cambiar.
- Texto HTML mostrado como texto, sin interpretarlo.
- Ventana de ayuda, Escape, cancelación y confirmación de borrado.
- Menú móvil, selección, pérdida deliberada de datos al recargar y movimiento reducido.
- Ocho imágenes de la galería cargadas y todos los enlaces de descarga SVG disponibles.

Nueve comprobaciones de notas de voz:

- Dictado parcial/final, sin duplicados y conservando el texto previo.
- Grabación, envío y reproducción de un Blob codificado por MediaRecorder.
- Descarte con recuperación del borrador y liberación del micrófono.
- Permiso denegado sin bloquear el editor.
- Error de red del dictado sin perder el audio.
- Cancelación mientras llega el permiso del micrófono.
- Cambio de conversación con una grabación activa.
- Navegador sin SpeechRecognition: audio y texto manual.
- Límite automático de dos minutos.

No se observaron errores JavaScript en estas comprobaciones. Se han revisado capturas de escritorio, móvil e identidad.

## Límites

Para verificar la grabación se utilizó una señal sintética de Web Audio y **MediaRecorder real**. Los resultados y errores de SpeechRecognition se simularon de forma controlada. Esto prueba el ciclo de la interfaz, el audio codificado y la limpieza de recursos; **no mide precisión de reconocimiento ni confirma el funcionamiento de un servicio de dictado con voz humana**.

La prueba pendiente de uso real es hablar con el micrófono del equipo, conceder permiso y comprobar la transcripción que ofrezca ese navegador. No se han probado dispositivos móviles físicos ni generado propuestas de proyectos.

Los guiones temporales de comprobación no forman parte del código de la aplicación.
