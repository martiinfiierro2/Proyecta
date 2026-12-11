import { voiceConfig, voiceErrors } from '../../../config/voice.js'

export function getVoiceCapabilities() {
  return {
    recording: Boolean(window.isSecureContext && navigator.mediaDevices?.getUserMedia && window.MediaRecorder),
    transcription: Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
  }
}

/**
 * Adaptador del navegador. La grabación y el dictado son independientes:
 * un fallo del servicio de voz no destruye el audio que se está grabando.
 * No hay peticiones a un backend propio ni claves de API.
 */
export async function createVoiceCapture({ signal, onTranscript, onWarning, onFailure, onLimitReached }) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const releaseTracks = () => stream.getTracks().forEach((track) => track.stop())
  if (signal.aborted) {
    releaseTracks()
    throw new DOMException('Grabación cancelada', 'AbortError')
  }

  const mimeType = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4'].find((type) => MediaRecorder.isTypeSupported(type))
  let recorder
  try {
    recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined)
  } catch (error) {
    releaseTracks()
    throw error
  }

  const chunks = []
  let cancelled = false
  let stopping = false
  let recognition = null
  let resolveSpeechDone
  let resolveStop
  let stopPromise
  let transcriptTimer
  const startedAt = performance.now()
  const limitTimer = setTimeout(onLimitReached, voiceConfig.maxDurationSeconds * 1000)
  const speechDone = new Promise((resolve) => { resolveSpeechDone = resolve })

  function cleanup() {
    clearTimeout(limitTimer)
    clearTimeout(transcriptTimer)
    signal.removeEventListener('abort', cancel)
    recorder.ondataavailable = null
    recorder.onstop = null
    recorder.onerror = null
    if (recognition) {
      recognition.onresult = null
      recognition.onerror = null
      recognition.onend = null
      try { recognition.abort() } catch { /* El servicio ya puede estar cerrado. */ }
    }
    releaseTracks()
  }

  function cancel() {
    cancelled = true
    if (recorder.state !== 'inactive') recorder.stop()
    cleanup()
    resolveStop?.(null)
  }

  signal.addEventListener('abort', cancel, { once: true })
  recorder.ondataavailable = (event) => { if (!cancelled && event.data.size) chunks.push(event.data) }
  recorder.onerror = () => { cancel(); onFailure('Se ha interrumpido la grabación. El texto que habías escrito sigue disponible.') }
  recorder.onstop = async () => {
    if (cancelled) return
    const duration = Math.min((performance.now() - startedAt) / 1000, voiceConfig.maxDurationSeconds)
    await Promise.race([speechDone, new Promise((resolve) => { transcriptTimer = setTimeout(resolve, voiceConfig.finalTranscriptWaitMs) })])
    if (cancelled) return
    const blob = new Blob(chunks, { type: recorder.mimeType || chunks[0]?.type || 'audio/webm' })
    const recording = blob.size ? { blob, duration } : null
    cleanup()
    resolveStop?.(recording)
  }

  try {
    recorder.start(250)
  } catch (error) {
    cleanup()
    throw error
  }

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
  if (Recognition) {
    try {
      recognition = new Recognition()
      recognition.lang = voiceConfig.language
      recognition.continuous = true
      recognition.interimResults = true
      recognition.onresult = (event) => {
        if (cancelled) return
        // Los resultados pertenecen a esta sesión; reconstruir evita duplicar parciales.
        const transcript = Array.from(event.results, (result) => result[0].transcript).join(' ')
        onTranscript(transcript.trim())
      }
      recognition.onerror = (event) => {
        if (!cancelled && event.error !== 'aborted') onWarning(voiceErrors[event.error] || 'El dictado se ha interrumpido. Puedes revisar el texto de la nota.')
        resolveSpeechDone()
      }
      recognition.onend = () => { resolveSpeechDone() }
      recognition.start()
    } catch {
      onWarning('El dictado no ha podido iniciarse. Puedes grabar la nota y escribir su texto.')
      resolveSpeechDone()
    }
  } else {
    onWarning('Este navegador permite grabar, pero no transcribir. Puedes añadir el texto a la nota.')
    resolveSpeechDone()
  }

  return {
    cancel,
    stop() {
      if (stopPromise) return stopPromise
      if (cancelled) return Promise.resolve(null)
      stopPromise = new Promise((resolve) => { resolveStop = resolve })
      if (!stopping) {
        stopping = true
        clearTimeout(limitTimer)
        try { recognition?.stop() } catch { resolveSpeechDone() }
        if (recorder.state !== 'inactive') recorder.stop()
        else { cleanup(); resolveStop(null) }
      }
      return stopPromise
    },
  }
}
