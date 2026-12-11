import cabbage from '../assets/cabbage.jpg'
import poster from '../assets/poster.jpg'
import hub from '../assets/hub.jpg'
import award from '../assets/award.jpg'

// Facts below come from AgriVision's own Facebook page and posts. Anything null is awaiting the organization.
export const ORG = {
  name: 'AgriVision Lesotho',
  tagline: 'Where youth lead, agriculture thrives',
  description:
    'A youth-led organization committed to building a resilient generation of leaders, inclusive of all abilities, and to transforming agriculture through innovation, sustainability and community-centred practices.',
  phone: '+266 5355 9819',
  phoneHref: 'tel:+26653559819',
  whatsappHref: 'https://wa.me/26653559819',
  email: 'agrivisionlesotho.org@outlook.com',
  facebookName: 'Agrivision Lesotho on Facebook',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61571542696211',
  address: null, // TODO: confirm public address
  hours: null, // TODO: confirm office hours
}

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/team', label: 'Our Team' },
  { to: '/projects', label: 'Projects' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/events', label: 'Events' },
  { to: '/get-involved', label: 'Get Involved' },
  { to: '/partners', label: 'Investors & Partners' },
  { label: 'Opportunities', children: [
    { to: '/opportunities/procurement', label: 'Procurement' },
    { to: '/opportunities/jobs', label: 'Job Opportunities' },
  ] },
  { to: '/contact', label: 'Contact Us' },
]
export const FLAT_NAV = NAV.flatMap((i) => i.children || [i])

export const FOCUS = [
  ['Youth leadership and inclusion', 'Developing young leaders of all abilities, including women, adolescent girls and persons with disabilities.'],
  ['Climate-smart agriculture', 'Promoting innovation, sustainability and community-centred farming practices.'],
  ['Nutrition and food security', 'Supporting youth-led nutrition clubs and nutrition-secure households.'],
  ['Sustainable livelihoods', 'Creating income opportunities that strengthen household resilience.'],
]

// Images are illustrative and may not show the exact project listed.
export const PROJECTS = [
  {
    title: 'Youth Pathways to Economic Empowerment',
    description:
      'Building Sustainable Livelihoods project: training youth-led nutrition clubs on livelihood opportunities that generate income and improve nutrition and food security.',
    image: cabbage,
    alt: 'A farmer walking through an irrigated cabbage field',
    category: 'Livelihoods and nutrition',
    location: 'Korotsoane and Ha Boose, Phuthiatsana Community Council',
    status: 'Training ongoing',
    supporters: 'Supported by the People of Japan and UNICEF Lesotho',
  },
  {
    title: 'Youth Power Hub: Youth Voices',
    description: 'Youth leading food production and inclusive development, under the theme "Rising Voices, Resilient Futures".',
    image: hub,
    alt: 'Team members holding Youth Power Hub photo frames at an outdoor event',
    category: 'Youth engagement',
    supporters: 'Co-funded by the European Union, with UNICEF and IOM',
  },
  {
    title: 'Youth Leadership and Community Impact Award',
    description:
      'Recognition of two Lesotho Agricultural College students at the 64th Convocation, who now serve as Agrivision Community Development Ambassadors.',
    image: award,
    alt: 'Award recipients at the Lesotho Agricultural College convocation',
    category: 'Recognition',
    location: 'Lesotho Agricultural College',
  },
]

export { poster }
