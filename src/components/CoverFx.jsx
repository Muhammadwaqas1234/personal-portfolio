// Animated motion layers drawn over each project cover (1600x1000 cover space).
// Shared by the Projects panel and the static case-study pages (scripts/seo-pages.mjs).
export default function CoverFx({ slug }) {
  const p = { slug }
  return (
    <>
    {p.slug === 'scai' && (
      <svg className="sc-fx" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true">
        {/* scan line gliding down the contract page */}
        <rect className="sc-scan" x="112" y="0" width="318" height="4" rx="2" />
        {/* cited line glowing on the PDF */}
        <rect className="sc-cite" x="122" y="497" width="292" height="42" rx="5" transform="rotate(-2 268 518)" />
        {/* snippets flying page → agent */}
        {[0, 1, 2].map((n) => (
          <rect key={n} className="sc-snip" style={{ '--n': n }} x="-22" y="-5" width="44" height="10" rx="4">
            <animateMotion dur="3s" begin={`${n}s`} repeatCount="indefinite" path="M420 520 C520 500 600 500 700 500" />
          </rect>
        ))}
        {/* agent orb */}
        <circle className="sc-ring" cx="700" cy="500" r="56" /><circle className="sc-ring r2" cx="700" cy="500" r="56" />
        <g className="sc-orb"><circle r="36" /><text y="6">AI</text></g>
        {/* chain: Search → Rerank → Read */}
        {[[560, 114], [690, 116], [820, 101]].map(([x, w], i) => (
          <rect key={x} className="sc-step" style={{ '--i': i }} x={x} y="660" width={w} height="42" rx="21" />
        ))}
        <path className="sc-chain" d="M700 536 L700 600 M617 640 L617 600 L870 600 L870 640" />
        {/* answer typing reveal (masks the two answer lines) */}
        <rect className="sc-mask m1" x="1000" y="489" width="410" height="27" />
        <rect className="sc-mask m2" x="1000" y="516" width="410" height="29" />
        {/* citation chip linked back to the cited line */}
        <path className="sc-link" d="M414 512 C620 560 820 640 1002 570" />
        <rect className="sc-chip" x="1002" y="556" width="183" height="29" rx="14.5" />
      </svg>
    )}
    {p.slug === 'numo' && (
      <svg className="nm-fx" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true">
        {/* heartbeat: watch → AI coach */}
        <path className="nm-ecg" d="M462 684 L540 650 L560 650 L572 612 L588 690 L602 640 L616 650 L652 620 L700 560" />
        {/* activity rings filling (food / workout / sleep) */}
        <circle className="nm-ring r1" cx="770" cy="510" r="125" pathLength="100" />
        <circle className="nm-ring r2" cx="770" cy="510" r="99" pathLength="100" />
        <circle className="nm-ring r3" cx="770" cy="510" r="73" pathLength="100" />
        {/* AI → meal card spark */}
        <path className="nm-spark-path" d="M880 470 C960 380 1020 320 1100 300" />
        <circle className="nm-spark" r="6"><animateMotion dur="2.6s" repeatCount="indefinite" path="M880 470 C960 380 1020 320 1100 300" /></circle>
        {/* workout progress */}
        <rect className="nm-prog" x="1121" y="504" width="262" height="10" rx="5" />
        {/* water fill + sleep glow */}
        <rect className="nm-water" x="1126" y="603" width="32" height="34" rx="8" />
        <circle className="nm-moon" cx="1278" cy="622" r="22" />
      </svg>
    )}
    {p.slug === 'neo' && (
      <span className="neo-fx" aria-hidden="true">
        {[0, 1, 2, 3].map((n) => <i key={n} className={`neo-shot ${n % 2 ? 'face' : 'land'}`} style={{ '--n': n }} />)}
        <i className="neo-fly keep land" /><i className="neo-fly drop face" />
        <span className="neo-edit"><i className="after" /><i className="before" /><i className="bar" /></span>
      </span>
    )}
    {p.slug === 'copilot' && (
      <svg className="cp-fx" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true">
        {/* sound arcs leaving the mechanic's mic */}
        {[0, 1, 2].map((n) => <path key={n} className="cp-arc" style={{ '--n': n }} d="M424 641 Q446 663 424 685" />)}
        {/* voice beam: mouth → CRM voice bar, and → new job row */}
        <path className="cp-beam" d="M432 664 C560 690 640 790 836 786" />
        <path className="cp-beam b2" d="M432 660 C560 610 680 600 818 594" />
        {/* voice cursor: presses "+ New job", then lands on the new row */}
        <g className="cp-cursor"><circle r="16" /><circle r="5" className="dot" /><text x="22" y="-14">voice</text></g>
        {/* new row glow */}
        <rect className="cp-row" x="820" y="567" width="680" height="51" rx="4" />
        {/* CRM mic pulse + equaliser */}
        <circle className="cp-pulse" cx="859" cy="785" r="21" /><circle className="cp-pulse p2" cx="859" cy="785" r="21" />
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} className="cp-eq" style={{ '--i': i }} x={1316 + i * 10.4} y="771" width="5" height="28" rx="2.5" />
        ))}
      </svg>
    )}
    {p.slug === 'clodio' && (
      <svg className="cl-fx" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true">
        {/* agent → studio + platforms: data flowing along the links */}
        {['M1030 470 C1110 470 1160 500 1240 520', 'M1240 520 C1330 470 1380 300 1470 250', 'M1240 520 C1320 500 1400 540 1500 540',
          'M1240 520 C1320 600 1400 650 1490 660', 'M1240 520 C1220 600 1100 560 1060 600'].map((d, i) => (
          <path key={i} className="cl-beam" style={{ '--i': i }} d={d} />
        ))}
        {/* the one agent: pulsing hexagon core */}
        <circle className="cl-ring" cx="1240" cy="520" r="50" /><circle className="cl-ring r2" cx="1240" cy="520" r="50" />
        <g className="cl-orb"><circle r="30" /><text y="6">AI</text></g>
        {/* agent works down the content queue, marking each post */}
        {[375, 438, 501, 564].map((y, i) => (
          <g key={y} style={{ '--i': i }}>
            <rect className="cl-row" x="580" y={y - 27} width="430" height="54" rx="11" />
            <g className="cl-tick" transform={`translate(893 ${y})`}><circle r="11" /><path d="M-5 0 L-1 4 L6 -4" /></g>
          </g>
        ))}
        {/* reply being typed, then sent */}
        <g className="cl-typing"><rect x="1124" y="800" width="272" height="40" rx="12" />
          {[0, 1, 2].map((n) => <circle key={n} style={{ '--n': n }} cx={1240 + n * 16} cy="820" r="4.5" />)}</g>
        {/* finished post flying out to Instagram */}
        <rect className="cl-send" x="-14" y="-10" width="28" height="20" rx="4" />
      </svg>
    )}
    {p.slug === 'haskh' && (
      <svg className="hk-fx" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true">
        {/* scanned page (rotated -4deg like the PNG): beam + detection boxes */}
        <g transform="rotate(-4 340 620)">
          <rect className="hk-beam" x="110" y="330" width="460" height="14" />
          <g className="hk-box" style={{ animationDelay: '0.55s' }}><rect x="140" y="364" width="400" height="62" rx="3" /><text x="144" y="359">heading</text></g>
          <g className="hk-box" style={{ animationDelay: '0.75s' }}><rect x="354" y="440" width="187" height="47" rx="3" /><text x="358" y="435">line</text></g>
          <g className="hk-box" style={{ animationDelay: '0.85s' }}><rect x="354" y="487" width="187" height="47" rx="3" /><text x="358" y="482">line</text></g>
          <g className="hk-box" style={{ animationDelay: '0.95s' }}><rect x="354" y="534" width="187" height="47" rx="3" /><text x="358" y="529">line</text></g>
          <g className="hk-box" style={{ animationDelay: '0.75s' }}><rect x="140" y="440" width="187" height="47" rx="3" /><text x="144" y="435">column</text></g>
          <g className="hk-box" style={{ animationDelay: '0.85s' }}><rect x="140" y="487" width="187" height="47" rx="3" /><text x="144" y="482">line</text></g>
          <g className="hk-box" style={{ animationDelay: '0.95s' }}><rect x="140" y="534" width="187" height="47" rx="3" /><text x="144" y="529">line</text></g>
        </g>
        {/* glyph particles page → engine → editor */}
        <path className="hk-path" d="M560 560 C620 540 660 600 690 610 L890 610 C930 560 960 480 1010 440" />
        <circle className="hk-glyph" r="4" style={{ animationDelay: '0.0s' }}><animateMotion dur="3s" begin="0.0s" repeatCount="indefinite" path="M560 560 C620 540 660 600 690 610 L890 610 C930 560 960 480 1010 440" /></circle>
        <circle className="hk-glyph" r="5" style={{ animationDelay: '0.5s' }}><animateMotion dur="3s" begin="0.5s" repeatCount="indefinite" path="M560 560 C620 540 660 600 690 610 L890 610 C930 560 960 480 1010 440" /></circle>
        <circle className="hk-glyph" r="4" style={{ animationDelay: '1.0s' }}><animateMotion dur="3s" begin="1.0s" repeatCount="indefinite" path="M560 560 C620 540 660 600 690 610 L890 610 C930 560 960 480 1010 440" /></circle>
        <circle className="hk-glyph" r="5" style={{ animationDelay: '1.5s' }}><animateMotion dur="3s" begin="1.5s" repeatCount="indefinite" path="M560 560 C620 540 660 600 690 610 L890 610 C930 560 960 480 1010 440" /></circle>
        <circle className="hk-glyph" r="4" style={{ animationDelay: '2.0s' }}><animateMotion dur="3s" begin="2.0s" repeatCount="indefinite" path="M560 560 C620 540 660 600 690 610 L890 610 C930 560 960 480 1010 440" /></circle>
        <circle className="hk-glyph" r="5" style={{ animationDelay: '2.5s' }}><animateMotion dur="3s" begin="2.5s" repeatCount="indefinite" path="M560 560 C620 540 660 600 690 610 L890 610 C930 560 960 480 1010 440" /></circle>
        <rect className="hk-ring" x="690" y="520" width="200" height="200" rx="40" />
        {/* editor lines revealing one by one */}
        <rect className="hk-rev" x="1040" y="286" width="460" height="56" style={{ animationDelay: '1.20s' }} />
        <rect className="hk-rev" x="1040" y="342" width="460" height="46" style={{ animationDelay: '1.55s' }} />
        <rect className="hk-rev" x="1040" y="388" width="460" height="46" style={{ animationDelay: '1.90s' }} />
        <rect className="hk-rev" x="1040" y="434" width="460" height="46" style={{ animationDelay: '2.25s' }} />
        <rect className="hk-rev" x="1040" y="480" width="460" height="46" style={{ animationDelay: '2.60s' }} />
        <rect className="hk-rev" x="1040" y="526" width="460" height="46" style={{ animationDelay: '2.95s' }} />
        <rect className="hk-rev" x="1040" y="572" width="460" height="46" style={{ animationDelay: '3.30s' }} />
        <rect className="hk-cursor" x="1342" y="584" width="2.5" height="26" />
        <rect className="hk-chip" x="1330" y="890" width="161" height="42" rx="21" />
      </svg>
    )}
    {p.slug === 'saino' && (
      <span className="talk-fx" aria-hidden="true">
        <span className="talk-rings"><i className="tr1" /><i className="tr2" /><i className="tr3" /></span>
        <span className="talk-orb" />
        <span className="talk-wave">{Array.from({ length: 13 }, (_, i) => <i key={i} style={{ '--i': i }} />)}</span>
      </span>
    )}
    </>
  )
}
