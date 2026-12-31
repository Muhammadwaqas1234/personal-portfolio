import { profile } from '../data/content'

export function Footer() {
  const logo = `${import.meta.env.BASE_URL}images/logo-vikii.png`
  const social = [
    { href: profile.github, icon: 'fab fa-github', label: 'GitHub' },
    { href: profile.linkedin, icon: 'fab fa-linkedin-in', label: 'LinkedIn' },
    { href: profile.instagram, icon: 'fab fa-instagram', label: 'Instagram' },
    { href: profile.whatsapp, icon: 'fab fa-whatsapp', label: 'WhatsApp' },
    { href: `mailto:${profile.email}`, icon: 'fas fa-envelope', label: 'Email' },
  ]
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a href="#home" className="brand">
          <span className="brand-logo" style={{ '--logo': `url(${logo})`, '--dots': `url(${logo.replace('logo-vikii.png', 'logo-vikii-dots.png')})` }} aria-hidden="true" />
          <div><b>{profile.name}</b><small>{profile.role}</small></div>
        </a>
        <span className="footer-tag">Build · Automate · Scale</span>
        <div className="footer-social">
          {social.map((x) => (
            <a key={x.label} href={x.href} aria-label={x.label} {...(x.href.startsWith('mailto') ? {} : { target: '_blank', rel: "noopener noreferrer" })}>
              <i className={x.icon} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <p className="footer-copy">© {Math.max(new Date().getFullYear(), 2027)} {profile.name} · {profile.role} · <a href={`${import.meta.env.BASE_URL}blog/`} style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Blog</a></p>
    </footer>
  )
}
