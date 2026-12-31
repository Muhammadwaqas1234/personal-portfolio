import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { resolve, extname } from 'node:path'

// In dev, generate the static SEO pages (project case studies, /about/, llms.txt)
// into dist/ and serve them, so /projects/<slug>/ works on localhost too.
function seoPagesInDev() {
  const types = { '.html': 'text/html; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.css': 'text/css' }
  return {
    name: 'seo-pages-dev',
    apply: 'serve',
    configureServer(server) {
      const gen = () => { try { execFileSync(process.execPath, ['scripts/seo-pages.mjs'], { stdio: 'ignore' }) } catch {} }
      gen()
      server.watcher.on('change', (f) => { if (/data[\\/](content|case-studies|articles)\.js$|seo-pages\.mjs$/.test(f)) gen() })
      server.middlewares.use((req, res, next) => {
        const m = req.url.split('?')[0].match(/^\/personal-portfolio\/((projects\/[\w-]+|blog(\/[\w-]+)?|about)\/?(index\.html)?|llms\.txt|sitemap\.xml|case-fx\.css)$/)
        if (!m) return next()
        let rel = m[1]
        if (!extname(rel)) rel = rel.replace(/\/?$/, '/index.html')
        const file = resolve('dist', rel)
        if (!existsSync(file)) return next()
        res.setHeader('Content-Type', types[extname(file)] || 'text/html')
        res.end(readFileSync(file))
      })
    },
  }
}

// GitHub Pages serves this repo at /personal-portfolio/.
// For a custom domain or Vercel/Netlify root deploy, change base to '/'.
export default defineConfig({
  plugins: [react(), seoPagesInDev()],
  base: '/personal-portfolio/',
})
