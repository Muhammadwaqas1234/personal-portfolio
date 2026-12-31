import { projects, certifications } from '../../data/content'
import '../../styles/panels/projects.css'
import CoverFx from '../CoverFx'

export default function ProjectsPanel() {
  return (
    <section className="panel projects-panel" id="projects">
      <div className="pp-head panel-head">
        <span className="tag">👋 My Work</span>
        <h2>Featured <span>Projects</span></h2>
        <p>Production AI systems, shipped end to end.</p>
        <a className="panel-btn" href="#contact">Discuss a Project <i className="fa-solid fa-arrow-right" aria-hidden="true" /></a>
      </div>
      <div className="pp-grid">
        {projects.map((p) => (
          <article className="pp-card has-cover" key={p.title}>
            <div className="pp-cover">
              <img src={p.image} alt={`${p.title} — system illustration`} loading="lazy" width="1600" height="1000" />
              {!['saino', 'copilot', 'neo', 'clodio', 'numo', 'scai', 'haskh'].includes(p.slug) && <span className="pp-badge">{p.badge}</span>}
              <CoverFx slug={p.slug} />
            </div>
            <div className="pp-body">
              <h3><i className={`fa-solid ${p.icon}`} aria-hidden="true" /> {p.title}</h3>
              <p title={p.desc}>{p.desc}</p>
              <ul className="pp-tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <a className="pp-more" href={`${import.meta.env.BASE_URL}projects/${p.slug}/`}>Case study <i className="fa-solid fa-arrow-right" aria-hidden="true" /><span className="sr-only"> — {p.title}</span></a>
            </div>
          </article>
        ))}
      </div>
      <div id="certificates" className="pp-certs">
        <div className="pp-certs-head">
          <h3><i className="fa-solid fa-award" aria-hidden="true" /> Certifications</h3>
          <span className="pp-certs-sub">Selected credentials · click to verify</span>
        </div>
        <div className="cred-grid">
          {certifications.map((c) => (
            <a className="cred" key={c.title} href={c.verifyUrl} target="_blank" rel="noreferrer">
              <span className="cred-seal"><i className={`fa-solid ${c.icon}`} aria-hidden="true" /></span>
              <strong>{c.title}</strong>
              <span className="cred-kind">{c.kind}</span>
              <ul className="cred-skills">{c.skills.map((k) => <li key={k}>{k}</li>)}</ul>
              <span className="cred-foot">
                <span>{c.issuer}</span>
                <span className="cred-verify">Verify <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /></span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
