// Privacy policy and terms of use. Written from what the SDHS app and API actually collect and do (see docs/site-backend-changes.md).
// Have SDHS's legal adviser review before launch; update LEGAL_UPDATED whenever the text changes.
import { contact } from './content';

export const LEGAL_UPDATED = '19 December 2026';
export const LEGAL_REVIEWED = false; // flip to true once reviewed; the public page shows no draft notice either way, dev preview does.

export type LegalSection = { title: string; body: string[]; list?: string[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };

const email = contact.emails[0];

export const privacy: LegalDoc = {
  title: 'Privacy Policy',
  intro:
    'Sri Datta Humane Services (SDHS) runs this website and the SDHS volunteer app. This policy explains what personal information we collect from volunteers, why, who can see it, and the choices you have. We handle personal data in line with the Digital Personal Data Protection Act, 2023 and other Indian law that applies.',
  sections: [
    {
      title: 'This public website',
      body: [
        'The public website (sdhs.in) does not use cookies, advertising trackers or analytics. Browsing it does not create an account or collect personal details about you.',
        'Our servers keep ordinary technical logs (such as IP address and pages requested) for security and to keep the service running. Photos and upcoming events shown here come from the SDHS app and were chosen by the SDHS office for public display.',
      ],
    },
    {
      title: 'Information we collect from volunteers',
      body: ['When you register in the SDHS app, or the office registers you, we collect and keep:'],
      list: [
        'Identity and contact: name, email address, mobile number and a profile photo.',
        'Personal details: date of birth, gender, marital status, blood group, qualification, occupation, home address and an alternate emergency contact.',
        'Government ID: your Aadhaar number, if provided, which only the SDHS office can see.',
        'Volunteering details: centre, volunteer role, who referred you, years as a devotee, availability for disaster relief and emergency blood donation, and your approval status.',
        'Declaration: your consent, the guidelines declaration you sign (typed name, preferred months of service, interests, and the date, time and time zone you signed).',
        'Activity: programs you register for, attendance, duty allotments, and photos you upload for programs.',
        'Payments: the amount, status, date and method of contributions, registration fees and campaign donations, with the identifiers from our payment provider. Card, UPI and bank details are entered with the payment provider and are not stored by SDHS.',
        'Notifications and security: push-notification tokens for your device or browser, phone verification attempts, and a log of important actions taken in the system (for example, who approved a volunteer).',
      ],
    },
    {
      title: 'Why we use it',
      body: ['We use this information to:'],
      list: [
        'create and manage your volunteer account, approve your registration and issue your ID card and uniform;',
        'organise programs, duties and attendance, and contact you about them, including in an emergency;',
        'process contributions and keep proper financial records;',
        'show approved program photos in the app and, where the SDHS office selects them, on this website;',
        'keep the service secure, prevent misuse and meet legal and accounting obligations.',
      ],
    },
    {
      title: 'Who can see your information',
      body: [
        'Access depends on role. Other volunteers see only basic details such as name, photo, role and centre. Team leaders see more (such as contact and blood group), only for volunteers at their own centre. SDHS office staff can see the full profile, including date of birth, address and Aadhaar number, to run the organisation.',
        'We do not sell your data and we do not use it for advertising.',
      ],
    },
    {
      title: 'Service providers we rely on',
      body: ['We use trusted providers to run the service. Each handles data only to provide its service to us:'],
      list: [
        'Google (Firebase and Google sign-in): signing you in and web hosting. You sign in with your Google account, so we never see or store your Google password.',
        'Microsoft Azure (India): our application servers and database.',
        'Cloudflare: delivery of program and gallery images.',
        'Razorpay: payment processing.',
      ],
    },
    {
      title: 'How long we keep it',
      body: [
        'We keep your information while you are an SDHS volunteer and afterwards for as long as needed for our records, accounts and legal obligations. When a record is removed in the app it is marked as deleted and no longer shown, and payment and audit records may be retained where the law or our accounts require it.',
      ],
    },
    {
      title: 'How we protect it',
      body: [
        'Connections to the app and API use HTTPS. Access is checked on our servers for every request, and sensitive fields are limited to the roles that need them. No system is completely secure, so please protect your Google account and tell us if you suspect misuse of your SDHS account.',
      ],
    },
    {
      title: 'Your choices and rights',
      body: [
        `You can ask to see, correct or delete the personal information we hold about you, withdraw consent, or raise a complaint by writing to us at ${email}. We will respond within a reasonable time. Withdrawing consent or deleting your data may mean we can no longer keep you as an active volunteer. If you are not satisfied with our response, you may approach the Data Protection Board of India.`,
      ],
    },
    {
      title: 'Changes to this policy',
      body: ['We may update this policy as the app changes. The date at the top shows when it was last updated, and we will tell volunteers about important changes in the app.'],
    },
    {
      title: 'Contact us',
      body: [`Sri Datta Humane Services, ${contact.address} Email: ${contact.emails.join(' or ')}. Phone: ${contact.phones.join(' or ')}.`],
    },
  ],
};

export const terms: LegalDoc = {
  title: 'Terms of Use',
  intro:
    'These terms apply to your use of the SDHS website and volunteer app. By registering or using them you agree to these terms. If you do not agree, please do not use the app.',
  sections: [
    {
      title: 'Who we are',
      body: ['SDHS is an independent, secular, volunteer-run social service organisation headquartered in Hyderabad. Our volunteers support the programs of Avadhoota Datta Peetham and its local chapters.'],
    },
    {
      title: 'Registering as a volunteer',
      body: [
        'You must give true and complete information and keep it up to date. Registration is reviewed by the SDHS office, and a volunteer is active only once approved. SDHS may decline, pause or end a membership, for example if information is false or these terms and the guidelines are not followed.',
        'You sign in with your Google account and are responsible for your account. Do not share your login or let someone else use it.',
      ],
    },
    {
      title: 'Volunteer guidelines and declaration',
      body: [
        'When you register you read the SDHS volunteer guidelines and sign a declaration. These form part of these terms. In short, volunteers are expected to be polite, disciplined and respectful, to follow the instructions of their Team Leader and the SDHS office, and to represent SDHS responsibly at all times.',
      ],
    },
    {
      title: 'Using the app',
      body: ['You agree to use the app only for SDHS volunteering. You must not:'],
      list: [
        'give false information, impersonate anyone or use another volunteer’s account;',
        'try to access data or features meant for other roles, or interfere with the service or its security;',
        'copy, scrape or misuse volunteers’ personal information, or use it for anything other than SDHS service;',
        'upload photos or content that is unlawful, offensive, misleading or that you do not have the right to share.',
      ],
    },
    {
      title: 'Programs, duties and attendance',
      body: [
        'Registering for a program or duty is a commitment to turn up and follow the instructions of the organisers. Capacity limits and approvals apply. SDHS may change, postpone or cancel a program, and may reassign duties.',
      ],
    },
    {
      title: 'Photos and content you upload',
      body: [
        'Photos you upload for programs are reviewed by the SDHS office before they are shown. You confirm you took the photo or are allowed to share it, and that the people shown are not harmed by it. You give SDHS permission to use approved photos to report on and promote its service work, including in the app and on this website. You can ask us to remove a photo of yourself at any time.',
      ],
    },
    {
      title: 'Payments',
      body: [
        'Monthly contributions, registration fees and donations are made through Razorpay. Amounts and what they are for are shown before you pay. Payments are voluntary contributions to SDHS’s service work unless stated otherwise; for any problem with a payment or a refund request, contact the SDHS office with your payment details.',
      ],
    },
    {
      title: 'Our rights and responsibilities',
      body: [
        'The SDHS name, seal, website and app belong to SDHS and may not be used without permission. We work to keep the app available and accurate but provide it as it is, and to the extent the law allows we are not liable for loss from interruptions, errors or events outside our control. Nothing in these terms limits any right you have under law.',
      ],
    },
    {
      title: 'Suspension and ending',
      body: ['You may stop volunteering and ask us to close your account at any time. SDHS may suspend or end access if these terms or the guidelines are broken, or to protect volunteers or the organisation.'],
    },
    {
      title: 'Changes to these terms',
      body: ['We may update these terms as SDHS and the app change. Continued use after a change means you accept the updated terms. Important changes will be notified in the app.'],
    },
    {
      title: 'Governing law',
      body: ['These terms are governed by the laws of India. Courts at Hyderabad, Telangana have jurisdiction, subject to any rights you have under law.'],
    },
    {
      title: 'Contact us',
      body: [`Questions about these terms: ${contact.emails.join(' or ')}, or ${contact.phones.join(' or ')}.`],
    },
  ],
};
