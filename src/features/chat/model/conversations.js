export function createConversation() {
  return { id: crypto.randomUUID(), title: 'Nueva conversación', messages: [] }
}

export function createMessage(text, audio = null) {
  return { id: crypto.randomUUID(), text: text.trim(), audio, createdAt: Date.now() }
}

export function getConversationTitle(text) {
  const title = text.trim().replace(/\s+/g, ' ')
  return title.length > 42 ? `${title.slice(0, 42).trimEnd()}…` : title || 'Nota de voz'
}

export function conversationsReducer(state, action) {
  switch (action.type) {
    case 'create':
      return [...state, action.conversation]
    case 'send':
      return state.map((conversation) => conversation.id === action.conversationId
        ? {
            ...conversation,
            title: conversation.messages.length ? conversation.title : getConversationTitle(action.message.text),
            messages: [...conversation.messages, action.message],
          }
        : conversation)
    case 'delete':
      return state.filter((conversation) => conversation.id !== action.conversationId)
    default:
      return state
  }
}
