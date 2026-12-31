import { profile } from '../../data/content'
import '../../styles/panels/about.css'

const base = import.meta.env.BASE_URL

const facts = [
  { k: 'Role', v: profile.role },
  { k: 'Company', v: profile.company },
  { k: 'Since', v: profile.joined },
  { k: 'Degree', v: 'MS in AI' },
]

const focus = [
  { icon: 'fa-diagram-project', label: 'Multi-Agent Systems', sub: 'Plan, act & hand off' },
  { icon: 'fa-gears', label: 'AI Automation', sub: 'Whole workflows, end to end' },
  { icon: 'fa-microphone-lines', label: 'Voice & AI Agents', sub: 'Real-time, sub-second' },
  { icon: 'fa-plug', label: 'MCP & Fine-Tuning', sub: 'Tools, data & open LLMs' },
]

export default function AboutPanel() {
  return (
    <section className="panel about-panel" id="about">
      <figure className="about-photo">
        <picture>
          <source srcSet={`${base}images/waqas-cutout.webp`} type="image/webp" />
          <img src={`${base}images/waqas-cutout.png`} alt={profile.name} loading="lazy" width="818" height="1200" />
        </picture>
        <figcaption><i className="fas fa-location-dot" aria-hidden="true" /> {profile.location}</figcaption>
      </figure>

      <div className="about-body">
        <h2 className="panel-title">About <span>Me</span></h2>
        <p className="about-lead">
          I turn LLMs into <strong>production AI</strong> that does real work.
        </p>
        <p className="about-text">
          At {profile.company} I design multi-agent architectures where specialised agents plan, call tools,
          retrieve knowledge and hand work to each other — automating complete business processes,
          with evaluation and cost control built in.
        </p>
        <dl className="about-facts">
          {facts.map((f) => (
            <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
          ))}
        </dl>
        <div className="about-actions">
          <a className="panel-btn about-btn-solid" href="#contact">Let's Talk <i className="fas fa-arrow-right" aria-hidden="true" /></a>
          <a className="panel-btn" href="#experience">View Experience</a>
        </div>
      </div>

      <ul className="about-focus">
        {focus.map((f) => (
          <li key={f.label}>
            <span className="about-ico"><i className={`fas ${f.icon}`} aria-hidden="true" /></span>
            <span><b>{f.label}</b><small>{f.sub}</small></span>
          </li>
        ))}
      </ul>

      <div className="about-code" aria-label="Profile summary as code">
        <div className="code-bar"><i /><i /><i /><span>engineer.ts</span></div>
        <pre>
<span className="k">const</span> <span className="v">engineer</span> = {'{'}{'\n'}
{'  '}name: <span className="s">"{profile.name}"</span>,{'\n'}
{'  '}role: <span className="s">"Applied AI"</span>,{'\n'}
{'  '}focus: <span className="s">"Agentic AI"</span>,{'\n'}
{'  '}stack: [<span className="s">"MCP"</span>, <span className="s">"RAG"</span>, <span className="s">"GCP"</span>],{'\n'}
{'  '}ships: <span className="b">true</span>,{'\n'}
{'}'};</pre>
        <div className="code-status"><span className="dot" /> shipping to production</div>
      </div>
    </section>
  )
}
