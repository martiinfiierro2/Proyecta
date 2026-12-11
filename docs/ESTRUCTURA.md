# Responsabilidades del código

## Pantalla y datos de sesión

`src/app/App.jsx` compone la barra lateral, la cabecera y el chat. Mantiene las conversaciones, su selección y los borradores. Cambiar de conversación desmonta el editor anterior y cancela cualquier grabación activa. Los datos se mantienen en memoria; no se escriben en cookies, localStorage ni una base de datos.

`src/features/chat/model/conversations.js` contiene las operaciones de creación y el reductor de mensajes. Los componentes de presentación no modifican directamente los arrays ni objetos del estado.

## Chat

- `Welcome.jsx`: bienvenida y sugerencias de texto.
- `Composer.jsx`: campo controlado, atajos, envío y controles de una nota. El autoajuste del textarea usa CSS `field-sizing`, con altura y scroll de respaldo.
- `MessageList.jsx`: mensajes escapados por React, hora y notas reproducibles. No interpreta HTML ni representa respuestas generadas.

## Voz

- `voiceCapture.js`: adaptador de las API del navegador. Mantiene separadas grabación y reconocimiento para conservar la nota cuando falla la transcripción. Recibe una señal de cancelación para resolver también permisos que llegan tarde.
- `useVoiceNote.js`: fases `idle`, `requesting`, `recording`, `processing`, `ready`; controla duración, errores y descarte. Protege el estado de respuestas de sesiones anteriores.
- `AudioPlayer.jsx`: crea la URL de cada Blob mientras el reproductor está montado y la revoca cuando deja de necesitarla.

El audio no se convierte a base64 ni se guarda de forma persistente. Si en otra fase se incorpora un proveedor de transcripción, la integración puede sustituir el adaptador conservando los componentes de interfaz.

## Estilos

Capas explícitas en `styles/index.css`: `tokens`, `base`, `layout`, `components`, `chat`, `voice`, `motion`.

La paleta se declara una vez en `styles/tokens.css`. El resto utiliza roles como `--ink`, `--secondary`, `--accent` o `--surface`. La galería estática de identidad es un documento independiente y conserva su propio estilo de presentación; no modifica el CSS de la aplicación.

Los puntos de adaptación se mantienen junto al bloque que cambia: estructura de pantalla en `layout.css`, elementos compartidos en `components.css`, editor y bienvenida en `chat.css`. No hay estilos inline de React ni una hoja global de correcciones añadidas al final.

## Lo que no está conectado

No hay backend, autenticación, base de datos, modelo de IA, cálculo de presupuestos ni representación de objetos de un proyecto. La identidad isométrica es un logo, no un motor gráfico ni un despiece funcional.
