'use client'
import { useEffect } from 'react'

/**
 * Sets CSS custom properties on <html> driven by scroll position:
 *   --pg : page progress 0→1 (used by progress bar and bus)
 *   --hp : hero progress 0→1, clamped (used by parallax)
 *
 * Uses a rAF-throttled passive scroll listener as specified in AGENTS.md §6.
 */
export function useScrollProgress() {
  useEffect(() => {
    const D = document.documentElement
    D.classList.add('js')

    let raf = 0

    function update() {
      const m = D.scrollHeight - window.innerHeight
      D.style.setProperty('--pg', m > 0 ? String(window.scrollY / m) : '0')
      D.style.setProperty(
        '--hp',
        String(Math.min(window.scrollY / window.innerHeight, 1)),
      )
    }

    function onScroll() {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
}
