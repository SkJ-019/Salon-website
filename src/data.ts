/**
 * Site-wide details. Atelier Rose is a fictional salon made for this portfolio
 * project: the phone number is from Ofcom's range reserved for drama/fiction, and
 * the emails use .example, a domain reserved for examples that can never be registered.
 */
export const brand = {
  name: 'Atelier Rose',
  tagline: 'Hair & Beauty Salon in East London',
  email: 'hello@atelierrose.example',
  careersEmail: 'careers@atelierrose.example',
  phone: '020 7946 0321',
  instagramHandle: '@atelierrose.demo',
}

/** Opening hours, also used to offer booking slots (24h clock: open–close) */
export const openingHours: Record<number, { open: number; close: number }> = {
  0: { open: 10, close: 16 }, // Sunday
  1: { open: 9, close: 20 },
  2: { open: 9, close: 20 },
  3: { open: 9, close: 20 },
  4: { open: 9, close: 20 },
  5: { open: 9, close: 20 },
  6: { open: 9, close: 18 }, // Saturday
}

export const contactInfo = [
  { title: 'CONTACT', lines: [`T: ${brand.phone}`, brand.email] },
  {
    title: 'HOURS',
    lines: ['Mon to Fri: 9:00 am — 8:00 pm', 'Sat: 9:00 am — 6:00 pm', 'Sun: 10:00 am — 4:00 pm'],
  },
  { title: 'LOCATION', lines: ['85 Royal Mint Street,', 'London, E1 8LG', 'United Kingdom'] },
]

// Placeholders: point these at real profiles if the salon gets them
export const socialLinks = {
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
}
