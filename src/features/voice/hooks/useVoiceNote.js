import { useEffect, useRef, useState } from 'react'
import { getMicrophoneError } from '../../../config/voice.js'
import { createVoiceCapture, getVoiceCapabilities } from '../services/voiceCapture.js'

export function useVoiceNote() {
  const [phase, setPhase] = useState('idle')
  const [recording, setRecording] = useState(null)
  const [elapsed, setElapsed] = useState(0)
  const [error, setError] = useState('')
  const capture = useRef(null)
  const controller = useRef(null)
  const clock = useRef(null)

  useEffect(() => () => {
    controller.current?.abort()
    clearInterval(clock.current)
  }, [])

  async function stop() {
    const current = capture.current
    const request = controller.current
    if (!current) return
    capture.current = null
    clearInterval(clock.current)
    setPhase('processing')
    const audio = await current.stop()
    if (controller.current !== request || request.signal.aborted) return
    setRecording(audio)
    setPhase(audio ? 'ready' : 'idle')
  }

  async function start(onTranscript) {
    if (controller.current && !controller.current.signal.aborted) return
    if (!getVoiceCapabilities().recording) {
      setError('La grabación requiere un navegador compatible y una dirección localhost o HTTPS.')
      return
    }
    const request = new AbortController()
    controller.current = request
    setError('')
    setRecording(null)
    setElapsed(0)
    setPhase('requesting')
    try {
      const session = await createVoiceCapture({
        signal: request.signal,
        onTranscript,
        onWarning: setError,
        onFailure: (message) => {
          request.abort()
          capture.current = null
          clearInterval(clock.current)
          setError(message)
          setPhase('idle')
        },
        onLimitReached: stop,
      })
      if (request.signal.aborted) { session.cancel(); return }
      capture.current = session
      setPhase('recording')
      const startTime = performance.now()
      clock.current = setInterval(() => setElapsed(Math.floor((performance.now() - startTime) / 1000)), 1000)
    } catch (exception) {
      if (request.signal.aborted) return
      request.abort()
      setError(getMicrophoneError(exception))
      setPhase('idle')
    }
  }

  function discard() {
    controller.current?.abort()
    capture.current = null
    clearInterval(clock.current)
    setRecording(null)
    setElapsed(0)
    setError('')
    setPhase('idle')
  }

  return { phase, recording, elapsed, error, start, stop, discard, dismissError: () => setError('') }
}
