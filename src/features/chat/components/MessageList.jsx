import { useEffect, useRef } from 'react'
import { Microphone } from '@phosphor-icons/react'
import { AudioPlayer } from '../../../components/AudioPlayer.jsx'
import { product } from '../../../config/product.js'

const clock = new Intl.DateTimeFormat('es', { hour: '2-digit', minute: '2-digit' })

export function MessageList({ conversation }) {
  const end = useRef(null)

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: 'instant', block: 'end' })
  }, [conversation.id, conversation.messages.length])

  return (
    <section className="conversation" aria-label="Mensajes de la conversación">
      <p className="conversation__notice">{product.notice}</p>
      <div className="messages" role="log" aria-label="Tus mensajes" aria-live="polite" aria-relevant="additions">
        {conversation.messages.map((message) => (
          <article className="message" key={message.id}>
            <div className="message__meta"><span>Tú</span><time dateTime={new Date(message.createdAt).toISOString()}>{clock.format(message.createdAt)}</time></div>
            <div className="message__bubble">
              {message.audio && <><span className="message__voice-label"><Microphone size={15} aria-hidden="true" /> Nota de voz</span><AudioPlayer blob={message.audio.blob} /></>}
              {message.text && <p>{message.text}</p>}
            </div>
          </article>
        ))}
      </div>
      <p className="conversation__pending">Tu idea está preparada. Aquí construiremos la propuesta en la siguiente fase.</p>
      <div ref={end} aria-hidden="true" />
    </section>
  )
}
