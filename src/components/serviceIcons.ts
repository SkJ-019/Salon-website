import hairA from '../assets/hair-a.svg'
import hairB from '../assets/hair-b.svg'
import makeupA from '../assets/makeup-a.svg'
import makeupB from '../assets/makeup-b.svg'
import nailsA from '../assets/nails-a.svg'
import nailsB from '../assets/nails-b.svg'
import skincare from '../assets/skincare.svg'
import facial from '../assets/facial.svg'
import { serviceNames, type ServiceId } from '../../shared/services'

export type { ServiceId }

type Layer = { src: string; left: number; top: number }

/** Icon frame size and its layers, placed at native SVG size with offsets from the Figma groups */
export const serviceIcons: Record<ServiceId, { label: string; size: number; layers: Layer[] }> = {
  hair: {
    label: serviceNames.hair,
    size: 72,
    layers: [
      { src: hairA, left: 19.07, top: 8 },
      { src: hairB, left: 13.4, top: 8 },
    ],
  },
  makeup: {
    label: serviceNames.makeup,
    size: 111,
    layers: [
      { src: makeupA, left: 61.16, top: 49.68 },
      { src: makeupB, left: 26.75, top: 21.2 },
    ],
  },
  nails: {
    label: serviceNames.nails,
    size: 72,
    layers: [
      { src: nailsA, left: 8, top: 15.2 },
      { src: nailsB, left: 17.18, top: 22.94 },
    ],
  },
  skincare: { label: serviceNames.skincare, size: 77, layers: [{ src: skincare, left: 9.55, top: 5.7 }] },
  facial: { label: serviceNames.facial, size: 74, layers: [{ src: facial, left: 11.95, top: 8.25 }] },
}

export const serviceOrder: ServiceId[] = ['hair', 'makeup', 'nails', 'skincare', 'facial']
