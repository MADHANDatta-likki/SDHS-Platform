// Per-page head tags. Used at runtime (App.tsx) and at build time (vite.config.ts writes dist/<route>/index.html).
export const SITE_URL = 'https://sdhs.in';
const BRAND = 'Sri Datta Humane Services';

export const PAGES: Record<string, { title: string; description: string; index?: boolean }> = {
  '/': {
    title: `${BRAND} (SDHS) — Service is our Religion`,
    description: 'Sri Datta Humane Services (SDHS) is a volunteer organisation serving humanity through social, charitable, spiritual and medical programs in India and abroad.',
  },
  '/about': {
    title: `About SDHS — Volunteers serving humanity | ${BRAND}`,
    description: 'SDHS is a volunteer force of 3000+ people across 65+ centres, built on discipline, dedication, devotion and discretion. Learn our vision and leadership.',
  },
  '/events': {
    title: `Events and service programs | ${BRAND}`,
    description: 'Upcoming and past SDHS service programs: medical camps, charitable drives, spiritual events and community service. See what is happening near you.',
  },
  '/programs': {
    title: `Our work: SDHS service programs and volunteers served | ${BRAND}`,
    description: 'Service programs SDHS has carried out, with the number of volunteers who took part and photos from each.',
  },
  '/faq': {
    title: `FAQ: how to volunteer with SDHS | ${BRAND}`,
    description: 'Answers to common questions: what SDHS is, where it works, who can volunteer, how to sign up and how to contact the office.',
  },
  '/gallery': {
    title: `Photo gallery of SDHS service activities | ${BRAND}`,
    description: 'Photos from SDHS volunteer service programs: medical camps, annadanam, relief work and community events.',
  },
  '/contact': {
    title: `Contact and volunteer with SDHS | ${BRAND}`,
    description: 'Reach SDHS in Secunderabad, Telangana by phone or email, or join as a volunteer. Address, phone numbers and how to sign up.',
  },
  '/privacy': { title: `Privacy Policy | ${BRAND}`, description: 'How SDHS collects, uses and protects your information.', index: false },
  '/terms': { title: `Terms of Use | ${BRAND}`, description: 'Terms of use for the SDHS website and volunteer app.', index: false },
};

export const canonical = (path: string) => SITE_URL + (path === '/' ? '/' : path);
