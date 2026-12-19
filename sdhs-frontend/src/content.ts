// All site copy lives here so it is easy to edit. Ported from the previous sdhs.in site.
export const APP_URL = (import.meta.env.VITE_APP_URL || 'https://sdhs-volunteer.web.app' /* temporary: switch to https://app.sdhs.in once that domain is live */).replace(/\/+$/, '');
export const API_URL = (import.meta.env.VITE_API_BASE_URL || 'https://api.sdhs.in/api/public').replace(/\/+$/, '');
export const LOGIN_URL = `${APP_URL}/login`;
export const REGISTER_URL = `${APP_URL}/register`;

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export const hero = {
  label: 'Sri Datta Humane Services',
  title: 'Compassionate Service to Humanity',
  text: 'Join SDHS volunteers in community service programs that support people in need.',
};

export const services = [
  { icon: 'people', title: 'Social Services', text: 'Community-focused service activities supporting people in need.' },
  { icon: 'heart', title: 'Charitable Services', text: 'Providing material, financial, and volunteer support to needy communities.' },
  { icon: 'medical', title: 'Medical Services', text: 'Medical camps, health support, and care programs for local and remote communities.' },
  { icon: 'sun', title: 'Spiritual Service', text: 'Supporting spiritual events, festivals, and service-oriented programs.' },
];

export const about = {
  title: 'Serving humanity with love and dedication',
  paragraphs: [
    'Sri Datta Humane Services is a volunteer organization dedicated to serving humanity through social, charitable, spiritual, and medical programs in India and abroad.',
    'Discipline, Dedication, Devotion, and Discretion are the four pillars of strength of this volunteer force.',
  ],
  cards: [
    { title: 'Our Vision', text: 'Service is our Religion. We serve humanity without barriers of caste, creed, race, or religion.' },
    { title: 'Who We Are', text: 'Volunteers from different backgrounds come together with one purpose: to serve communities with compassion, discipline, and devotion.' },
  ],
};

export const stats = [
  { value: '65+', label: 'SDHS Centers' },
  { value: '3000+', label: 'Total Volunteers' },
];

export const faqs = [
  { q: 'What is the purpose of service?', a: 'Seva promotes unity, social harmony, and the common good. It reminds us of our responsibility toward one another.' },
  { q: 'Why should I become a volunteer?', a: 'Volunteering helps us serve the community, learn discipline, practice equality, and contribute meaningfully to society.' },
  { q: 'How do I sign up as a volunteer?', a: 'Use the Join Us button to create your volunteer account. The SDHS team will review it and guide you through the enrollment process.' },
  { q: 'Are there any age restrictions?', a: 'Volunteers from different age groups can participate based on the activity and guidance from the organization.' },
];

export const contact = {
  address: 'SDHS, 2-4-52, Beside Ramgopalpet Police Station, MG Road, Secunderabad, Telangana - 500003, India.',
  emails: ['mail@sdhs.in', 'sridattahumaneservices@gmail.com'],
  phones: ['+91 9392008644', '040-27840027'],
  facebook: 'https://www.facebook.com/SriDattaHumaneServices',
};

export const pillars = ['Discipline', 'Dedication', 'Devotion', 'Discretion'];

export const steps = [
  { title: 'Create your account', text: 'Register as a volunteer with your basic details on the SDHS app.' },
  { title: 'Get approved', text: 'The SDHS office team reviews your profile and welcomes you in.' },
  { title: 'Serve with us', text: 'Pick programs near you, register for duties and make a difference.' },
];

// Awards shown on the home page (section hides itself when empty). Add one object per award; year and image are optional.
export const awards: { title: string; by?: string; year?: string; note?: string; image?: string }[] = [
  { title: 'Certificate of Appreciation', by: 'Government of Telangana', image: '/photos/19.jpg' },
  { title: 'Good Samaritan felicitation', by: 'Rachakonda Police Commissionerate, Telangana State Police', image: '/awards/good-samaritan.jpg' }, // add year when known
  { title: 'Recognition for selfless service', image: '/photos/20.jpg' }, // add who presented it and the year when known
];

// Leadership shown on the About page. Add `photo` (e.g. '/leaders/name.jpg') and `note` (a short bio) when available.
export const leaders: { name: string; role: string; place?: string; photo?: string; note?: string }[] = [
  { name: 'Sri K. Narayana Rao garu', role: 'Founder Trustee' },
  { name: 'Sri K. Aiyyappan garu', role: 'President', place: 'Singapore' },
  { name: 'Shanmugam garu', role: 'Vice President', place: 'Malaysia' },
];

// Hero background. Fixed (not the first gallery photo) so it stays put when live photos replace the static ones.
export const heroImage = { src: '/hero.jpg', alt: 'SDHS volunteers in uniform standing in line along a tree-lined avenue' };

// Group photo shown above the leadership cards on the About page.
export const leadersPhoto = {
  src: '/leaders/leadership.jpg',
  alt: 'SDHS founder trustee, president and vice president with Pujya Sri Swamiji on stage',
  caption: 'Our founder trustee, president and vice president with Pujya Sri Swamiji.',
};

// Covid-19 lockdown relief (March to June 2020). Figures as published by Avadhoota Datta Peetham, June 2020: dattapeetham.org events page.
export const relief = {
  label: 'Covid-19 relief, 2020',
  title: 'Serving through the lockdown',
  text: 'When the 2020 lockdown left thousands without food, SDHS volunteers, guided by Pujya Sri Swamiji, cooked and delivered meals across Hyderabad and Secunderabad for weeks, working alongside the police.',
  facts: [
    { value: '10,000+', label: 'food packets a day from the Dundigal Ashrama, 25 March to 5 May' },
    { value: '60,000', label: 'meals for on-duty police in the twin cities' },
    { value: '80,000', label: 'water bottles handed out' },
    { value: '1,40,000', label: 'meals for the poor and migrant workers' },
  ],
  note: 'In May 2020 the Rachakonda Police Commissioner presented a commendation certificate to the SDHS volunteer corps for this service.',
};
