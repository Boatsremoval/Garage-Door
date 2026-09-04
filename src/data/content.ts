export const PHONE = '(954) 000-0000'

export type ServiceIconName =
  | 'spring'
  | 'off-track'
  | 'opener'
  | 'cable'
  | 'roller'
  | 'remote'
  | 'new-door'
  | 'maintenance'
  | 'panel'

export const services: {
  title: string
  description: string
  icon: ServiceIconName
}[] = [
  {
    title: 'Broken Spring Repair',
    description:
      "Loud bang? Door won't open? We carry high-cycle, premium-grade garage door springs right on the truck — for immidiate spring repair.",
    icon: 'spring',
  },
  {
    title: 'Door Off Track',
    description:
      "Is your garage door crooked, stuck, or leaning to one side? That's a sign it's off track — a serious safety hazard, since an off-track door can fall unexpectedly. Stop using it right away and call us for emergency garage door off track repair",
    icon: 'off-track',
  },
  {
    title: 'Opener Repair and Installation',
    description:
      "Dead motor? Misaligned sensor? We repair and install every opener type — chain-drive, belt-drive, screw-drive, and smart Wi-Fi — from every major manufacturer",
    icon: 'opener',
  },
  {
    title: 'Broken Cable Replacement',
    description:
      "Frayed or broken lift cables are common. Replacing them restores smooth and safe operation",
    icon: 'cable',
  },
  {
    title: 'Garage Door Roller Replacement',
    description:
      "Worn rollers — the #1 cause of a noisy garage door — replaced to eliminate noise and restore smooth, reliable performance",
    icon: 'roller',
  },
  {
    title: 'Remote Repair',
    description:
      'From dead batteries to failed circuit boards, we diagnose remote and keypad issues and get your opener responding reliably again.',
    icon: 'remote',
  },
  {
    title: 'New Door Installation',
    description:
      "Ready for an upgrade? We install insulated steel, modern glass, and storm-rated doors built for the Florida climate — old door haul-away included",
    icon: 'new-door',
  },
  {
    title: 'Tune-Ups & Maintenance',
    description:
      "Lubrication and 25-point safety inspection to catch small issues before they become expensive repairs",
    icon: 'maintenance',
  },
  {
    title: 'Panel & Section Replacement',
    description:
      "Backed into your door? A single dented section can often be swapped without replacing the whole door. We color-match to your existing panels",
    icon: 'panel',
  },
]

export const brands: { name: string; logo: string; scale?: number }[] = [
  { name: 'LiftMaster', logo: '/brands/liftmaster.png' },
  { name: 'Chamberlain', logo: '/brands/chamberlain.png' },
  { name: 'Genie', logo: '/brands/genie.webp' },
  { name: 'Craftsman', logo: '/brands/Craftsman.png' },
  { name: 'Clopay', logo: '/brands/CLOPAY.png', scale: 1.4 },
  { name: 'Amarr', logo: '/brands/amarr.png', scale: 0.6 },
  { name: 'Raynor', logo: '/brands/raynor.png' },
]

export const serviceAreas: { county: string; cities: string[] }[] = [
  {
    county: 'Broward County',
    cities: [
      'Fort Lauderdale',
      'Hollywood',
      'Pompano Beach',
      'Coral Springs',
      'Sunrise',
      'Plantation',
      'Davie',
      'Weston',
      'Miramar',
      'Pembroke Pines',
      'Coconut Creek',
      'Margate',
      'Tamarac',
      'Deerfield Beach',
      'Lauderhill',
    ],
  },
  {
    county: 'Palm Beach County',
    cities: [
      'West Palm Beach',
      'Boca Raton',
      'Delray Beach',
      'Boynton Beach',
      'Wellington',
      'Jupiter',
      'Palm Beach Gardens',
      'Lake Worth',
    ],
  },
  {
    county: 'Miami-Dade County',
    cities: [
      'Miami',
      'Miami Beach',
      'Hialeah',
      'Doral',
      'Aventura',
      'Coral Gables',
      'Kendall',
      'Homestead',
      'North Miami',
      'Miami Lakes',
    ],
  },
]
