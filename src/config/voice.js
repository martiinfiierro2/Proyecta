export const voiceConfig = {
  language: 'es-ES',
  maxDurationSeconds: 120,
  finalTranscriptWaitMs: 1200,
}

export const voiceErrors = {
  'not-allowed': 'No hay permiso para transcribir. Puedes conservar la nota y escribir su texto.',
  'service-not-allowed': 'El servicio de dictado no está disponible en este navegador.',
  'audio-capture': 'El dictado no ha podido acceder al micrófono.',
  network: 'No se ha podido conectar con el dictado del navegador. La grabación sigue disponible.',
  'no-speech': 'No se ha reconocido voz. Puedes revisar la nota y escribir su texto.',
  'language-not-supported': 'El navegador no tiene disponible el dictado en español.',
}

export function getMicrophoneError(error) {
  if (error.name === 'NotAllowedError' || error.name === 'SecurityError') return 'Permite el acceso al micrófono desde la barra de direcciones para grabar una nota.'
  if (error.name === 'NotFoundError') return 'No se ha encontrado un micrófono. Puedes escribir tu mensaje.'
  if (error.name === 'NotReadableError') return 'El micrófono está ocupado o no se puede utilizar.'
  return 'No se ha podido iniciar la grabación. Puedes escribir tu mensaje o volver a intentarlo.'
}
