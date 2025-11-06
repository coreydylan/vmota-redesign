export const SITE_CONFIG = {
  name: 'Visions Museum of Textile Art',
  shortName: 'VMOTA',
  description: 'San Diego\'s premier museum dedicated to textile art',
  url: 'https://vmota.org',
  address: {
    street: '2825 Dewey Road, Suite 100',
    city: 'San Diego',
    state: 'CA',
    zip: '92106',
    phone: '(619) 546-4872',
    email: 'info@vmota.org',
  },
  hours: {
    tuesday: '10:00 AM - 4:00 PM',
    wednesday: '10:00 AM - 4:00 PM',
    thursday: '10:00 AM - 4:00 PM',
    friday: '10:00 AM - 4:00 PM',
    saturday: '10:00 AM - 4:00 PM',
    sunday: 'Closed',
    monday: 'Closed',
  },
  social: {
    facebook: 'https://facebook.com/vmota',
    instagram: 'https://instagram.com/vmota',
    youtube: 'https://youtube.com/vmota',
  },
  admission: {
    general: 'FREE',
    suggested: '$10 suggested donation',
    groups: 'Contact for group rates',
  },
};

export const NAVIGATION = {
  main: [
    { label: 'Visit', href: '/visit' },
    { label: 'Exhibitions', href: '/exhibitions' },
    { label: 'Learn', href: '/learn' },
    { label: 'Get Involved', href: '/get-involved' },
    { label: 'Artists', href: '/artists' },
    { label: 'About', href: '/about' },
  ],
  utility: [
    { label: 'Member Login', href: '/members', icon: 'user' },
    { label: 'Search', action: 'search', icon: 'search' },
    { label: 'Donate', href: '/donate', highlight: true, icon: 'heart' },
  ],
};

export const MEMBERSHIP_LEVELS = [
  {
    name: 'Individual',
    price: 40,
    benefits: [
      'Free admission for one',
      '10% discount in museum shop',
      'Member-only events',
      'Quarterly newsletter',
    ],
  },
  {
    name: 'Family',
    price: 65,
    benefits: [
      'Free admission for two adults and children',
      '10% discount in museum shop',
      'Member-only events',
      'Quarterly newsletter',
      'Early access to workshops',
    ],
  },
  {
    name: 'Patron',
    price: 150,
    benefits: [
      'All Family benefits',
      'Recognition in annual report',
      'Invitations to exhibition openings',
      'Behind-the-scenes tours',
      '15% discount in museum shop',
    ],
  },
  {
    name: 'Benefactor',
    price: 500,
    benefits: [
      'All Patron benefits',
      'Private curator tours',
      'Complimentary workshop enrollment',
      '20% discount in museum shop',
      'Recognition on donor wall',
    ],
  },
];

export const DONATION_AMOUNTS = [25, 50, 100, 250, 500, 1000];

export const EXHIBITION_CATEGORIES = [
  'Current',
  'Upcoming',
  'Past',
  'Virtual',
] as const;

export const PROGRAM_TYPES = [
  'Workshop',
  'Class',
  'Lecture',
  'Tour',
  'Family Program',
  'School Visit',
] as const;