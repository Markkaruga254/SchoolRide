'use client'
import { useEffect, useRef } from 'react'

interface CountUpOptions {
  target:    number
  suffix?:   string
  duration?: number
}

/**
 * Animates a number from 0 to target using ease-out-cubic.
 * Triggers once when the element is 25% visible (AGENTS.md §6).
 */
export function useCountUp<T extends HTMLElement = HTMLSpanElement>(
  options: CountUpOptions,
) {
  const { target, suffix = '', duration = 1300 } = options
  const ref   = useRef<T>(null)
  const fired = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    function animate() {
      if (fired.current) return
      fired.current = true

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el!.textContent = `${target}${suffix}`
        return
      }

      const t0 = performance.now()
      const frame = (now: number) => {
        const p      = Math.min((now - t0) / duration, 1)
        const eased  = 1 - Math.pow(1 - p, 3)
        el!.textContent = `${Math.round(target * eased)}${suffix}`
        if (p < 1) requestAnimationFrame(frame)
      }
      requestAnimationFrame(frame)
    }

    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { animate(); io.disconnect() } },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [target, suffix, duration])

  return ref
}
