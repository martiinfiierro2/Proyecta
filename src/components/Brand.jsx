export function Brand({ compact = false }) {
  return (
    <span className={`brand${compact ? ' brand--compact' : ''}`}>
      <img src="/identidad/simbolo.svg" alt="" width="36" height="36" />
      {!compact && <span>Proyecta<span className="brand__dot">.</span></span>}
    </span>
  )
}
