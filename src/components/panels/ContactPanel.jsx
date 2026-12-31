import { useState } from 'react'
import { profile } from '../../data/content'
import '../../styles/panels/contact.css'

export default function ContactPanel() {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const text = encodeURIComponent(`Hi, I'm ${f.name} (${f.email}): ${f.message}`)
    const url = `${profile.whatsapp}?text=${text}`
    const w = window.open(url, '_blank')
    if (w) w.opener = null
    else window.location.assign(url) // popup blocked → open in this tab
  }
  const links = [
    { icon: 'fa-solid fa-envelope', href: `mailto:${profile.email}`, text: profile.email },
    { icon: 'fa-brands fa-whatsapp', href: profile.whatsapp, text: profile.phone },
    { icon: 'fa-brands fa-linkedin-in', href: profile.linkedin, text: 'LinkedIn — ' + profile.name },
    { icon: 'fa-brands fa-github', href: profile.github, text: profile.githubHandle },
    { icon: 'fa-brands fa-instagram', href: profile.instagram, text: `${profile.instagramName} · ${profile.instagramHandle}` },
  ]
  return (
    <section className="panel contact-panel" id="contact">
      <div className="cp-info">
        <span className="cp-plane"><i className="fa-solid fa-paper-plane" aria-hidden="true" /></span>
        <h2 className="panel-title">Let's Work <span>Together!</span></h2>
        <p>Open to Applied AI roles and freelance projects — I usually reply within a day.</p>
        <ul className="cp-links">
          {links.map((l) => (
            <li key={l.icon}>
              <a href={l.href} target={l.href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer">
                <i className={l.icon} aria-hidden="true" /><span>{l.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <form className="cp-form" onSubmit={submit}>
        <div className="cp-row">
          <label>Name<input required value={f.name} onChange={set('name')} placeholder="Your name" autoComplete="name" /></label>
          <label>Email<input required type="email" value={f.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" /></label>
        </div>
        <label>Message<textarea required rows={4} value={f.message} onChange={set('message')} placeholder="Tell me about your project…" /></label>
        <button type="submit"><i className="fa-brands fa-whatsapp" aria-hidden="true" /> Send on WhatsApp</button>
      </form>
    </section>
  )
}
