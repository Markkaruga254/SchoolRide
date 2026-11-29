/**
 * Validates and normalises a Kenyan phone number to E.164 (+254XXXXXXXXX).
 * Accepts 07XX…, 01XX…, +254… and 254… formats.
 * Returns null if invalid.
 */
export function validateKenyanPhone(input: string): string | null {
  const cleaned = input.replace(/[\s\-.()]/g, '')
  const local  = /^0([71]\d{8})$/.exec(cleaned)
  if (local)  return `+254${local[1]}`
  const intl   = /^\+254([71]\d{8})$/.exec(cleaned)
  if (intl)   return `+254${intl[1]}`
  const intl2  = /^254([71]\d{8})$/.exec(cleaned)
  if (intl2)  return `+254${intl2[1]}`
  return null
}
