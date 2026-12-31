// Post-build: static, crawlable case-study pages for every project, plus
// about/, 404, llms.txt and sitemap. Runs after `vite build` and in dev via the
// plugin in vite.config.js. Reads the same data the app uses.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
mkdirSync(new URL('../dist/', import.meta.url), { recursive: true })
import { profile, projects } from '../src/data/content.js'
import { caseStudies, siteFaqs } from '../src/data/case-studies.js'
import { articles } from '../src/data/articles.js'
import { build as esbuild } from 'esbuild'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Render the same animated cover motion layers the homepage cards use.
const fxBundle = await esbuild({ entryPoints: [fileURLToPath(new URL('../src/components/CoverFx.jsx', import.meta.url))], bundle: true, write: false, format: 'esm', platform: 'node', jsx: 'automatic', external: ['react', 'react/jsx-runtime'] })
const fxCode = fxBundle.outputFiles[0].text.replace(/from "react\/jsx-runtime"/g, `from "${import.meta.resolve('react/jsx-runtime')}"`)
const CoverFx = (await import('data:text/javascript;base64,' + Buffer.from(fxCode).toString('base64'))).default
const coverFx = (slug) => renderToStaticMarkup(createElement(CoverFx, { slug }))

const SITE = 'https://muhammadwaqas1234.github.io/personal-portfolio/'
const BASE = '/personal-portfolio/' // root-relative links work in dev and production
const OUT = new URL('../dist/', import.meta.url)
const PUB = new URL('../public/', import.meta.url)
const today = new Date().toISOString().slice(0, 10)
const year = Math.max(new Date().getFullYear(), 2027)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const abs = (p) => SITE + p.replace(/^\/personal-portfolio\//, '')
const rel = (p) => BASE + p.replace(/^\/personal-portfolio\//, '')
const pad = (n) => String(n).padStart(2, '0')
// Optional in-page images: public/images/case/<slug>-ui.webp and <slug>-flow.webp
const caseImg = (slug, kind) => existsSync(new URL(`images/case/${slug}-${kind}.webp`, PUB)) ? `images/case/${slug}-${kind}.webp` : null
const figure = (src, alt, caption) => src ? `<figure class="shot"><img src="${BASE}${src}" alt="${esc(alt)}" width="1600" height="1000" loading="lazy" decoding="async" /><figcaption>${esc(caption)}</figcaption></figure>` : ''

const CSS = `
:root{color-scheme:dark;--bg:#0b0907;--line:#ffffff14;--gline:#f0c38433;--gold:#f0c384;--gold2:#d9a45f;--green:#4f9d70;--green-d:#133d28;--text:#f4efe8;--muted:#b9ad9f;--dim:#958a7d;--serif:'DM Serif Display',Georgia,serif;--mono:'JetBrains Mono',ui-monospace,Consolas,monospace}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:96px}
body{margin:0;background:var(--bg);color:var(--text);font:16.5px/1.75 Inter,system-ui,'Segoe UI',Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:-1;background:radial-gradient(900px 520px at 85% -10%,#f0c3841a,transparent 60%),radial-gradient(700px 500px at -10% 30%,#f0c3840d,transparent 60%)}
a{color:var(--gold);text-decoration:none}a:hover{color:#ffd9a3}
:focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:6px}
img{max-width:100%;height:auto;display:block}
.skip{position:absolute;left:-999px;top:8px;background:var(--gold);color:#1a1208;padding:8px 14px;border-radius:8px;z-index:100}.skip:focus{left:12px}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.container{max-width:1200px;margin:0 auto;padding:0 28px}
.hdr{position:sticky;top:0;z-index:50;background:#0b0907cc;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.hdr .container{display:flex;align-items:center;justify-content:space-between;gap:20px;height:74px}
.brand{display:flex;align-items:center;gap:14px;color:var(--text)}
.logo{display:block;width:76px;height:26px;background:var(--gold);-webkit-mask:url(${BASE}images/logo-vikii.png) left center/contain no-repeat;mask:url(${BASE}images/logo-vikii.png) left center/contain no-repeat}
.brand small{font:500 .68rem/1.3 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--muted);border-left:1px solid var(--gline);padding-left:14px}
.nav{display:flex;gap:26px;font-size:.9rem}.nav a{color:var(--muted)}.nav a:hover{color:var(--text)}
.btn{display:inline-flex;align-items:center;gap:10px;padding:11px 22px;border-radius:99px;background:linear-gradient(135deg,#f6d29f,var(--gold2));color:#1a1208;font-weight:600;font-size:.92rem;box-shadow:0 8px 28px -10px #f0c38499;transition:transform .2s}
.btn:hover{color:#1a1208;transform:translateY(-1px)}
.btn.ghost{background:transparent;color:var(--gold);border:1px solid var(--gline);box-shadow:none}
.hero{padding:56px 0 40px}
.crumb{font:500 .74rem/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--dim);display:flex;flex-wrap:wrap;gap:10px;margin:0 0 34px;padding:0;list-style:none}
.crumb li+li::before{content:"/";margin-right:10px;color:#ffffff30}.crumb a{color:var(--muted)}.crumb [aria-current]{color:var(--gold)}
.pill{display:inline-flex;align-items:center;gap:8px;font:500 .72rem/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--gold);border:1px solid var(--gline);background:#f0c3840d;padding:8px 14px;border-radius:99px}
.pill i{color:var(--green)}
h1{font:400 clamp(2.6rem,7vw,5.4rem)/1.02 var(--serif);letter-spacing:-.01em;margin:22px 0 18px}
h1 em{font-style:normal;color:var(--gold)}
.lede{font-size:clamp(1.1rem,2vw,1.35rem);line-height:1.55;color:var(--muted);max-width:720px;margin:0}
.facts{display:grid;grid-template-columns:repeat(4,1fr);margin:44px 0 40px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.facts div{padding:20px 22px 20px 0}.facts div+div{padding-left:22px;border-left:1px solid var(--line)}
.facts dt{font:500 .68rem/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--dim);margin-bottom:10px}
.facts dd{margin:0;font-size:.98rem}
.facts.two{grid-template-columns:1fr 1fr}.facts.two div:nth-child(odd){padding-left:0;border-left:0}.facts.two div:nth-child(n+3){border-top:1px solid var(--line)}
.cover,.shot{position:relative;margin:0;border-radius:22px;padding:1px;background:linear-gradient(140deg,#f0c38466,#ffffff10 40%,#f0c38430);box-shadow:0 40px 120px -40px #f0c38440,0 30px 60px -30px #000}
.cover img,.shot img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:21px}
.shot{margin:36px 0 0;box-shadow:0 30px 80px -40px #f0c38433}
.shot figcaption{font:500 .7rem/1.5 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--dim);padding:14px 6px 6px}
.layout{display:grid;grid-template-columns:220px minmax(0,1fr);gap:72px;padding:72px 0 40px}
.toc{position:sticky;top:110px;align-self:start}
.toc p{font:500 .68rem/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--dim);margin:0 0 16px}
.toc ol{list-style:none;margin:0;padding:0;border-left:1px solid var(--line)}
.toc a{display:flex;gap:12px;padding:7px 0 7px 16px;margin-left:-1px;border-left:1px solid transparent;color:var(--muted);font-size:.9rem}
.toc a span{font:.72rem/1.9 var(--mono);color:var(--dim)}
.toc a:hover,.toc a.on{color:var(--gold);border-left-color:var(--gold)}
section{padding:0 0 88px}
.eyebrow{display:flex;align-items:center;gap:12px;font:500 .72rem/1 var(--mono);letter-spacing:.16em;text-transform:uppercase;color:var(--gold);margin:0 0 18px}
.eyebrow::after{content:"";height:1px;width:48px;background:var(--gline)}
h2{font:400 clamp(1.9rem,3.6vw,2.8rem)/1.12 var(--serif);margin:0 0 26px;max-width:760px}
h3{font:600 1.05rem/1.35 Inter,system-ui,sans-serif;margin:0 0 8px}
.prose p{color:#d9cfc3;max-width:720px;margin:0 0 18px}
.answer{border-left:2px solid var(--gold);padding:4px 0 4px 22px;margin:0 0 30px;font-size:1.15rem;max-width:720px}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.card{background:linear-gradient(180deg,#1a150f,#120f0b);border:1px solid var(--line);border-radius:18px;padding:26px;transition:border-color .25s,transform .25s}
.card:hover{border-color:var(--gline);transform:translateY(-2px)}
.ic{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:var(--green-d);color:#8fd3a8;border:1px solid #4f9d7040;margin-bottom:18px;font-size:1.05rem}
.card p{margin:0;color:var(--muted);font-size:.95rem;line-height:1.65}
.flow{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--n),1fr)}
.flow li{position:relative;padding:0 14px 0 0}
.flow li::before{content:"";position:absolute;top:27px;left:56px;right:0;height:1px;background:linear-gradient(90deg,var(--gold),#f0c38420)}
.flow li:last-child::before{display:none}
.node{position:relative;z-index:1;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;font:500 .9rem var(--mono);color:var(--gold);background:var(--bg);border:1px solid var(--gold);box-shadow:0 0 0 6px var(--bg),0 0 30px -6px #f0c38466;margin-bottom:20px}
.flow h3{font-size:.98rem}.flow p{margin:0;font-size:.9rem;color:var(--muted);line-height:1.6}
.notes{margin-top:44px;border-top:1px solid var(--line)}
.note{display:grid;grid-template-columns:260px 1fr;gap:28px;padding:22px 0;border-bottom:1px solid var(--line)}
.note h3{display:flex;gap:10px;align-items:baseline;margin:0}.note h3 i{color:var(--green);font-size:.85rem}
.note p{margin:0;color:var(--muted)}
.chips{display:flex;flex-wrap:wrap;gap:10px;list-style:none;margin:0;padding:0}
.chips li{display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border:1px solid var(--line);border-radius:12px;background:#15110d;font-size:.92rem}
.chips i{color:var(--gold);width:16px;text-align:center}
.role{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:start}
.ticks{list-style:none;margin:0;padding:0}
.ticks li{display:flex;gap:14px;padding:14px 0;border-bottom:1px solid var(--line);color:#d9cfc3}
.ticks i{color:var(--green);margin-top:6px;font-size:.85rem}
.who{background:#15110d;border:1px solid var(--line);border-radius:18px;padding:26px;margin:0}
.who dt{font:500 .68rem/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--dim);margin-top:16px}.who dt:first-child{margin-top:0}
.who dd{margin:6px 0 0}
.faq details{border-bottom:1px solid var(--line)}.faq details:first-of-type{border-top:1px solid var(--line)}
.faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:20px;padding:22px 0;font-weight:600;font-size:1.05rem}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font:300 1.6rem/1 Inter,sans-serif;color:var(--gold);transition:transform .2s}
.faq details[open] summary::after{transform:rotate(45deg)}
.faq details p{margin:0 0 22px;color:var(--muted);max-width:720px}
.pn{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:0 0 80px}
.pc{display:grid;grid-template-columns:150px 1fr;gap:20px;align-items:center;padding:14px;border:1px solid var(--line);border-radius:18px;background:#120f0b;color:var(--text);transition:border-color .25s}
.pc:hover{border-color:var(--gline);color:var(--text)}
.pc img{border-radius:12px;aspect-ratio:16/10;object-fit:cover;width:150px}
.pc small{font:500 .68rem/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--dim)}
.pc strong{display:block;font:400 1.35rem/1.2 var(--serif);margin:8px 0 4px}.pc span{color:var(--muted);font-size:.88rem}
.pc.next{text-align:right;grid-template-columns:1fr 150px}.pc.next img{order:2}
.cta{position:relative;overflow:hidden;border-radius:28px;border:1px solid var(--gline);padding:72px 56px;margin:0 0 80px;background:radial-gradient(600px 300px at 90% 0%,#f0c38426,transparent 70%),linear-gradient(160deg,#1b150e,#0f0c09)}
.cta h2{font-size:clamp(2rem,4.5vw,3.4rem);max-width:820px}
.cta p{color:var(--muted);max-width:560px;margin:0 0 30px}
.acts{display:flex;flex-wrap:wrap;gap:12px}
.ftr{border-top:1px solid var(--line);padding:40px 0;color:var(--dim);font-size:.88rem}
.ftr .container{display:flex;flex-wrap:wrap;justify-content:space-between;gap:18px;align-items:center}
.soc{display:flex;gap:10px}.soc a{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line);color:var(--muted)}.soc a:hover{color:var(--gold);border-color:var(--gline)}
.plist{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;list-style:none;margin:0;padding:0}
.plist a{display:block;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:#120f0b;color:var(--text);transition:border-color .25s;height:100%}
.plist a:hover{border-color:var(--gline);color:var(--text)}
.plist img{aspect-ratio:16/10;object-fit:cover;width:100%}
.plist div{padding:16px 18px 20px}.plist small{font:500 .66rem/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}
.plist strong{display:block;font:400 1.3rem/1.25 var(--serif);margin-top:8px}
.portrait{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:56px;align-items:center}
.portrait .cover img{aspect-ratio:1200/630}
.prose ul,.prose ol{color:#d9cfc3;max-width:720px;margin:0 0 18px;padding-left:22px}.prose li{margin:0 0 10px}.prose li::marker{color:var(--gold)}
.meta{display:flex;flex-wrap:wrap;gap:8px 18px;font:500 .74rem/1.4 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--dim);margin:24px 0 0}.meta i{color:var(--gold);margin-right:6px}
.alist{list-style:none;margin:0;padding:0;display:grid;gap:16px}
.alist a{display:grid;grid-template-columns:260px 1fr;gap:28px;align-items:center;padding:16px;border:1px solid var(--line);border-radius:18px;background:#120f0b;color:var(--text);transition:border-color .25s}
.alist a:hover{border-color:var(--gline);color:var(--text)}.alist img{border-radius:12px;aspect-ratio:16/10;object-fit:cover;width:100%}
.alist strong{display:block;font:400 clamp(1.3rem,2.4vw,1.75rem)/1.2 var(--serif);margin:10px 0 8px}.alist p{margin:0;color:var(--muted);font-size:.95rem}
.alist small{font:500 .66rem/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}
h1.art{font-size:clamp(2.1rem,5vw,3.9rem);line-height:1.08;max-width:980px}
@media (max-width:1020px){.layout{grid-template-columns:1fr;gap:0;padding-top:56px}.toc,.nav{display:none}.flow{grid-template-columns:1fr;gap:26px}.flow li{display:grid;grid-template-columns:56px 1fr;gap:18px;padding:0}.flow li::before{top:56px;bottom:-26px;left:27px;right:auto;width:1px;height:auto;background:linear-gradient(var(--gold),#f0c38420)}.node{margin:0}.plist{grid-template-columns:1fr 1fr}.portrait{grid-template-columns:1fr;gap:36px}}
@media (max-width:700px){body{font-size:16px}.container{padding:0 20px}.hdr .container{height:64px}.brand small{display:none}.btn{padding:10px 18px}.hero{padding:34px 0 24px}.crumb{margin-bottom:24px}
.facts{grid-template-columns:1fr 1fr!important}.facts div,.facts div+div{padding:16px 14px 16px 0;border-left:0}.facts div:nth-child(even){padding-left:14px;border-left:1px solid var(--line)}.facts div:nth-child(n+3){border-top:1px solid var(--line)}
.cover,.shot{border-radius:16px}.cover img,.shot img{border-radius:15px}.grid,.role,.pn,.plist{grid-template-columns:1fr}.note{grid-template-columns:1fr;gap:6px}section{padding-bottom:64px}
.alist a{grid-template-columns:1fr;gap:14px}.pc,.pc.next{grid-template-columns:110px 1fr;text-align:left}.pc img{width:110px}.pc.next img{order:0}.cta{padding:44px 24px;border-radius:20px}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
`

const TOC_JS = `<script>(()=>{const l=[...document.querySelectorAll('.toc a')];if(!l.length||!('IntersectionObserver'in window))return;const o=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting)l.forEach(a=>a.classList.toggle('on',a.hash==='#'+x.target.id))})},{rootMargin:'-30% 0px -60% 0px'});l.forEach(a=>{const s=document.querySelector(a.hash);s&&o.observe(s)})})()</script>`

const header = `<a class="skip" href="#main">Skip to content</a>
<header class="hdr"><div class="container">
<a class="brand" href="${BASE}" aria-label="Muhammad Waqas, home"><span class="logo" aria-hidden="true"></span><small>Applied AI Engineer</small></a>
<nav class="nav" aria-label="Main"><a href="${BASE}#about">About</a><a href="${BASE}#services">Services</a><a href="${BASE}#experience">Experience</a><a href="${BASE}#projects">Projects</a><a href="${BASE}about/">FAQ</a><a href="${BASE}blog/">Blog</a></nav>
<a class="btn" href="${BASE}#contact">Hire me <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
</div></header>`

const footer = `<footer class="ftr"><div class="container">
<span>© ${year} ${esc(profile.name)} · ${esc(profile.role)} · ${esc(profile.location)}</span>
<div class="soc"><a href="${profile.github}" aria-label="GitHub"><i class="fa-brands fa-github"></i></a><a href="${profile.linkedin}" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a><a href="${profile.instagram}" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a><a href="mailto:${profile.email}" aria-label="Email"><i class="fa-solid fa-envelope"></i></a></div>
</div></footer>`

const ctaBand = (heading, text) => `<aside class="cta" aria-labelledby="cta-h">
<p class="eyebrow">Work with me</p>
<h2 id="cta-h">${heading}</h2>
<p>${text}</p>
<div class="acts"><a class="btn" href="${BASE}#contact">Start a conversation <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a><a class="btn ghost" href="mailto:${profile.email}"><i class="fa-solid fa-envelope" aria-hidden="true"></i> ${esc(profile.email)}</a></div>
</aside>`

const shell = ({ title, desc, url, image, jsonld, body, ogType = 'article', robots = 'index, follow, max-image-preview:large', preload }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}" />
<meta name="author" content="${esc(profile.name)}" />
<meta name="robots" content="${robots}" />
<link rel="canonical" href="${url}" />
<meta property="og:type" content="${ogType}" />
<meta property="og:site_name" content="Muhammad Waqas, Applied AI Engineer" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(desc)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${image}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(desc)}" />
<meta name="twitter:image" content="${image}" />
<meta name="theme-color" content="#0b0907" />
<link rel="icon" href="${SITE}favicon.ico" sizes="48x48" />
<link rel="icon" type="image/png" sizes="48x48" href="${SITE}images/icon-48.png" />
<link rel="icon" type="image/png" sizes="96x96" href="${SITE}images/icon-96.png" />
<link rel="icon" type="image/png" sizes="144x144" href="${SITE}images/icon-144.png" />
<link rel="icon" type="image/png" sizes="192x192" href="${SITE}images/icon-192.png" />
<link rel="apple-touch-icon" sizes="180x180" href="${SITE}images/icon-180.png" />
<link rel="manifest" href="${SITE}site.webmanifest" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin />
${preload ? `<link rel="preload" as="image" href="${preload}" fetchpriority="high" />\n` : ''}<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap" />
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer" />
<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>
<style>${CSS}</style>
<link rel="stylesheet" href="${BASE}case-fx.css" />
<style>:root{--gold:#f0c384;--green:#3e7f59;--icon-green:#4f9d70}</style>
</head>
<body>
${header}
${body}
${footer}
</body></html>
`

const person = { '@type': 'Person', '@id': SITE + '#person', name: profile.name, url: SITE, jobTitle: profile.role }
const eyebrow = (n, label) => `<p class="eyebrow">${pad(n)} · ${label}</p>`
const plist = () => `<ul class="plist">${projects.map((o) => `<li><a href="${BASE}projects/${o.slug}/"><img src="${rel(o.image)}" alt="" width="400" height="250" loading="lazy" decoding="async" /><div><small>${esc(o.badge)}</small><strong>${esc(o.title)}</strong></div></a></li>`).join('')}</ul>`

const artUrl = (a) => `${SITE}blog/${a.slug}/`
const artImg = (a) => caseImg(a.related[0], 'flow') || caseImg(a.related[0], 'ui') || 'images/og-image.jpg'
const fmtDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const alist = (list) => `<ul class="alist">${list.map((a) => `<li><a href="${BASE}blog/${a.slug}/"><img src="${BASE}${artImg(a)}" alt="" width="400" height="250" loading="lazy" decoding="async" /><div><small>${esc(a.tags[0])} · ${esc(a.readingTime)}</small><strong>${esc(a.title)}</strong><p>${esc(a.description)}</p></div></a></li>`).join('')}</ul>`
const paras = (l = []) => l.map((x) => `<p>${esc(x)}</p>`).join('')
const ul = (l) => l ? `<ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''
const publisher = { '@type': 'Person', '@id': SITE + '#person', name: profile.name, url: SITE }

projects.forEach((p, i) => {
  const url = `${SITE}projects/${p.slug}/`
  const image = abs(p.image)
  const [name, tagline = ''] = p.title.split(' — ')
  const title = `${p.title} | ${profile.name}, Applied AI Engineer`
  const desc = p.desc.length > 158 ? p.desc.slice(0, 155).replace(/\s+\S*$/, '') + '…' : p.desc
  const cs = caseStudies[p.slug] || {}
  const ui = caseImg(p.slug, 'ui'), flowImg = caseImg(p.slug, 'flow')
  const images = [image, ...[ui, flowImg].filter(Boolean).map((x) => SITE + x)]
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CreativeWork', '@id': url + '#project', name: p.title, headline: p.title, description: cs.answer || p.desc, abstract: p.desc, url, image: images.length > 1 ? images : image, dateModified: today,
      keywords: p.tags.join(', '), genre: p.badge, author: person, creator: person, inLanguage: 'en',
      publisher: { '@type': 'Organization', name: 'Techclomate', url: 'https://www.techclomate.com/' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: SITE + '#projects' },
      { '@type': 'ListItem', position: 3, name, item: url } ] },
    ...((cs.faqs || []).length ? [{ '@type': 'FAQPage', mainEntity: cs.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : []) ] }

  const secs = [['overview', 'Overview'], cs.challenge && ['challenge', 'The challenge'], cs.features && ['built', 'What I built'], cs.flow && ['how', 'How it works'],
    ['stack', 'Tech stack'], ['role', 'My role'], (cs.faqs || []).length && ['faq', 'FAQ']].filter(Boolean)
  const notes = articles.filter((a) => a.related.includes(p.slug))
  if (notes.length) secs.push(['notes', 'Build notes'])
  const n = Object.fromEntries(secs.map(([id], k) => [id, k + 1]))
  const stack = cs.stack || p.tags.map((t) => [t, 'fa-solid fa-microchip'])
  const pcard = (o, dir) => `<a class="pc ${dir}" href="${BASE}projects/${o.slug}/"><img src="${rel(o.image)}" alt="" width="150" height="94" loading="lazy" decoding="async" /><div><small>${dir === 'prev' ? '← Previous' : 'Next →'}</small><strong>${esc(o.title.split(' — ')[0])}</strong><span>${esc(o.title.split(' — ')[1] || o.badge)}</span></div></a>`

  const body = `<main id="main">
<div class="container">
<header class="hero">
<ol class="crumb" aria-label="Breadcrumb"><li><a href="${BASE}">Home</a></li><li><a href="${BASE}#projects">Projects</a></li><li aria-current="page">${esc(name)}</li></ol>
<span class="pill"><i class="fa-solid ${p.icon || 'fa-diagram-project'}" aria-hidden="true"></i>${esc(p.badge)}</span>
<h1>${esc(name)}<em>.</em><span class="vh"> ${esc(tagline)}</span></h1>
<p class="lede">${esc(cs.positioning || tagline)}</p>
<dl class="facts">
<div><dt>Role</dt><dd>${esc(profile.role)}</dd></div>
<div><dt>Company</dt><dd>${esc(profile.company)}</dd></div>
<div><dt>Type</dt><dd>${esc(cs.type || p.badge)}</dd></div>
<div><dt>Stack</dt><dd>${esc(stack.slice(0, 3).map((s) => s[0]).join(', '))}</dd></div>
</dl>
<figure class="cover"><div class="pp-cover"><img src="${rel(p.image)}" alt="${esc(p.title)} case study cover" width="1600" height="1000" fetchpriority="high" decoding="async" />${coverFx(p.slug)}</div></figure>
</header>
<div class="layout">
<nav class="toc" aria-label="On this page"><p>On this page</p><ol>${secs.map(([id, label], k) => `<li><a href="#${id}"><span>${pad(k + 1)}</span>${label}</a></li>`).join('')}</ol></nav>
<article>
<section id="overview" aria-labelledby="h-overview">${eyebrow(n.overview, 'Overview')}
<h2 id="h-overview">What is ${esc(name)}?</h2>
<p class="answer">${esc(cs.answer || p.desc)}</p>
<div class="prose">${(cs.overview || [p.desc]).map((x) => `<p>${esc(x)}</p>`).join('')}</div></section>
${cs.challenge ? `<section id="challenge" aria-labelledby="h-challenge">${eyebrow(n.challenge, 'The challenge')}
<h2 id="h-challenge">What made it hard</h2>
<div class="prose">${cs.challenge.map((x) => `<p>${esc(x)}</p>`).join('')}</div></section>` : ''}
${cs.features ? `<section id="built" aria-labelledby="h-built">${eyebrow(n.built, 'What I built')}
<h2 id="h-built">What the system does</h2>
<div class="grid">${cs.features.map(([ic, t, d]) => `<div class="card"><div class="ic"><i class="fa-solid ${ic}" aria-hidden="true"></i></div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
${figure(ui, `${name} product interface`, `${name} · product interface`)}</section>` : ''}
${cs.flow ? `<section id="how" aria-labelledby="h-how">${eyebrow(n.how, 'How it works')}
<h2 id="h-how">From request to result</h2>
<ol class="flow" style="--n:${cs.flow.length}">${cs.flow.map(([t, d], k) => `<li><div class="node" aria-hidden="true">${pad(k + 1)}</div><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol>
${figure(flowImg, `${name} workflow and architecture diagram`, `${name} · workflow and architecture`)}
${cs.decisions ? `<div class="notes">${cs.decisions.map(([t, d]) => `<div class="note"><h3><i class="fa-solid fa-code-branch" aria-hidden="true"></i>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>` : ''}</section>` : ''}
<section id="stack" aria-labelledby="h-stack">${eyebrow(n.stack, 'Tech stack')}
<h2 id="h-stack">What it runs on</h2>
<ul class="chips">${stack.map(([t, ic]) => `<li><i class="${ic}" aria-hidden="true"></i>${esc(t)}</li>`).join('')}</ul></section>
<section id="role" aria-labelledby="h-role">${eyebrow(n.role, 'My role')}
<h2 id="h-role">What I was responsible for</h2>
<div class="role"><ul class="ticks">${(cs.role || []).map((x) => `<li><i class="fa-solid fa-check" aria-hidden="true"></i>${esc(x)}</li>`).join('')}</ul>
<dl class="who"><dt>Engineer</dt><dd>${esc(profile.name)}</dd><dt>Position</dt><dd>${esc(profile.role)}, ${esc(profile.company)} (since ${esc(profile.joined)})</dd><dt>Focus</dt><dd>Production multi-agent AI automation</dd></dl></div></section>
${(cs.faqs || []).length ? `<section id="faq" class="faq" aria-labelledby="h-faq">${eyebrow(n.faq, 'FAQ')}
<h2 id="h-faq">Common questions</h2>
${cs.faqs.map(([q, a], k) => `<details${k === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>` : ''}
${notes.length ? `<section id="notes" aria-labelledby="h-notes">${eyebrow(n.notes, 'Build notes')}
<h2 id="h-notes">Read the build notes</h2>${alist(notes)}</section>` : ''}
</article>
</div>
<nav class="pn" aria-label="More projects">${pcard(prev, 'prev')}${pcard(next, 'next')}</nav>
${ctaBand('Need a system like this for your business?', 'I build production multi-agent automation, voice agents and RAG. Tell me what you want to automate and I will tell you how I would build it.')}
</div>
</main>
${TOC_JS}`
  const dir = new URL(`projects/${p.slug}/`, OUT)
  mkdirSync(dir, { recursive: true })
  writeFileSync(new URL('index.html', dir), shell({ title, desc, url, image, jsonld, body, preload: rel(p.image) }))
})

// 404 page (GitHub Pages serves dist/404.html for unknown paths)
writeFileSync(new URL('404.html', OUT), shell({
  title: `Page not found | ${profile.name}`, desc: 'This page does not exist.', url: SITE, image: SITE + 'images/og-image.jpg', robots: 'noindex', ogType: 'website',
  jsonld: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Not found' },
  body: `<main id="main"><div class="container">
<header class="hero" style="padding:90px 0 70px"><span class="pill"><i class="fa-solid fa-compass" aria-hidden="true"></i>Error 404</span>
<h1>This page doesn’t exist<em>.</em></h1>
<p class="lede">The link may be old, or the address has a typo. Here are good places to go next.</p>
<div class="acts" style="margin-top:34px"><a class="btn" href="${BASE}">Back to the portfolio <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a><a class="btn ghost" href="${BASE}about/">About me</a></div></header>
<section aria-labelledby="h-p"><p class="eyebrow">Projects</p><h2 id="h-p">Case studies</h2>${plist()}</section>
</div></main>`,
}))

// Motion CSS for the covers (shared with the homepage cards)
writeFileSync(new URL('case-fx.css', OUT), readFileSync(new URL('../src/styles/panels/projects.css', import.meta.url), 'utf8') + '\n.cover .pp-cover{aspect-ratio:16/10;border:0;border-radius:21px;overflow:hidden;background:#0d0a07}.cover .pp-cover img{border-radius:0}\n')

// About / FAQ entity page (answer-first content for AEO & GEO)
{
  const url = `${SITE}about/`
  const faqLd = { '@type': 'FAQPage', mainEntity: siteFaqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ProfilePage', url, name: `About ${profile.name}`, dateModified: today, mainEntity: { '@id': SITE + '#person' } },
    { ...person, alternateName: 'Rai Vikii', worksFor: { '@type': 'Organization', name: 'Techclomate', url: 'https://www.techclomate.com/' },
      address: { '@type': 'PostalAddress', addressLocality: 'Islamabad', addressCountry: 'PK' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Air University, Islamabad' },
      sameAs: [profile.github, profile.linkedin, profile.instagram] },
    faqLd ] }
  const skills = [['fa-diagram-project', 'Multi-agent systems'], ['fa-plug', 'MCP integrations'], ['fa-book-open', 'RAG and agentic RAG'], ['fa-headset', 'Voice agents'], ['fa-microchip', 'Fine-tuning on CUDA'], ['fa-coins', 'AI cost optimisation'], ['fa-cloud', 'GCP deployment'], ['fa-bolt', 'FastAPI'], ['fa-link', 'LangChain and LangGraph']]
  const body = `<main id="main"><div class="container">
<header class="hero">
<ol class="crumb" aria-label="Breadcrumb"><li><a href="${BASE}">Home</a></li><li aria-current="page">About</li></ol>
<div class="portrait"><div>
<span class="pill"><i class="fa-solid fa-user" aria-hidden="true"></i>About</span>
<h1>Muhammad Waqas<em>.</em></h1>
<p class="lede">Applied AI Engineer at Techclomate in Islamabad. Since March 2025, every system I have shipped has been a production multi-agent AI automation system.</p>
<dl class="facts two"><div><dt>Role</dt><dd>${esc(profile.role)}</dd></div><div><dt>Company</dt><dd>Techclomate, since ${esc(profile.joined)}</dd></div><div><dt>Based in</dt><dd>${esc(profile.location)}</dd></div><div><dt>Education</dt><dd>MS Artificial Intelligence, Air University</dd></div></dl>
</div><figure class="cover"><img src="${BASE}images/og-image.jpg" alt="Muhammad Waqas, Applied AI Engineer" width="1200" height="630" fetchpriority="high" /></figure></div>
</header>
<section aria-labelledby="h-skills"><p class="eyebrow">01 · What I work with</p><h2 id="h-skills">Skills I use every week</h2>
<ul class="chips">${skills.map(([ic, t]) => `<li><i class="fa-solid ${ic}" aria-hidden="true"></i>${t}</li>`).join('')}</ul></section>
<section class="faq" aria-labelledby="h-faq"><p class="eyebrow">02 · FAQ</p><h2 id="h-faq">Quick answers</h2>
${siteFaqs.map(([q, a], k) => `<details${k < 2 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>
<section aria-labelledby="h-proj"><p class="eyebrow">03 · Case studies</p><h2 id="h-proj">Systems I have built</h2>${plist()}</section>
<section aria-labelledby="h-blog"><p class="eyebrow">04 · Writing</p><h2 id="h-blog">Build notes from the blog</h2>${alist(articles)}</section>
${ctaBand('Have a workflow you want to automate?', 'I take on AI automation, AI agent, voice agent and RAG projects, working remotely with clients.')}
</div></main>`
  mkdirSync(new URL('about/', OUT), { recursive: true })
  writeFileSync(new URL('about/index.html', OUT), shell({ title: `About Muhammad Waqas, Applied AI Engineer (Rai Vikii)`, desc: 'Muhammad Waqas is an Applied AI Engineer in Islamabad building multi-agent AI automation, AI agents, voice agents and agentic RAG. FAQ, skills and projects.', url, image: SITE + 'images/og-image.jpg', jsonld, body, ogType: 'profile' }))
}

// Blog: index + one page per article
{
  const url = `${SITE}blog/`
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Blog', '@id': url + '#blog', name: `${profile.name} · Build notes`, description: 'Articles on how I build voice agents, agentic RAG and MCP automation.', url, author: person, publisher,
      blogPost: articles.map((a) => ({ '@type': 'BlogPosting', headline: a.title, url: artUrl(a), datePublished: a.date, image: SITE + artImg(a) })) },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: url } ] } ] }
  const body = `<main id="main"><div class="container">
<header class="hero">
<ol class="crumb" aria-label="Breadcrumb"><li><a href="${BASE}">Home</a></li><li aria-current="page">Blog</li></ol>
<span class="pill"><i class="fa-solid fa-pen-nib" aria-hidden="true"></i>Build notes</span>
<h1>The blog<em>.</em></h1>
<p class="lede">How I build production AI systems: voice agents, agentic RAG and MCP automation. Written from the systems I have shipped at Techclomate.</p>
</header>
<section aria-labelledby="h-list"><h2 id="h-list" class="vh">Articles</h2>${alist(articles)}</section>
${ctaBand('Want a system like these built for you?', 'I build production multi-agent automation, voice agents and RAG. Tell me what you want to automate.')}
</div></main>`
  mkdirSync(new URL('blog/', OUT), { recursive: true })
  writeFileSync(new URL('blog/index.html', OUT), shell({ title: `Blog: AI agents, RAG and MCP build notes | ${profile.name}`, desc: 'Build notes by Muhammad Waqas, Applied AI Engineer: how to build AI receptionists, agentic RAG with citations and MCP automation.', url, image: SITE + artImg(articles[0]), jsonld, body, ogType: 'website' }))

  articles.forEach((a, i) => {
    const url = artUrl(a)
    const imgs = [...new Set(a.related.flatMap((s) => ['flow', 'ui'].map((k) => caseImg(s, k))).filter(Boolean))]
    const image = SITE + artImg(a)
    const ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'BlogPosting', '@id': url + '#article', headline: a.title, description: a.description, datePublished: a.date, dateModified: a.date,
        author: person, publisher, image: imgs.length ? imgs.map((x) => SITE + x) : image, mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        keywords: a.tags.join(', '), inLanguage: 'en', isPartOf: { '@id': SITE + 'blog/#blog' },
        about: a.related.map((s) => ({ '@type': 'CreativeWork', '@id': `${SITE}projects/${s}/#project` })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + 'blog/' },
        { '@type': 'ListItem', position: 3, name: a.title, item: url } ] },
      { '@type': 'FAQPage', mainEntity: a.faqs.map(([q, x]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: x } })) } ] }
    const secs = [...a.sections.map((s) => [s.id, s.h]), ['related', 'Related case studies'], ['faq', 'FAQ']]
    const relProjects = a.related.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)
    const others = articles.filter((x) => x !== a)
    const body = `<main id="main"><div class="container">
<header class="hero">
<ol class="crumb" aria-label="Breadcrumb"><li><a href="${BASE}">Home</a></li><li><a href="${BASE}blog/">Blog</a></li><li aria-current="page">${esc(a.tags[0])}</li></ol>
<span class="pill"><i class="fa-solid fa-pen-nib" aria-hidden="true"></i>${esc(a.tags[0])}</span>
<h1 class="art">${esc(a.title)}</h1>
<p class="lede">${esc(a.description)}</p>
<p class="meta"><span><i class="fa-solid fa-user" aria-hidden="true"></i><a href="${BASE}about/">${esc(profile.name)}</a></span><span><i class="fa-regular fa-calendar" aria-hidden="true"></i><time datetime="${a.date}">${fmtDate(a.date)}</time></span><span><i class="fa-regular fa-clock" aria-hidden="true"></i>${esc(a.readingTime)}</span></p>
</header>
<div class="layout" style="padding-top:40px">
<nav class="toc" aria-label="On this page"><p>On this page</p><ol>${secs.map(([id, label], k) => `<li><a href="#${id}"><span>${pad(k + 1)}</span>${esc(label.replace(/\?$/, ''))}</a></li>`).join('')}</ol></nav>
<article>
<p class="answer">${esc(a.answer)}</p>
${a.sections.map((s, k) => `<section id="${s.id}" aria-labelledby="h-${s.id}">${eyebrow(k + 1, esc(a.tags[0]))}
<h2 id="h-${s.id}">${esc(s.h)}</h2>
<div class="prose">${(s.listFirst ? [ul(s.list), paras(s.p)] : [paras(s.p), ul(s.list)]).join('')}</div>
${s.img ? figure(caseImg(s.img[0], s.img[1]), s.img[2], s.img[2]) : ''}</section>`).join('\n')}
<section id="related" aria-labelledby="h-related">${eyebrow(a.sections.length + 1, 'Case studies')}
<h2 id="h-related">See the system this is based on</h2>
<ul class="plist">${relProjects.map((o) => `<li><a href="${BASE}projects/${o.slug}/"><img src="${rel(o.image)}" alt="" width="400" height="250" loading="lazy" decoding="async" /><div><small>${esc(o.badge)}</small><strong>${esc(o.title)}</strong></div></a></li>`).join('')}</ul></section>
<section id="faq" class="faq" aria-labelledby="h-faq">${eyebrow(a.sections.length + 2, 'FAQ')}
<h2 id="h-faq">Common questions</h2>
${a.faqs.map(([q, x], k) => `<details${k === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(x)}</p></details>`).join('')}</section>
<section aria-labelledby="h-more"><p class="eyebrow">Keep reading</p><h2 id="h-more">More build notes</h2>${alist(others)}</section>
</article>
</div>
${ctaBand('Need a system like this for your business?', 'I build production multi-agent automation, voice agents and RAG. Tell me what you want to automate and I will tell you how I would build it.')}
</div></main>
${TOC_JS}`
    mkdirSync(new URL(`blog/${a.slug}/`, OUT), { recursive: true })
    writeFileSync(new URL(`blog/${a.slug}/index.html`, OUT), shell({ title: `${a.title} | ${profile.name}`, desc: a.description, url, image, jsonld: ld, body }))
  })
}

// llms.txt — curated plain-text summary for AI assistants (GEO)
writeFileSync(new URL('llms.txt', OUT), `# ${profile.name} — ${profile.role}

> ${siteFaqs[0][1]}

## Key facts
${siteFaqs.map(([q, a]) => `- ${q} ${a}`).join('\n')}

## Pages
- [Portfolio home](${SITE})
- [About & FAQ](${SITE}about/)
${projects.map((p) => `- [${p.title}](${SITE}projects/${p.slug}/): ${(caseStudies[p.slug] || {}).answer || p.desc}`).join('\n')}

## Blog
- [Blog index](${SITE}blog/)
${articles.map((a) => `- [${a.title}](${artUrl(a)}): ${a.answer}`).join('\n')}

## Contact
- Email: ${profile.email}
- GitHub: ${profile.github}
- LinkedIn: ${profile.linkedin}
`)

// Sitemap
const urls = [{ loc: SITE, pri: '1.0' }, { loc: SITE + 'about/', pri: '0.9' }, ...projects.map((p) => ({ loc: `${SITE}projects/${p.slug}/`, pri: '0.8',
  imgs: [abs(p.image), ...['ui', 'flow'].map((k) => caseImg(p.slug, k)).filter(Boolean).map((x) => SITE + x)] })),
  { loc: SITE + 'blog/', pri: '0.8' },
  ...articles.map((a) => ({ loc: artUrl(a), pri: '0.7', imgs: [...new Set(a.sections.filter((s) => s.img).map((s) => caseImg(s.img[0], s.img[1])).filter(Boolean))].map((x) => SITE + x) }))]
writeFileSync(new URL('sitemap.xml', OUT), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u.pri}</priority>${(u.imgs || []).map((im) => `
    <image:image><image:loc>${im}</image:loc></image:image>`).join('')}
  </url>`).join('\n')}
</urlset>
`)
console.log(`SEO: ${projects.length} project pages, ${articles.length} articles + blog/, about/, llms.txt, 404.html, sitemap.xml (${urls.length} URLs)`)
