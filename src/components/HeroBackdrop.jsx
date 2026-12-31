import '../styles/hero-backdrop.css'

/* Original "floating workspace" behind the hero: our own AI-engineering panels
   drifting slowly in 3D at low opacity (transform/opacity only → GPU-cheap).
   Decorative: aria-hidden, no pointer events, frozen under reduced motion. */

const AgentGraph = () => (
  <svg viewBox="0 0 220 130" className="hb-svg">
    <g className="hb-edges">
      <path d="M30 65 L100 25 M30 65 L100 65 M30 65 L100 105 M100 25 L180 45 M100 65 L180 45 M100 65 L180 95 M100 105 L180 95" />
    </g>
    {[[30, 65, 'Planner'], [100, 25, 'RAG'], [100, 65, 'Tools'], [100, 105, 'Voice'], [180, 45, 'MCP'], [180, 95, 'Report']].map(([x, y, t]) => (
      <g key={t}>
        <circle cx={x} cy={y} r="9" />
        <text x={x} y={y + 22} textAnchor="middle">{t}</text>
      </g>
    ))}
  </svg>
)

const panels = [
  { cls: 'p1', title: 'agents.graph', body: <AgentGraph /> },
  {
    cls: 'p2', title: 'terminal — agent run',
    body: (
      <pre>{`$ run workflow --client=acme
› planner   : 4 tasks queued
› retriever : top-k=8  recall@8 0.93
› tools/mcp : crm.update ✓
› voice     : call answered 0.6s
✓ completed in 3.2s`}</pre>
    ),
  },
  {
    cls: 'p3', title: 'orchestrator.py',
    body: (
      <pre>{`agents = [Planner(), Retriever(),
          ToolCaller(mcp), Reporter()]
result = await crew.run(task,
          budget_usd=0.02)`}</pre>
    ),
  },
  {
    cls: 'p4', title: 'gcp · deploy',
    body: (
      <div className="hb-pipe">
        {['build', 'test', 'cloud run', 'live'].map((s) => <span key={s}>{s}</span>)}
      </div>
    ),
  },
  {
    cls: 'p5', title: 'llm cost / day',
    body: (
      <div className="hb-bars">
        {[90, 78, 64, 52, 40, 31, 24].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
      </div>
    ),
  },
  {
    cls: 'p6', title: 'fine-tune · cuda',
    body: (
      <pre>{`epoch 3/3  loss 0.412
gpu: A100  util 97%
eval acc  +11.4%`}</pre>
    ),
  },
]

export default function HeroBackdrop() {
  return (
    <div className="hero-backdrop" aria-hidden="true">
      <div className="hb-scene">
        {panels.map((p) => (
          <div key={p.cls} className={`hb-panel ${p.cls}`}>
            <div className="hb-bar"><i /><i /><i /><b>{p.title}</b></div>
            {p.body}
          </div>
        ))}
      </div>
    </div>
  )
}
