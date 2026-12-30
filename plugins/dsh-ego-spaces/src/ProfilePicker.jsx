import * as React from 'react'

export function Avatar({ profile }) {
  const [failed, setFailed] = React.useState(null)
  if (profile?.avatar && failed !== profile.avatar) {
    return <img className="es-face" src={profile.avatar} alt="" draggable={false}
      onError={() => setFailed(profile.avatar)} />
  }
  const name = profile?.name || '?'
  const hue = Array.from(profile?.id || name).reduce((n, c) => (n * 31 + c.codePointAt(0)) % 360, 0)
  return <span className="es-face" aria-hidden="true" style={{ background: `hsl(${hue} 48% 39%)` }}>
    {Array.from(name)[0].toUpperCase()}
  </span>
}

export function ProfilePicker({ items, value, change, disabled, label }) {
  const trigger = React.useRef(null)
  const popup = React.useRef(null)
  const id = React.useId()
  const [open, setOpen] = React.useState(false)
  const current = items.find(p => p.id === value)
  const close = () => {
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }
  React.useLayoutEffect(() => {
    if (!open || !current) return
    const panel = popup.current
    const button = trigger.current
    const container = button.closest('.es-overview')
    function position() {
      const box = button.getBoundingClientRect()
      const bounds = container.getBoundingClientRect()
      const upper = box.top - bounds.top - 16
      const lower = bounds.bottom - box.bottom - 16
      const above = upper >= Math.min(234, panel.scrollHeight + 2) || upper >= lower
      panel.style.maxWidth = `${Math.max(0, Math.min(224, bounds.width - 16))}px`
      panel.style.maxHeight = `${Math.max(42, Math.min(234, above ? upper : lower))}px`
      panel.style.left = `${Math.max(bounds.left + 8, Math.min(box.right, bounds.right - 8) - panel.offsetWidth)}px`
      panel.style.top = `${above ? box.top - panel.offsetHeight - 6 : box.bottom + 6}px`
    }
    panel.showPopover?.()
    position()
    const selected = panel.querySelector('[aria-selected="true"]') || panel.firstElementChild
    selected?.focus({ preventScroll: true })
    if (selected) panel.scrollTop = selected.offsetTop - (panel.clientHeight - selected.offsetHeight) / 2
    const outside = event => {
      if (!panel.contains(event.target) && !button.contains(event.target)) dismiss()
    }
    const dismiss = () => setOpen(false)
    const observer = new ResizeObserver(position)
    observer.observe(container)
    document.addEventListener('pointerdown', outside, true)
    document.addEventListener('focusin', outside, true)
    container.addEventListener('scroll', dismiss)
    window.addEventListener('resize', position)
    return () => {
      observer.disconnect()
      document.removeEventListener('pointerdown', outside, true)
      document.removeEventListener('focusin', outside, true)
      container.removeEventListener('scroll', dismiss)
      window.removeEventListener('resize', position)
      if (panel.hidePopover && panel.matches(':popover-open')) panel.hidePopover()
    }
  }, [open, current?.id])
  function navigate(e) {
    if (e.key === 'Tab') { close(); return }
    const options = Array.from(popup.current.children)
    const index = options.indexOf(document.activeElement)
    const next = { ArrowDown: (index + 1) % options.length,
      ArrowUp: (index + options.length - 1) % options.length, Home: 0, End: options.length - 1 }
    if (e.key !== 'Escape' && !Object.hasOwn(next, e.key)) return
    e.preventDefault()
    e.stopPropagation()
    if (e.key === 'Escape') close()
    else options[next[e.key]].focus()
  }
  if (!current) return null
  return <>
    <button className="es-picker" type="button" ref={trigger} disabled={disabled}
      aria-label={`${label} · ${current.name}`} title={current.name} aria-haspopup="listbox"
      aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}
      onKeyDown={e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOpen(true) } }}>
      <Avatar profile={current} /><span className="es-profile-name">{current.name}</span>
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </button>
    {open && <div id={id} ref={popup} className="es-profile-list" role="listbox" popover="manual"
      aria-label={label} onKeyDown={navigate}>
      {items.map(p => <button type="button" role="option" key={p.id} tabIndex={-1} title={p.name}
        aria-selected={p.id === value} onClick={() => { change(p.id); close() }}>
        <Avatar profile={p} /><span className="es-profile-name">{p.name}</span>
        {p.id === value && <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m3 8 3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>}
      </button>)}
    </div>}
  </>
}