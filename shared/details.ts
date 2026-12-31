import { formatPhone, isUkPhone, limitPhone } from './phone.js'

export const isEmail = (value: string) => value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

/** The customer's details, tidied up, or null if any of them is missing or wrong */
export function checkDetails(input: { name?: unknown; email?: unknown; phone?: unknown }) {
  if (typeof input.name !== 'string' || typeof input.email !== 'string' || typeof input.phone !== 'string') return null
  const name = input.name.trim()
  const email = input.email.trim()
  const phone = formatPhone(limitPhone(input.phone))
  if (name === '' || name.length > 80 || !isEmail(email) || !isUkPhone(phone)) return null
  return { name, email, phone }
}
