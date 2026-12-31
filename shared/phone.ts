/** UK phone numbers: 11 digits starting 01, 02, 03 or 07 (a few 01 numbers have 10), or +44 in place of the 0 */

export const PHONE_ERROR = 'Enter a UK phone number, like 07700 900123'

/** While typing: keep only digits, spaces and a leading +, and stop at a full-length number */
export function limitPhone(raw: string) {
  const text = raw
    .replace(/[^\d+ ]/g, '')
    .trimStart()
    .replace(/(?!^)\+/g, '')
    .replace(/^00 ?44/, '+44')
    .replace(/^(\+44 ?)0/, '$1') // +44 (0)20… is written without the 0
  const max = text.startsWith('+') ? 12 : 11
  let digits = 0
  return [...text].filter((ch) => (/\d/.test(ch) ? ++digits <= max : digits < max)).join('')
}

const toNational = (value: string) => value.replace(/ /g, '').replace(/^\+44/, '0')

export const isUkPhone = (value: string) => /^0([1237]\d{9}|1\d{8})$/.test(toNational(value))

/** Standard UK spacing, e.g. 020 7946 0321, 0113 496 0000, 07700 900123; anything invalid is left as typed */
export function formatPhone(value: string) {
  if (!isUkPhone(value)) return value
  const n = toNational(value)
  if (n.startsWith('02')) return `${n.slice(0, 3)} ${n.slice(3, 7)} ${n.slice(7)}`
  if (/^0(3|11|1\d1)/.test(n)) return `${n.slice(0, 4)} ${n.slice(4, 7)} ${n.slice(7)}`
  return `${n.slice(0, 5)} ${n.slice(5)}`
}
