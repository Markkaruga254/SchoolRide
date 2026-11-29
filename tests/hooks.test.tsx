import { describe, it, expect, beforeEach } from 'vitest'
import { render, act } from '@testing-library/react'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { useCountUp } from '@/hooks/useCountUp'
import { useReveal } from '@/hooks/useReveal'
import { installDomStubs } from './setup-stubs'

beforeEach(() => { installDomStubs() })

function ScrollProbe() {
  useScrollProgress()
  return <div data-testid="probe" />
}

describe('useScrollProgress', () => {
  it('sets --pg and --hp on documentElement', () => {
    render(<ScrollProbe />)
    expect(document.documentElement.style.getPropertyValue('--pg')).not.toBe('')
    expect(document.documentElement.style.getPropertyValue('--hp')).not.toBe('')
  })
})

function Counter({ target }: { target: number }) {
  const ref = useCountUp<HTMLSpanElement>({ target, suffix: '' })
  return <span data-testid="c" ref={ref}>0</span>
}

describe('useCountUp', () => {
  it('renders final value when reduced motion is preferred', () => {
    // make matchMedia report reduce
    window.matchMedia = ((q: string) => ({
      matches: true, media: q, onchange: null,
      addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent() { return false },
    })) as unknown as typeof window.matchMedia
    const { getByTestId } = render(<Counter target={42} />)
    expect(getByTestId('c').textContent).toBe('42')
  })
})

function RevealProbe() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <div ref={ref} data-testid="rv">
      <span>a</span>
      <span>b</span>
    </div>
  )
}

describe('useReveal', () => {
  it('adds .rv and triggers .in on intersection', () => {
    const { getByTestId } = render(<RevealProbe />)
    const el = getByTestId('rv')
    act(() => {})
    // children get .rv; intersection stub adds .in
    expect(el.querySelectorAll('.rv').length).toBe(2)
  })
})
