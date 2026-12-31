/** Phone numbers: any 10 digits */
const DIGITS = 10

export const PHONE_ERROR = `Enter a ${DIGITS}-digit phone number`

/** While typing: keep only digits, and stop at 10 */
export const limitPhone = (raw: string) => raw.replace(/\D/g, '').slice(0, DIGITS)

export const isPhone = (value: string) => value.length === DIGITS && /^\d+$/.test(value)
