import { useRef } from 'react'
import { ArrowUp, Microphone, Stop, Trash, X } from '@phosphor-icons/react'
import { IconButton } from '../../../components/IconButton.jsx'
import { AudioPlayer } from '../../../components/AudioPlayer.jsx'
import { product } from '../../../config/product.js'
import { useVoiceNote } from '../../voice/hooks/useVoiceNote.js'

function formatElapsed(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

export function Composer({ onSend, value: draft, onChange: updateDraft, inputRef: input }) {
  const typedBeforeRecording = useRef('')
  const voice = useVoiceNote()
  const busy = ['requesting', 'recording', 'processing'].includes(voice.phase)
  const hasContent = Boolean(draft.trim() || voice.recording)

  function submit(event) {
    event.preventDefault()
    if (busy || !hasContent) return
    onSend(draft, voice.recording)
    updateDraft('')
    voice.discard()
    input.current.focus()
  }

  function startRecording() {
    typedBeforeRecording.current = draft
    voice.start((text) => updateDraft([typedBeforeRecording.current.trimEnd(), text].filter(Boolean).join('\n')))
  }

  function cancelRecording() {
    voice.discard()
    updateDraft(typedBeforeRecording.current)
    input.current.focus()
  }

  return (
    <div className="composer-area">
      {voice.error && <div className="voice-alert" role="alert"><span>{voice.error}</span><IconButton label="Cerrar aviso de voz" onClick={voice.dismissError}><X size={16} /></IconButton></div>}
      <form className={`composer${busy ? ' composer--listening' : ''}`} onSubmit={submit} aria-label="Escribir un mensaje">
        {(busy || voice.recording) && (
          <div className="voice-note">
            <div className="voice-note__status" role="status">
              {voice.phase === 'recording' && <><span className="recording-dot" /> Grabando nota <time>{formatElapsed(voice.elapsed)}</time></>}
              {voice.phase === 'requesting' && 'Preparando el micrófono…'}
              {voice.phase === 'processing' && 'Terminando la transcripción…'}
              {voice.phase === 'ready' && <><Microphone size={17} /> Nota de voz · revisa el texto antes de enviar</>}
            </div>
            {voice.recording && <AudioPlayer blob={voice.recording.blob} label="Escuchar la nota antes de enviarla" />}
            <div className="voice-note__actions">
              {voice.phase === 'recording' && <button className="text-action" type="button" onClick={voice.stop}><Stop size={14} weight="fill" /> Terminar nota</button>}
              <button className="text-action text-action--muted" type="button" onClick={cancelRecording}><Trash size={15} /> Descartar nota</button>
            </div>
          </div>
        )}
        <label className="sr-only" htmlFor="message-input">Tu mensaje</label>
        <textarea
          ref={input}
          id="message-input"
          name="message"
          rows={2}
          value={draft}
          placeholder={product.placeholder}
          maxLength={product.maxMessageLength}
          readOnly={busy}
          onChange={(event) => updateDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) submit(event)
          }}
          aria-describedby="composer-help"
        />
        <div className="composer__toolbar">
          <div className="composer__tools">
            <button type="button" className={`voice-button${busy ? ' voice-button--active' : ''}`} disabled={busy || Boolean(voice.recording)} onClick={startRecording} aria-label="Grabar una nota de voz">
              <Microphone size={20} weight="bold" aria-hidden="true" /><span>Nota de voz</span>
            </button>
            <span className="composer__language">Español</span>
          </div>
          <button type="submit" className="send-button" aria-label="Enviar mensaje" title="Enviar mensaje" disabled={!hasContent || busy}><ArrowUp size={21} weight="bold" aria-hidden="true" /></button>
        </div>
      </form>
      <p className="composer-help" id="composer-help"><span>Solo en esta sesión. Puedes escribir o dictar tu idea.</span><span className="composer-help__keyboard"><kbd>Enter</kbd> enviar · <kbd>⇧ Enter</kbd> nueva línea</span></p>
    </div>
  )
}
