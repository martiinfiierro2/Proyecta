import { useEffect, useRef } from 'react'

export function AudioPlayer({ blob, label = 'Nota de voz' }) {
  const player = useRef(null)

  useEffect(() => {
    const url = URL.createObjectURL(blob)
    const element = player.current
    element.src = url
    return () => {
      element.pause()
      element.removeAttribute('src')
      element.load()
      URL.revokeObjectURL(url)
    }
  }, [blob])

  return <audio ref={player} className="audio-player" aria-label={label} controls preload="metadata" />
}
