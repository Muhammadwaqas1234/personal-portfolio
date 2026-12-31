import { techStack, expertise } from '../../data/content'
import '../../styles/panels/skills.css'

export default function SkillsPanel() {
  return (
    <section className="panel panel-row skills-panel" id="skills">
      <div className="panel-head">
        <span className="tag">👋 My Skills</span>
        <h2>Technical <span>Skills</span></h2>
        <p>The tools and platforms I ship production AI with.</p>
        <a className="panel-btn" href="#projects">View Projects →</a>
      </div>

      <div className="sk-body">
        <ul className="sk-grid">
          {techStack.map((t) => (
            <li className="sk-tile" key={t.name}>
              <span className="sk-logo">
                {t.logo
                  ? <img src={t.logo} alt="" width="30" height="30" loading="lazy" />
                  : <i className={`fas ${t.icon}`} aria-hidden="true" />}
              </span>
              <b>{t.name}</b>
              <small>{t.use}</small>
            </li>
          ))}
        </ul>

        <div className="sk-exp">
          <span className="sk-exp-label">Core expertise · roles I'm hired for</span>
          <ul className="sk-roles">
            {expertise.map((e) => (
              <li className="sk-role" key={e.title}>
                <span className="sk-role-ic"><i className={`fas ${e.icon}`} aria-hidden="true" /></span>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.desc}</p>
                  <span className="sk-role-tools">{e.tools.join(' · ')}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
