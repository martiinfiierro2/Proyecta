import { ArrowUpRight, ChatCircleText, NotePencil, Plus, Question } from '@phosphor-icons/react'
import { Brand } from './Brand.jsx'

export function Sidebar({ conversations, activeId, onSelect, onNew, onHelp }) {
  const visible = conversations.filter((conversation) => conversation.messages.length)

  return (
    <aside className="sidebar" aria-label="Conversaciones">
      <button className="sidebar__brand" type="button" onClick={onNew} aria-label="Proyecta, nueva conversación"><Brand /></button>
      <button className="new-chat" type="button" onClick={onNew}><Plus size={19} weight="bold" /> Nueva conversación<NotePencil className="new-chat__end" size={18} /></button>
      <div className="sidebar__conversations">
        <h2>Conversaciones</h2>
        {visible.length ? (
          <nav aria-label="Tus conversaciones"><ul className="chat-list">{[...visible].reverse().map((conversation) => (
            <li key={conversation.id}><button type="button" className={`chat-list__item${activeId === conversation.id ? ' chat-list__item--active' : ''}`} onClick={() => onSelect(conversation.id)} aria-current={activeId === conversation.id ? 'page' : undefined} title={conversation.title}><ChatCircleText size={18} aria-hidden="true" /><span>{conversation.title}</span></button></li>
          ))}</ul></nav>
        ) : <p className="sidebar__empty">Un espacio para tus ideas.<br />Tu primera conversación aparecerá aquí.</p>}
      </div>
      <div className="sidebar__bottom">
        <div className="sidebar-note"><span className="sidebar-note__graphic" aria-hidden="true"><span /><span /><span /></span><p>Primero la idea.<br /><strong>Después, pieza a pieza.</strong></p></div>
        <button className="sidebar-link" type="button" onClick={onHelp}><Question size={18} /> Sobre esta versión</button>
        <a className="sidebar-link" href="/identidad/index.html" target="_blank" rel="noreferrer">Identidad de Proyecta<ArrowUpRight size={16} /></a>
        <p className="sidebar__session">Las conversaciones duran esta sesión.</p>
      </div>
    </aside>
  )
}
