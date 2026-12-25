export const APPROVED_NOETILUX_CONTACT = {
  email: 'noetiluxai@gmail.com',
  whatsappNumber: '919067111988',
  whatsappOrigin: 'https://wa.me',
  whatsappBaseUrl: 'https://wa.me/919067111988',
  emailSubject: 'Website Development Inquiry — FL-D01 Forma Atelier',
  emailBody:
    'Hello NOETILUX AI,\n\nI am interested in a professional website similar to your Forma Atelier (FL-D01) architecture and interior design demonstration.\nI would like to discuss my business requirements.',
  whatsappMessage:
    'Hello NOETILUX AI, I am interested in a professional website similar to your Forma Atelier architecture and interior design demonstration. I would like to discuss my business requirements.',
} as const;

const ENCODED_EMAIL_SUBJECT = encodeURIComponent(APPROVED_NOETILUX_CONTACT.emailSubject);
const ENCODED_EMAIL_BODY = encodeURIComponent(APPROVED_NOETILUX_CONTACT.emailBody);
const ENCODED_WHATSAPP_MESSAGE = encodeURIComponent(APPROVED_NOETILUX_CONTACT.whatsappMessage);

export const BRAND = {
  projectId: 'FL-D01',
  workPackage: 'FL-D01-HF01',
  name: 'Forma Atelier',
  tagline: 'Spaces shaped by intention.',
  industry: 'Architecture and Interior Design',
  disclosureShort: 'Original Concept Demonstration — Not a Client Commission.',
  disclosureAttribution: 'Designed and developed by NOETILUX AI.',
  disclosureFull:
    'Forma Atelier is a fictional architecture and interior design studio created by NOETILUX AI as an original concept demonstration (Project FL-D01). All projects, architectural narratives, spatial specifications, and studio workflows are illustrative demonstrations—not licensed architectural services, completed client commissions, or construction specifications.',
  palette: {
    warmIvory: '#EDE8DF',
    architecturalCharcoal: '#252522',
    naturalTaupe: '#A89A86',
    brushedBronze: '#8B7257',
    softLinen: '#F9F7F2',
  },
  // Official NOETILUX AI channels exclusively for website-development & digital solution inquiries
  noetiluxInquiry: {
    heading: 'Want a website like this? Contact NOETILUX AI.',
    description:
      'Forma Atelier is a concept demonstration built to showcase bespoke digital craft for architecture, interior design, and luxury studios. For custom website design and engineering inquiries, connect directly with NOETILUX AI.',
    email: APPROVED_NOETILUX_CONTACT.email,
    emailHref: `mailto:${APPROVED_NOETILUX_CONTACT.email}?subject=${ENCODED_EMAIL_SUBJECT}&body=${ENCODED_EMAIL_BODY}`,
    whatsappNumber: APPROVED_NOETILUX_CONTACT.whatsappNumber,
    whatsappBaseUrl: APPROVED_NOETILUX_CONTACT.whatsappBaseUrl,
    whatsappHref: `${APPROVED_NOETILUX_CONTACT.whatsappBaseUrl}?text=${ENCODED_WHATSAPP_MESSAGE}`,
    whatsappConfigured: true,
  },
} as const;

export interface NavItem {
  label: string;
  path: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Projects', path: '/projects' },
  { label: 'Materials', path: '/materials' },
  { label: 'Services', path: '/services' },
  { label: 'Studio', path: '/studio' },
  { label: 'Journal', path: '/journal' },
] as const;

export const FULL_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Materials & Finishes', path: '/materials' },
  { label: 'Services', path: '/services' },
  { label: 'Design Process', path: '/process' },
  { label: 'Studio', path: '/studio' },
  { label: 'Journal', path: '/journal' },
  { label: 'Consultation Brief', path: '/contact' },
  { label: 'Privacy & Disclosure', path: '/privacy' },
] as const;
