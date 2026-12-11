import { useCallback, useReducer, useRef, useState } from 'react'
import { ChatCircleText, List, Trash } from '@phosphor-icons/react'
import { Brand } from '../components/Brand.jsx'
import { Dialog } from '../components/Dialog.jsx'
import { IconButton } from '../components/IconButton.jsx'
import { Sidebar } from '../components/Sidebar.jsx'
import { product } from '../config/product.js'
import { Composer } from '../features/chat/components/Composer.jsx'
import { MessageList } from '../features/chat/components/MessageList.jsx'
import { Welcome } from '../features/chat/components/Welcome.jsx'
import { conversationsReducer, createConversation, createMessage } from '../features/chat/model/conversations.js'

export function App() {
  const [conversations, dispatch] = useReducer(conversationsReducer, [])
  const [activeId, setActiveId] = useState(null)
  const [drafts, setDrafts] = useState({})
  const [composerVersion, setComposerVersion] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const input = useRef(null)
  const conversation = conversations.find((item) => item.id === activeId)
  const draftKey = activeId ?? 'new'
  const draft = drafts[draftKey] ?? ''

  function updateDraft(text) {
    setDrafts((current) => ({ ...current, [draftKey]: text.slice(0, product.maxMessageLength) }))
  }

  function send(text, audio) {
    let id = activeId
    if (!id) {
      const next = createConversation()
      id = next.id
      dispatch({ type: 'create', conversation: next })
      setActiveId(id)
    }
    dispatch({ type: 'send', conversationId: id, message: createMessage(text, audio) })
  }

  function newConversation() {
    setActiveId(null)
    setDrafts((current) => ({ ...current, new: '' }))
    setComposerVersion((version) => version + 1)
    setMenuOpen(false)
  }

  function selectConversation(id) {
    setActiveId(id)
    setMenuOpen(false)
  }

  function deleteConversation() {
    if (!window.confirm('¿Eliminar esta conversación de esta sesión?')) return
    dispatch({ type: 'delete', conversationId: activeId })
    setDrafts((current) => { const next = { ...current }; delete next[activeId]; return next })
    newConversation()
  }

  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const closeHelp = useCallback(() => setHelpOpen(false), [])
  const sidebarProps = { conversations, activeId, onSelect: selectConversation, onNew: newConversation, onHelp: () => { setMenuOpen(false); setHelpOpen(true) } }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#workspace">Ir al chat</a>
      <div className="desktop-sidebar"><Sidebar {...sidebarProps} /></div>
      <div className="workspace-shell">
        <header className="workspace-header">
          <div className="workspace-header__identity">
            <IconButton className="mobile-menu" label="Abrir conversaciones" onClick={() => setMenuOpen(true)}><List size={23} /></IconButton>
            <span className="workspace-header__mobile-brand"><Brand compact /></span>
            <span className="workspace-header__icon"><ChatCircleText size={19} weight="duotone" /></span>
            <span className="workspace-header__title">{conversation?.title ?? 'Tu mesa de proyectos'}</span>
          </div>
          <div className="workspace-header__actions"><span className="version-label"><span /> Primera versión</span>{conversation && <IconButton label="Eliminar conversación" onClick={deleteConversation}><Trash size={19} /></IconButton>}</div>
        </header>
        <main className={`workspace${conversation ? ' workspace--conversation' : ''}`} id="workspace" tabIndex={-1}>
          <div className="workspace__content">
            {conversation ? <MessageList conversation={conversation} /> : <Welcome onSuggestion={(text) => { updateDraft(text); input.current?.focus() }} />}
          </div>
          <Composer key={`${draftKey}-${composerVersion}`} inputRef={input} value={draft} onChange={updateDraft} onSend={send} />
          {!conversation && <p className="workspace__scope">Empieza por contar tu idea. Los proyectos, presupuestos y despieces llegarán en las próximas fases.</p>}
        </main>
        <footer className="workspace-footer"><span>Hecho para pensar, aprender y construir.</span><span>Proyecta · 2026</span></footer>
      </div>
      {menuOpen && <Dialog title="Tus conversaciones" className="dialog--sidebar" onClose={closeMenu}><Sidebar {...sidebarProps} /></Dialog>}
      {helpOpen && <Dialog title="Sobre esta versión" onClose={closeHelp}>
        <div className="about-version">
          <p>Proyecta es un espacio para preparar proyectos de Tecnología a partir de una conversación.</p>
          <h3>Qué puedes probar</h3>
          <p>Escribir mensajes, grabar una nota de voz, revisar su transcripción y mantener varias conversaciones mientras esta página siga abierta.</p>
          <h3>Qué llegará después</h3>
          <p>Las propuestas de proyectos, los presupuestos y las vistas por piezas. Esta versión no genera respuestas ni guarda datos al cerrar o recargar.</p>
          <h3>Cómo funciona la voz</h3>
          <p>Se graba desde tu micrófono y el dictado utiliza el servicio de reconocimiento de tu navegador. Puede necesitar conexión y enviar audio a ese servicio. Si falla el dictado, puedes escuchar la nota y escribir su texto.</p>
          <p>Necesitas permitir el micrófono y abrir la aplicación en localhost o HTTPS. Las notas tienen un máximo de dos minutos.</p>
          <a className="about-version__link" href="/identidad/index.html" target="_blank" rel="noreferrer">Ver los logos de Proyecta ↗</a>
        </div>
      </Dialog>}
    </div>
  )
}
