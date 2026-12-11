import { useEffect, useRef } from 'react'
import { X } from '@phosphor-icons/react'
import { IconButton } from './IconButton.jsx'

export function Dialog({ title, children, onClose, className = '' }) {
  const dialog = useRef(null)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} className={`dialog ${className}`} aria-label={title} onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <div className="dialog__body">
        <div className="dialog__header"><h2>{title}</h2><IconButton label="Cerrar ventana" onClick={onClose}><X size={20} /></IconButton></div>
        {children}
      </div>
    </dialog>
  )
}
