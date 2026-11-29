'use client'
import { useEffect, useRef } from 'react'

interface RevealOptions {
  selector?: string
  stagger?:  number
  self?:     boolean
}

/**
 * Fades elements up 26px over 700ms with an 80ms stagger.
 * Triggers once per element via IntersectionObserver.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {},
) {
  const { selector, stagger = 80, self = false } = options
  const ref = useRef<T>(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const targets: HTMLElement[] = self
      ? [container]
      : selector
        ? [...container.querySelectorAll<HTMLElement>(selector)]
        : [...container.children].map((c) => c as HTMLElement)

    targets.forEach((el, i) => {
      el.classList.add('rv')
      el.style.transitionDelay = `${Math.min(i * stagger, 320)}ms`
    })

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('in')
          io.unobserve(entry.target)
        })
      },
      { threshold: 0.1 },
    )

    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [selector, stagger, self])

  return ref
}
