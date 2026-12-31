/**
 * The service list: the single source of names, prices and durations.
 * The website shows it, and the server looks bookings up in it instead of trusting the browser.
 */
export type ServiceId = 'hair' | 'makeup' | 'nails' | 'skincare' | 'facial'

/** Category names, used everywhere on the site */
export const serviceNames: Record<ServiceId, string> = {
  hair: 'Hair',
  makeup: 'Makeup',
  nails: 'Manicure & Pedicure',
  skincare: 'Skincare',
  facial: 'Facial',
}

export type MenuItem = { name: string; price: number; minutes: number; description: string }

export type MenuSection = {
  id: ServiceId
  title: string
  intro: string
  category: string
  items: MenuItem[]
}

/** Prices in GBP. Descriptions are kept to about three lines so they fit the 147px menu rows. */
export const menuSections: MenuSection[] = [
  {
    id: 'hair',
    title: serviceNames.hair,
    intro: 'Stylish cuts, gorgeous styling, beautiful colour and nourishing treatments. Choose your dream service!',
    category: 'Haircuts',
    items: [
      { name: 'Steps Cut', price: 55, minutes: 60, description: 'A graduated cut where the hair falls in soft, cascading steps' },
      { name: 'Layered Cut', price: 60, minutes: 60, description: 'Layers that add movement, length and volume' },
      { name: 'Kids’ Cut', price: 25, minutes: 30, description: 'A quick, friendly cut for children aged 10 and under' },
      { name: 'Korean-Style Cut', price: 40, minutes: 45, description: 'Modern Korean styles for men with short, medium or long hair' },
    ],
  },
  {
    id: 'makeup',
    title: serviceNames.makeup,
    intro: 'Makeup for every occasion, from a natural glow to full glam.',
    category: 'Makeup',
    items: [
      { name: 'Bridal Makeup', price: 350, minutes: 150, description: 'A trial session plus wedding-day makeup that lasts until the last dance' },
      { name: 'No-Makeup Look', price: 60, minutes: 45, description: 'Fresh, even skin and soft definition that looks like you, only better' },
      { name: 'Party Makeup', price: 75, minutes: 60, description: 'Long-wearing makeup for parties, events and nights out' },
      { name: 'Glam Makeup', price: 90, minutes: 75, description: 'Full-coverage, camera-ready glam with lashes included' },
    ],
  },
  {
    id: 'nails',
    title: serviceNames.nails,
    intro: 'Healthy, beautifully finished nails, with a relaxing massage included in every treatment.',
    category: 'Nails',
    items: [
      { name: 'Classic Manicure', price: 30, minutes: 45, description: 'Shaping, cuticle care, a hand massage and polish' },
      { name: 'Gel Manicure', price: 40, minutes: 60, description: 'Glossy gel colour that stays chip-free for up to three weeks' },
      { name: 'Classic Pedicure', price: 40, minutes: 60, description: 'A warm soak, exfoliation, nail shaping, foot massage and polish' },
      { name: 'Gel Pedicure', price: 50, minutes: 75, description: 'Our classic pedicure finished with long-lasting gel colour' },
    ],
  },
  {
    id: 'skincare',
    title: serviceNames.skincare,
    intro: 'Targeted treatments that leave your skin calm, clear and glowing.',
    category: 'Treatments',
    items: [
      { name: 'Hydrating Treatment', price: 65, minutes: 60, description: 'Deep hydration that plumps and soothes dry or tired skin' },
      { name: 'Chemical Peel', price: 85, minutes: 45, description: 'A gentle peel that brightens tone and smooths texture' },
      { name: 'Microdermabrasion', price: 80, minutes: 45, description: 'Exfoliation that lifts dull skin and refines pores' },
      { name: 'LED Light Therapy', price: 45, minutes: 30, description: 'A calming session that supports clearer, healthier skin' },
    ],
  },
  {
    id: 'facial',
    title: serviceNames.facial,
    intro: 'Unwind with a facial tailored to your skin, finished with a relaxing massage.',
    category: 'Facials',
    items: [
      { name: 'Signature Facial', price: 70, minutes: 60, description: 'Our 60-minute cleanse, exfoliation, mask and massage' },
      { name: 'Deep-Cleansing Facial', price: 75, minutes: 75, description: 'Extractions and a clay mask to purify congested skin' },
      { name: 'Anti-Ageing Facial', price: 90, minutes: 75, description: 'Firming serums and massage for smoother, brighter skin' },
      { name: 'Express Facial', price: 40, minutes: 30, description: 'A 30-minute refresh for when you’re short on time' },
    ],
  },
]

/** Booking: categories for the dropdown (lowest price shown as "from £…") and the services in each */
export const bookingCategories = menuSections.map((s) => ({
  id: s.id,
  name: s.title,
  price: Math.min(...s.items.map((i) => i.price)),
  items: s.items,
}))

/** Finds a service by its exact name, with the category it belongs to */
export function findService(name: unknown) {
  for (const section of menuSections) {
    const item = section.items.find((i) => i.name === name)
    if (item) return { ...item, category: section.id }
  }
  return null
}
