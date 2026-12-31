import { useEffect } from 'react'

// Pause CSS animations in sections that are off-screen or when the tab is hidden.
// Keeps all motion where the visitor is looking, cuts CPU/GPU work elsewhere.
export default function usePauseOffscreen(selector = '#home, .panel, .side-backdrop') {
  useEffect(() => {
    const els = [...document.querySelectorAll(selector)]
    if (!('IntersectionObserver' in window) || !els.length) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-offscreen', !e.isIntersecting)),
      { rootMargin: '200px 0px' },
    )
    els.forEach((el) => io.observe(el))
    const onVis = () => document.documentElement.classList.toggle('tab-hidden', document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVis) }
  }, [selector])
}
