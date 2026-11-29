import { describe, it, expect } from 'vitest'
import { validateKenyanPhone } from '@/lib/validation'

describe('validateKenyanPhone', () => {
  it('normalises Kenyan local 07XX to +254', () => {
    expect(validateKenyanPhone('0712345678')).toBe('+254712345678')
  })
  it('accepts 01XX', () => {
    expect(validateKenyanPhone('0112345678')).toBe('+254112345678')
  })
  it('accepts +254 and 254', () => {
    expect(validateKenyanPhone('+254712345678')).toBe('+254712345678')
    expect(validateKenyanPhone('254712345678')).toBe('+254712345678')
  })
  it('strips spaces, dashes, dots, parens', () => {
    expect(validateKenyanPhone('0712 345 678')).toBe('+254712345678')
    expect(validateKenyanPhone('0712-345-678')).toBe('+254712345678')
    expect(validateKenyanPhone('+254 712 345 678')).toBe('+254712345678')
  })
  it('rejects invalid numbers', () => {
    expect(validateKenyanPhone('')).toBeNull()
    expect(validateKenyanPhone('12345')).toBeNull()
    expect(validateKenyanPhone('0812345678')).toBeNull()
    expect(validateKenyanPhone('+254812345678')).toBeNull()
    expect(validateKenyanPhone('07123456789')).toBeNull()
    expect(validateKenyanPhone('hello')).toBeNull()
  })
})
