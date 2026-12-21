// Site-wide settings. Values marked TBC still need Begi Group's confirmation.
export const site = {
  name: 'Begi Group',
  tagline: 'Building the services that keep businesses running',
  description:
    'Begi Group is the parent company of Begi Paramount, BFM, Begi Clean and Gavikina Energy: procurement, facility management, cleaning and energy businesses built to international standards.',
  // TBC: contact details to be supplied by Begi Group.
  contact: {
    address: 'Head office address, Lagos, Nigeria',
    phone: '+234 000 000 0000',
    email: 'info@begigroup.com',
    careersEmail: 'careers@begigroup.com',
    investorsEmail: 'investors@begigroup.com',
  },
  social: [] as { label: string; url: string }[],
  formsEndpoint: import.meta.env.PUBLIC_FORMS_ENDPOINT ?? '',
  showDraftMarkers: import.meta.env.PUBLIC_DRAFT_MARKERS !== 'false',
};

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Our companies', href: '/companies' },
  { label: 'Leadership', href: '/leadership' },
  { label: 'Investors', href: '/investors' },
  { label: 'Careers', href: '/careers' },
  { label: 'News & impact', href: '/news' },
];

// TBC: all four figures need confirming with Begi Group.
export const stats = [
  { value: '5', label: 'Companies in the group', tbc: false },
  { value: '4', label: 'Sectors served', tbc: false },
  { value: '10+', label: 'Years in business', tbc: true },
  { value: '200+', label: 'Clients served', tbc: true },
];
