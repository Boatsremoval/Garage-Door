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

export const services: {
  title: string
  description: string
  icon: ServiceIconName
}[] = [
  {
    title: 'Broken Spring Repair',
    description:
      'Torsion springs and extension springs carry the full weight of your garage door, and a broken garage door spring is dangerous to handle yourself. Our licensed technicians provide fast, safe garage door spring repair and replacement',
    icon: 'spring',
  },
  {
    title: 'Door Off Track',
    description:
      'A door that has jumped its track is a safety hazard and should not be forced. We realign rollers and tracks so your door glides smoothly again.',
    icon: 'off-track',
  },
  {
    title: 'Opener Repair and Installation',
    description:
      'We repair and install chain-drive, belt-drive, and screw-drive openers from all major manufacturers, getting your automatic door back in working order.',
    icon: 'opener',
  },
  {
    title: 'Broken Cable Installation',
    description:
      "Florida's humid climate causes lift cables to fray and snap over time. We install new cables before they become a safety hazard.",
    icon: 'cable',
  },
  {
    title: 'Garage Door Roller Repair',
    description:
      'Worn or cracked rollers cause grinding, sticking, and off-track doors. We replace them with durable rollers built for daily use.',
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
      'Upgrading to a new garage door improves curb appeal, security, and energy efficiency. We help you choose and install the right door for your home.',
    icon: 'new-door',
  },
  {
    title: 'Garage Door Maintenance',
    description:
      'Routine lubrication, hardware tightening, and safety inspections catch small issues before they become expensive repairs.',
    icon: 'maintenance',
  },
]

export const serviceAreas = [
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
]
