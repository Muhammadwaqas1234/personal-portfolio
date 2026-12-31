import { services } from '../../data/content'
import '../../styles/panels/services.css'

export default function ServicesPanel() {
  return (
    <section className="panel panel-row services-panel" id="services">
      <div className="panel-head">
        <span className="tag">👋 What I Do</span>
        <h2>My <span>Services</span></h2>
        <p>Production AI for businesses — from first prototype to a system your team relies on.</p>
        <a className="panel-btn" href="#contact">Start a Project →</a>
        <ul className="svc-process" aria-label="How we work">
          <li><b>01</b> Discover</li>
          <li><b>02</b> Prototype</li>
          <li><b>03</b> Ship &amp; scale</li>
        </ul>
      </div>
      <div className="svc-grid">
        {services.map((s) => (
          <article className={`svc-card${s.popular ? ' is-popular' : ''}`} key={s.title}>
            {s.popular && <span className="svc-flag">Most requested</span>}
            <header className="svc-head">
              <span className="svc-icon"><i className={`fas ${s.icon}`} aria-hidden="true" /></span>
              <h3>{s.title}</h3>
            </header>
            <p>{s.desc}</p>
            {s.deliverables && (
              <ul className="svc-deliv">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
