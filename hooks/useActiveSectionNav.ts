'use client'
import { useEffect, useState } from 'react'

/**
 * Returns the id of the main section currently scrolled into view.
 * Used by the Header to highlight the active nav link.
 */
export function useActiveSectionNav(offset = 200): string {
  const [active, setActive] = useState('')

  useEffect(() => {
    function update() {
      let current = ''
      document
        .querySelectorAll<HTMLElement>('main section[id]')
        .forEach((s) => {
          if (window.scrollY >= s.offsetTop - offset) current = s.id
        })
      setActive(current)
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [offset])

  return active
}
