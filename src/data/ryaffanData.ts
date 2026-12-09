export const BUSINESS_INFO = {
  name: 'RYAFFAN',
  tagline: 'BUILDING BETTER HOMES.',
  email: 'ryantm2012@gmail.com',
  whatsappDisplay: '0737448288',
  whatsappIntl: '2773744288',
  whatsappBaseUrl: 'https://wa.me/2773744288',
} as const;

export const SERVICE_OPTIONS = [
  'General home repairs',
  'Painting',
  'Plumbing',
  'Electrical work',
  'Renovations',
  'Construction',
  'Roofing',
  'Custom project',
  'Other',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const BUDGET_OPTIONS = [
  'Not sure yet',
  'Under R1,000',
  'R1,000–R5,000',
  'R5,000–R10,000',
  'R10,000–R25,000',
  'R25,000+',
] as const;

export const CONTACT_METHODS = ['Email', 'WhatsApp', 'Either is fine'] as const;

export interface ServiceCardItem {
  id: string;
  number: string;
  title: string;
  formValue: ServiceOption;
  summary: string;
  items: string[];
  iconName:
    | 'wrench'
    | 'paintbrush'
    | 'droplets'
    | 'zap'
    | 'hammer'
    | 'building'
    | 'home'
    | 'compass';
  scopeNote?: string;
}

export const SERVICES: ServiceCardItem[] = [
  {
    id: 'general-repairs',
    number: '01',
    title: 'General Home Repairs',
    formValue: 'General home repairs',
    summary:
      'Practical day-to-day repairs and upkeep to keep every room in your home functioning properly.',
    items: [
      'Broken household fixtures',
      'Damaged doors and handles',
      'Minor household repairs',
      'General maintenance',
      'Other household problems',
    ],
    iconName: 'wrench',
  },
  {
    id: 'painting',
    number: '02',
    title: 'Painting',
    formValue: 'Painting',
    summary:
      'Careful surface preparation and neat paint finishes to refresh interior living spaces and exterior walls.',
    items: [
      'Interior painting',
      'Exterior painting',
      'Wall preparation',
      'Repainting',
      'Residential painting projects',
    ],
    iconName: 'paintbrush',
  },
  {
    id: 'plumbing',
    number: '03',
    title: 'Plumbing',
    formValue: 'Plumbing',
    summary:
      'Support with everyday household plumbing issues, fixture maintenance, and leak troubleshooting.',
    items: [
      'Leaking taps',
      'Minor pipe repairs',
      'Plumbing maintenance',
      'General household plumbing issues',
    ],
    iconName: 'droplets',
    scopeNote:
      'Scope is assessed upfront; regulated plumbing work may require an appropriately qualified professional.',
  },
  {
    id: 'electrical',
    number: '04',
    title: 'Electrical Work',
    formValue: 'Electrical work',
    summary:
      'Assistance with residential lighting enquiries, general maintenance, and electrical repair requests.',
    items: [
      'General electrical maintenance',
      'Lighting-related issues',
      'Electrical installation and repair requests',
    ],
    iconName: 'zap',
    scopeNote:
      'Scope is assessed upfront; regulated electrical work may require an appropriately qualified professional.',
  },
  {
    id: 'renovations',
    number: '05',
    title: 'Renovations',
    formValue: 'Renovations',
    summary:
      'Thoughtful residential upgrades tailored to modernise individual rooms, kitchens, and bathrooms.',
    items: [
      'Room renovations',
      'Kitchen improvements',
      'Bathroom improvements',
      'General residential upgrades',
    ],
    iconName: 'hammer',
  },
  {
    id: 'construction',
    number: '06',
    title: 'Construction',
    formValue: 'Construction',
    summary:
      'Reliable assistance for residential building projects, property extensions, and structural enquiries.',
    items: [
      'General building projects',
      'Residential improvements',
      'Structural project enquiries',
      'Extensions and other construction work',
    ],
    iconName: 'building',
    scopeNote:
      'Scope is assessed upfront; regulated structural work may require an appropriately qualified professional.',
  },
  {
    id: 'roofing',
    number: '07',
    title: 'Roofing',
    formValue: 'Roofing',
    summary:
      'Prompt roof inspections, leak repairs, and ongoing maintenance to help protect your home from weather.',
    items: [
      'Roof maintenance',
      'Roof leak enquiries',
      'General roof repairs',
    ],
    iconName: 'home',
  },
  {
    id: 'custom-projects',
    number: '08',
    title: 'Custom Projects',
    formValue: 'Custom project',
    summary:
      'Tailored home improvement solutions for unique requests that fall outside standard categories.',
    items: [
      'Bespoke household improvements',
      'Combined repair & upgrade packages',
      'Custom residential build ideas',
    ],
    iconName: 'compass',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  filterGroup: 'Painting' | 'Renovations & Construction' | 'Bathrooms & Plumbing' | 'Roofing & Repairs';
  relatedService: ServiceOption;
  image: string;
  alt: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'interior-painting',
    title: 'Interior Painting & Wall Finishes',
    category: 'Interior Painting',
    filterGroup: 'Painting',
    relatedService: 'Painting',
    image: '/src/assets/images/gallery_painting_1796720209029.jpg',
    alt: 'Illustrative example of a freshly painted modern living room with crisp white trim and a deep navy feature wall',
    caption:
      'Illustrative example showing clean wall preparation, sharp trim lines, and smooth satin interior finishes.',
  },
  {
    id: 'home-renovations',
    title: 'Kitchen & Living Space Renovations',
    category: 'Home Renovations',
    filterGroup: 'Renovations & Construction',
    relatedService: 'Renovations',
    image: '/src/assets/images/gallery_renovation_1796720208827.jpg',
    alt: 'Illustrative example of a bright modern kitchen renovation with cabinetry, stone island, and hardwood flooring',
    caption:
      'Illustrative example of an open-plan kitchen and living upgrade featuring custom cabinetry and clean finishes.',
  },
  {
    id: 'bathroom-improvements',
    title: 'Bathroom Improvements & Fixtures',
    category: 'Bathroom Improvements',
    filterGroup: 'Bathrooms & Plumbing',
    relatedService: 'Plumbing',
    image: '/src/assets/images/gallery_bathroom_1796720210406.jpg',
    alt: 'Illustrative example of a modern renovated bathroom with porcelain tiles, glass shower, and brass taps',
    caption:
      'Illustrative example of modern tiling, vanity installation, and neat residential bathroom fixture upgrades.',
  },
  {
    id: 'construction-projects',
    title: 'Residential Construction & Extensions',
    category: 'Construction Projects',
    filterGroup: 'Renovations & Construction',
    relatedService: 'Construction',
    image: '/src/assets/images/hero_construction_1796720208284.jpg',
    alt: 'Illustrative example of residential home extension construction with timber framing and brickwork',
    caption:
      'Illustrative example of residential building work, timber framing, and home extension construction.',
  },
  {
    id: 'roofing-maintenance',
    title: 'Roofing & Exterior Maintenance',
    category: 'Roofing & Exterior Painting',
    filterGroup: 'Roofing & Repairs',
    relatedService: 'Roofing',
    image: '/src/assets/images/gallery_roofing_exterior_1796720209726.jpg',
    alt: 'Illustrative example of a house with restored slate roof tiles and freshly painted exterior facade',
    caption:
      'Illustrative example combining weatherproof exterior painting, fascia care, and pitched roof maintenance.',
  },
  {
    id: 'general-home-repairs',
    title: 'Carpentry, Doors & General Repairs',
    category: 'General Home Repairs',
    filterGroup: 'Roofing & Repairs',
    relatedService: 'General home repairs',
    image: '/src/assets/images/about_craftsmanship_1796720208854.jpg',
    alt: 'Illustrative example of interior door frame fitting and household joinery repair',
    caption:
      'Illustrative example of careful door alignment, interior trim fitting, and reliable household repairs.',
  },
];

export interface DemoTestimonial {
  id: string;
  initials: string;
  name: string;
  service: string;
  quote: string;
}

export const DEMO_TESTIMONIALS: DemoTestimonial[] = [
  {
    id: 'demo-1',
    initials: 'JM',
    name: 'James M.',
    service: 'Home Repairs',
    quote:
      'RYAFFAN made the whole process easy. I needed help with a few household repairs, and the communication was excellent. Everything was clearly explained, and the experience was professional.',
  },
  {
    id: 'demo-2',
    initials: 'SK',
    name: 'Sarah K.',
    service: 'Interior Painting',
    quote:
      'I wanted to refresh a few rooms in my home and needed assistance with the project. RYAFFAN provided a simple way to explain what I needed and request a quotation. Great communication!',
  },
  {
    id: 'demo-3',
    initials: 'MT',
    name: 'Michael T.',
    service: 'Home Renovations',
    quote:
      'I was looking for help with improving my home and appreciated how straightforward the quotation process was. The team was helpful and professional throughout the enquiry.',
  },
];
