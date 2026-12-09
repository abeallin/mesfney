export const SITE = {
  name: "Mesfiney's Love Foundation",
  legalName: "Mesfiney's Love Foundation",
  shortName: 'MLF',
  registrationNumber: '1139089',
  charityCommissionUrl:
    'https://register-of-charities.charitycommission.gov.uk/en/charity-search/-/charity-details/5012533?_uk_gov_ccew_onereg_charitydetails_web_portlet_CharityDetailsPortlet_organisationNumber=5012533',
  foundedDate: '2008-07-04',
  founder: 'Nebiat Yoseph',
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL ||
    'https://mesfineyslove.netlify.app',
  contact: {
    email: 'mesfneylove@gmail.com',
    phone: '0208 452 9312',
    phoneInternational: '+44-20-8452-9312',
  },
  bank: {
    accountName: "Mesfiney's Love Fund",
    sortCode: '20-69-15',
    accountNumber: '40855170',
    swift: 'BUKBGB22',
    iban: 'GB74 BUKB 2069 1540 8551 70',
  },
  impact: {
    totalRaised: 26694.61,
    kidsHelped: 20,
    yearsSinceFoundation: new Date().getFullYear() - 2010,
    projectCount: 6,
  },
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/our-story', label: 'Our Story' },
  { href: '/achievements', label: 'Achievements' },
  { href: '/team', label: 'Our Team' },
  { href: '/events', label: 'Events' },
  { href: '/donate', label: 'Donate' },
  { href: '/volunteer', label: 'Volunteer' },
  { href: '/contact', label: 'Contact' },
] as const;

export const NAV_KEY_MAP: Record<string, string> = {
  '/': 'home',
  '/our-story': 'about',
  '/achievements': 'achievements',
  '/team': 'team',
  '/events': 'events',
  '/donate': 'donate',
  '/volunteer': 'volunteer',
  '/contact': 'contact',
};
