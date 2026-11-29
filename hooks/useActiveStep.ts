'use client'
import { useEffect, useState } from 'react'

/**
 * Tracks which journey step card is closest to the viewport centre.
 * Uses IntersectionObserver with rootMargin "-42% 0px -42% 0px" (AGENTS.md §6).
 */
export function useActiveStep(selector: string = '[data-step]'): number {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(selector)]
    if (!els.length) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(els.indexOf(entry.target as HTMLElement))
          }
        })
      },
      { rootMargin: '-42% 0px -42% 0px' },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [selector])

  return active
}
