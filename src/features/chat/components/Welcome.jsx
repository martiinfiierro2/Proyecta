import { ArrowUpRight, Cube, Hammer, Stack } from '@phosphor-icons/react'
import { product, suggestions } from '../../../config/product.js'

const icons = { structures: Cube, useful: Hammer, materials: Stack }

export function Welcome({ onSuggestion }) {
  return (
    <section className="welcome" aria-labelledby="welcome-title">
      <div className="welcome__mark" aria-hidden="true"><img src="/identidad/simbolo.svg" width="62" height="62" alt="" /></div>
      <p className="welcome__intro">De una idea a algo que puedes construir.</p>
      <h1 id="welcome-title">{product.welcome}</h1>
      <p className="welcome__description">{product.description}</p>
      <div className="suggestions">
        {suggestions.map((suggestion) => {
          const Icon = icons[suggestion.id]
          return (
            <button type="button" className="suggestion" key={suggestion.id} onClick={() => onSuggestion(suggestion.prompt)}>
              <span className={`suggestion__icon suggestion__icon--${suggestion.id}`}><Icon size={22} weight="duotone" aria-hidden="true" /></span>
              <span><strong>{suggestion.title}</strong><span className="suggestion__detail">{suggestion.detail}</span></span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          )
        })}
      </div>
    </section>
  )
}
