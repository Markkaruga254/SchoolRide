'use client'

import { useEffect, useState } from 'react'

/**
 * Tracks which journey step card is active as the user scrolls.
 * Combines IntersectionObserver (rootMargin "-42% 0px -42% 0px", AGENTS.md §6)
 * with a rAF-throttled nearest-card check so fast scrolling and compact cards
 * transition cleanly through every step (1 → 5) on both desktop and mobile.
 */
export function useActiveStep(selector: string = '[data-step]'): number {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(selector)]
    if (!els.length) return

    let raf = 0

    function pickNearest() {
      const vh = window.innerHeight
      let targetY = vh * 0.5

      // On mobile (<860px), the phone sticks at the top; target the center of
      // the open reading area below the sticky phone container.
      if (window.innerWidth <= 860) {
        const phoneCol = document.querySelector<HTMLElement>('.phone-col')
        if (phoneCol) {
          const phoneRect = phoneCol.getBoundingClientRect()
          const visibleTop = Math.max(phoneRect.bottom, 0)
          if (visibleTop < vh - 80) {
            targetY = visibleTop + (vh - visibleTop) * 0.42
          }
        }
      }

      let bestIdx = 0
      let bestDist = Infinity

      els.forEach((el, i) => {
        const rect = el.getBoundingClientRect()
        const center = rect.top + rect.height / 2
        const dist = Math.abs(center - targetY)
        if (dist < bestDist) {
          bestDist = dist
          bestIdx = i
        }
      })

      setActive((prev) => (prev === bestIdx ? prev : bestIdx))
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          pickNearest()
        }
      },
      { rootMargin: '-42% 0px -42% 0px' },
    )

    els.forEach((el) => io.observe(el))

    function onScroll() {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(pickNearest)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    pickNearest()

    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [selector])

  return active
}
