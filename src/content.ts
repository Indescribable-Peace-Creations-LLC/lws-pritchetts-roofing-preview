export const business = {
  name: "Pritchett's Roofing Inc",
  trade: 'Roofing contractor',
  phoneDisplay: '(253) 677-0510',
  phoneHref: 'tel:+12536770510',
  email: 'jared@pritchettsroofing.com',
  emailHref: 'mailto:jared@pritchettsroofing.com',
  street: '9112 Highland Ave SW',
  cityLine: 'Lakewood, WA 98498',
  serviceArea:
    'Lakewood, Tacoma, University Place, Steilacoom, and Pierce County',
  rating: '4.7',
  reviewCount: '23',
} as const

export const services = [
  {
    title: 'Leak inspection',
    body: 'If water is showing up inside, or you are not sure where a leak starts, an inspection is the first step. Pritchett\'s Roofing Inc looks at the roof and the leak so you know what needs attention.',
  },
  {
    title: 'Roof repair',
    body: 'Damaged shingles, flashing, and other worn spots can be repaired when a full replacement is not needed.',
  },
  {
    title: 'Roof replacement',
    body: 'When a roof is past repair, the company replaces it for Pacific Northwest homes.',
  },
  {
    title: 'Storm maintenance',
    body: 'After wind and rain, storm maintenance helps check the roof and deal with weather-related wear.',
  },
] as const
