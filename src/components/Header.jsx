import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

const logo = `${import.meta.env.BASE_URL}images/logo-vikii.png`

export default function Header() {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const barRef = useRef(null)
  const headerRef = useRef(null)

  // Scroll progress, header backing, active section (rAF-throttled)
  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      const y = window.scrollY
      setScrolled(y > 20)
      const docH = document.documentElement.scrollHeight - window.innerHeight
      if (barRef.current) barRef.current.style.width = (docH > 0 ? (y / docH) * 100 : 0) + '%'

      // Pick the section nearest above the reading line, in real page order;
      // at the very bottom, the last section (Contact) wins even if it's short.
      let cur = links[0].id, best = -Infinity
      for (const l of links) {
        const el = document.getElementById(l.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top < 200 && top > best) { best = top; cur = l.id }
      }
      const lastEl = document.getElementById(links[links.length - 1].id)
      if (docH > 0 && y >= docH - 4 && lastEl && lastEl.getBoundingClientRect().top < window.innerHeight * 0.75) cur = links[links.length - 1].id
      setActive(cur)
    }
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update) }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Mobile menu: close on Escape, outside tap, or when resized to desktop
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onDown = (e) => { if (!headerRef.current?.contains(e.target)) setOpen(false) }
    const mq = window.matchMedia('(min-width: 1001px)')
    const onMq = (e) => e.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    mq.addEventListener('change', onMq)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  return (
    <>
      <div className="scroll-progress" ref={barRef} />
      <header ref={headerRef} className={`header${scrolled || open ? ' scrolled' : ''}`}>
        <div className="inner-h">
          <a href="#home" className="brand">
            <span className="brand-logo" style={{ '--logo': `url(${logo})`, '--dots': `url(${logo.replace('logo-vikii.png', 'logo-vikii-dots.png')})` }} aria-hidden="true" />
            <div>
              <b>{profile.name}</b>
              <small>{profile.role}</small>
            </div>
          </a>

          <nav id="main-nav" className={`navbar${open ? ' open' : ''}`} aria-label="Main">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={active === l.id ? 'on' : undefined}
                aria-current={active === l.id ? 'true' : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="talk-btn" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
              Let's Talk
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" /></svg>
            </a>
            <button
              type="button"
              className={`menu-btn${open ? ' open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="main-nav"
              onClick={() => setOpen((o) => !o)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
