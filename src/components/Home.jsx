import { useEffect, useRef } from 'react'
import Typed from 'typed.js'
import Reveal from './Reveal'
import HeroBackdrop from './HeroBackdrop'
import { profile, projects, certifications } from '../data/content'

const base = import.meta.env.BASE_URL
const logo = `${base}images/logo-vikii.png`

// Hero stats strip (counts come from the data so they never go stale)
const heroStats = [
  { icon: 'fa-briefcase', value: String(Math.max(1, Math.round((Date.now() - new Date(2025, 2, 1)) / 31557600000))), label: ['Years', 'Experience'] },
  { icon: 'fa-diagram-project', value: `${projects.length}+`, label: ['Production', 'AI Systems'] },
  { icon: 'fa-certificate', value: `${certifications.length}`, label: ['Certifications', 'Earned'] },
]

// Floating gold dust: fixed positions so server/client renders match
const dust = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 53) % 100}%`,
  delay: `${(i * 1.7) % 12}s`,
  dur: `${10 + ((i * 7) % 9)}s`,
  size: `${2 + (i % 3)}px`,
}))

export default function Home() {
  const typedEl = useRef(null)
  const [first, ...rest] = profile.name.split(' ')

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      typedEl.current.textContent = profile.typedRoles[0]
      return
    }
    const typed = new Typed(typedEl.current, {
      strings: profile.typedRoles,
      typeSpeed: 60,
      backSpeed: 30,
      backDelay: 1600,
      loop: true,
    })
    return () => typed.destroy()
  }, [])

  return (
    <section className="home" id="home">
      <HeroBackdrop />
      <div className="hero-dust" aria-hidden="true">
        {dust.map((d, i) => (
          <span key={i} style={{ left: d.left, animationDelay: d.delay, animationDuration: d.dur, width: d.size, height: d.size }} />
        ))}
      </div>

      <div className="home-grid">
        <i className="hero-vline" aria-hidden="true" />

        <Reveal className="home-content">
          <span className="hero-tag">👋 {profile.role} @ {profile.company}</span>
          <h1 className="hero-name">
            {first}
            <span>{rest.join(' ')}</span>
          </h1>
          <div className="hero-role">{profile.role}</div>
          <p className="home-role">I build <span className="multiple-text" ref={typedEl} /></p>
          <p className="home-desc">{profile.tagline}</p>

          <div className="button-group">
            <a href="#projects" className="btn btn-primary">View My Work <i className="fas fa-arrow-right" aria-hidden="true" /></a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
              <svg className="btn-send" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" /></svg>
            </a>
          </div>

          <div className="social-icons">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fab fa-github" aria-hidden="true" /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in" aria-hidden="true" /></a>
            <a href={profile.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram" aria-hidden="true" /></a>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="fab fa-whatsapp" aria-hidden="true" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><i className="fas fa-envelope" aria-hidden="true" /></a>
          </div>

          <div className="hero-stats">
            {heroStats.map((s) => (
              <div key={s.value + s.label[0]}>
                <i className={`fas ${s.icon}`} aria-hidden="true" />
                <p><b>{s.value}</b>{s.label[0]}{' '}<br />{s.label[1]}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="hero-visual" i={1}>
          <div className="stage">
            <span className="stage-mark" style={{ '--logo': `url(${logo})` }} aria-hidden="true" />
            <span className="stage-ray" aria-hidden="true" />
            <span className="stage-arch" aria-hidden="true" />
            <span className="stage-floor" aria-hidden="true" />
            <picture>
              <source srcSet={`${base}images/waqas-cutout.webp`} type="image/webp" />
              <img
                className="stage-me"
                src={`${base}images/waqas-cutout.png`}
                alt={profile.name}
                width="600"
                height="800"
                fetchpriority="high"
              />
            </picture>
            <span className="stage-mist" aria-hidden="true" />
          </div>

          <div className="hero-quick">
            <a className="btn btn-ghost" tabIndex={-1} href={profile.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="btn btn-ghost" tabIndex={-1} href={`tel:${profile.phone.replace(/\s/g, '')}`}>Call</a>
            <a className="btn btn-ghost" tabIndex={-1} href={`mailto:${profile.email}`}>Email</a>
            <a className="btn btn-ghost" tabIndex={-1} href={profile.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </Reveal>

        <aside className="hero-aside">
          <div className="hero-avail">Open to AI Engineering<br />Roles &amp; Projects</div>
          <div className="hero-script">Build<br />Intelligent<br />Systems</div>
        </aside>
      </div>

      <svg className="hero-wave" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 20C90 95 180 70 330 72S700 90 840 62S950 10 1000 4" />
        <path d="M0 45C120 110 300 80 520 84S880 80 1000 30" />
      </svg>
    </section>
  )
}
