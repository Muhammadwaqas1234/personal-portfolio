import { experience, projects } from '../../data/content'
import '../../styles/panels/experience.css'

// "1 yr 9 mos" from a YYYY-MM start date to today
function tenure(start) {
  const [y, m] = start.split('-').map(Number)
  const now = new Date()
  const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m) + 1
  const yrs = Math.floor(months / 12)
  const mos = months % 12
  return [yrs && `${yrs} yr${yrs > 1 ? 's' : ''}`, mos && `${mos} mo${mos > 1 ? 's' : ''}`].filter(Boolean).join(' ')
}

const projectName = (slug) => projects.find((p) => p.slug === slug)?.title.split(' — ')[0] ?? slug

export default function ExperiencePanel() {
  return (
    <section className="panel panel-row experience-panel" id="experience">
      <div className="panel-head">
        <span className="tag">👋 Experience</span>
        <h2>Where I <span>Build</span></h2>
        <p>Production AI for real clients — shipped, measured and maintained.</p>
        <a className="panel-btn" href="#contact">Hire Me →</a>

        <ol className="exp-timeline" aria-label="Career snapshot">
          <li><b>MS Artificial Intelligence</b><span>Air University, Islamabad</span></li>
          <li><b>Joined Techclomate</b><span>March 2025 · Applied AI Engineer</span></li>
          <li className="now"><b>Now</b><span>Shipping multi-agent AI to production</span></li>
        </ol>
      </div>

      <div className="exp-list">
        {experience.map((x) => (
          <article className="exp-card" key={x.role + x.company}>
            {/* Header */}
            <header className="exp-top">
              {x.logo ? (
                <a className="exp-logo has-img" href={x.url} target="_blank" rel="noreferrer" aria-label={`${x.company} website`}>
                  <img src={x.logo} alt="" width="46" height="46" />
                </a>
              ) : (
                <div className="exp-logo" aria-hidden="true">{x.company[0]}</div>
              )}
              <div className="exp-title">
                <h3>{x.role} <span>@ {x.company}</span></h3>
                <p>
                  <i className="fas fa-location-dot" aria-hidden="true" /> {x.location}
                  <b aria-hidden="true">·</b> Full-time
                  {x.start && <><b aria-hidden="true">·</b> {tenure(x.start)}</>}
                </p>
              </div>
              <span className="exp-period"><span className="live" aria-hidden="true" />{x.period}</span>
            </header>

            <p className="exp-sum">{x.summary}</p>


            {/* Grouped responsibilities */}
            {x.groups && (
              <div className="exp-groups">
                {x.groups.map((g) => (
                  <div className="exp-group" key={g.title}>
                    <h4><i className={`fas ${g.icon}`} aria-hidden="true" /> {g.title}</h4>
                    <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  </div>
                ))}
              </div>
            )}

            {/* Delivered projects + stack */}
            <footer className="exp-foot">
              {x.delivered && (
                <div className="exp-row">
                  <span className="exp-label">Delivered</span>
                  <div className="exp-chips">
                    {x.delivered.map((slug) => (
                      <a key={slug} href="#projects" className="exp-chip">{projectName(slug)}</a>
                    ))}
                  </div>
                </div>
              )}
              <div className="exp-row">
                <span className="exp-label">Stack</span>
                <div className="exp-tags">{(x.stack ?? x.tags).map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            </footer>
          </article>
        ))}
      </div>
    </section>
  )
}
