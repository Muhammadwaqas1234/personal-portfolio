import '../styles/side-backdrop.css'

/* Site-wide 3D gutter pieces, one per project. Thin gold wireframe / smoked-glass
   objects with forest-green accents. Pure CSS 3D, transform/opacity only, decorative:
   aria-hidden, no pointer events, frozen under reduced motion. */

const Piece = ({ id, idx, name, tag, children }) => (
  <figure className={`s3 s3-${id}`}>
    <div className="s3-stage">
      <div className={`s3-spin ${id}-spin`}>{children}</div>
      <i className="s3-shadow" />
    </div>
    <figcaption className="s3-label">
      <span className="s3-idx">{idx}</span>
      <span className="s3-name">{name}</span>
      <span className="s3-tag">{tag}</span>
    </figcaption>
  </figure>
)

const Saino = () => (
  <Piece id="saino" idx="01" name="saino" tag="voice">
    <i className="orb" />
    <i className="ring a" /><i className="ring b" /><i className="ring c" />
  </Piece>
)

const Neo = () => (
  <Piece id="neo" idx="02" name="neo" tag="culling">
    {[0, 1, 2].map((n) => <i key={n} className="photo" style={{ '--n': n }} />)}
    <i className="photo top"><b /></i>
  </Piece>
)

const Scai = () => (
  <Piece id="scai" idx="03" name="scai" tag="rag">
    {[0, 1, 2].map((n) => (
      <i key={n} className="page" style={{ '--n': n }}><b /><b /><b className="hit" /><b /></i>
    ))}
    <i className="scan" />
  </Piece>
)

const Copilot = () => (
  <Piece id="copilot" idx="04" name="copilot" tag="crm">
    <i className="base" />
    <i className="wave" style={{ '--n': 0 }} /><i className="wave" style={{ '--n': 1 }} />
    <i className="mic" />
  </Piece>
)

const Clodio = () => (
  <Piece id="clodio" idx="05" name="clodio" tag="mcp">
    {[0, 1, 2, 3, 4, 5].map((n) => <i key={n} className="side" style={{ '--n': n }} />)}
    {[0, 1, 2].map((n) => <b key={n} className="node" style={{ '--n': n }} />)}
  </Piece>
)

const Numo = () => (
  <Piece id="numo" idx="06" name="numo" tag="health">
    <i className="arc a1" /><i className="arc a2" /><i className="arc a3" />
    <i className="core" />
  </Piece>
)

const Haskh = () => (
  <Piece id="haskh" idx="07" name="haskh" tag="ocr">
    <i className="doc">
      <span className="ur">اردو</span>
      {[0, 1, 2, 3].map((n) => <b key={n} style={{ '--n': n }} />)}
      <i className="beam" />
    </i>
  </Piece>
)

export default function SideBackdrop() {
  return (
    <div className="side-backdrop" aria-hidden="true">
      <div className="sb-side sb-left"><Saino /><Neo /><Scai /><Copilot /></div>
      <div className="sb-side sb-right"><Clodio /><Numo /><Haskh /></div>
    </div>
  )
}
