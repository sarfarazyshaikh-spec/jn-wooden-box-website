export const SITE_URL = 'https://jnwoodenbox.com';

export const BUSINESS = {
  name: 'J N Wooden Box',
  tagline: 'Industrial Wooden Box Manufacturer in Mumbai',
  established: 2008,
  businessType: 'Industrial Wooden Box Manufacturer',
  addressLine1: 'Gala No. 1, Munshi Compound, Behind Old Delhi Darbar Hotel',
  addressLine2: 'AG Nagar, MIDC, Mira Road East',
  city: 'Mira Road East',
  region: 'Maharashtra',
  postalCode: '401107',
  country: 'India',
  countryCode: 'IN',
  fullAddress:
    'Gala No. 1, Munshi Compound, Behind Old Delhi Darbar Hotel, AG Nagar, MIDC, Mira Road East, Maharashtra 401107, India',
  primaryPhoneDisplay: '+91 82684 70409',
  primaryPhoneHref: 'tel:+918268470409',
  primaryPhoneRaw: '+918268470409',
  altPhoneDisplay: '+91 72089 69954',
  altPhoneHref: 'tel:+917208966954',
  altPhoneRaw: '+917208969954',
  whatsappNumber: '918268470409',
  defaultWhatsAppMessage:
    'Hello J N Wooden Box, I am interested in your industrial wooden packing boxes. Please share details and a quotation.',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Gala+No.+1,+Munshi+Compound,+Behind+Old+Delhi+Darbar+Hotel,+AG+Nagar,+MIDC,+Mira+Road+East,+Maharashtra+401107',
} as const;

export function buildWhatsAppUrl(message: string = BUSINESS.defaultWhatsAppMessage): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroWarehouse: '/src/assets/images/hero_industrial_boxes_1798179696361.jpg',
  machineryBox: '/src/assets/images/machinery_packing_box_1798179697029.jpg',
  plywoodBox: '/src/assets/images/plywood_packing_box_1798179696881.jpg',
  heavyCrate: '/src/assets/images/heavy_duty_crate_1798179698247.jpg',
  woodenPallets: '/src/assets/images/wooden_pallets_stack_1798179694323.jpg',
  workshop: '/src/assets/images/export_packing_workshop_1798179696998.jpg',
  customBox: '/src/assets/images/custom_wooden_box_build_1798180125130.jpg',
  woodenCrate: '/src/assets/images/industrial_wooden_crate_1798180127012.jpg',
  exportBoxes: '/src/assets/images/export_shipping_boxes_1798180127332.jpg',
  industrialPallets: '/src/assets/images/industrial_wooden_pallets_1798180128176.jpg',
} as const;

export const SERVICE_AREAS = [
  'Mira Road MIDC',
  'Bhayandar',
  'Vasai East',
  'Waliv',
  'Sativali',
  'Virar',
  'Palghar',
  'Boisar MIDC',
  'Dahisar',
  'Borivali',
  'Kandivali',
  'Goregaon',
  'Andheri MIDC',
  'Marol & Saki Naka',
  'Ghatkopar & Vikhroli',
  'Bhandup & Mulund',
  'Chembur',
  'Thane Wagle Estate',
  'Bhiwandi',
  'Dombivli MIDC',
  'Ambernath MIDC',
  'TTC Industrial Area',
  'Airoli & Rabale',
  'Mahape & Pawne',
  'Turbhe & Vashi',
  'Taloja MIDC',
  'Kalamboli & Panvel',
  'Navi Mumbai',
  'Mumbai',
] as const;

export interface IndustrialServiceZone {
  region: string;
  areas: string[];
}

export const INDUSTRIAL_SERVICE_ZONES: IndustrialServiceZone[] = [
  {
    region: 'Mira-Bhayandar & Vasai-Virar Belt',
    areas: [
      'Mira Road East (MIDC)',
      'Bhayandar East & West',
      'Vasai East Industrial Estates',
      'Waliv',
      'Sativali',
      'Gokhivare',
      'Navghar',
      'Nallasopara East',
      'Virar East',
      'Palghar & Boisar MIDC',
    ],
  },
  {
    region: 'Western Mumbai Suburbs',
    areas: [
      'Dahisar',
      'Borivali',
      'Kandivali (Charkop & Akurli)',
      'Malad',
      'Goregaon',
      'Jogeshwari',
      'Andheri East (MIDC, Marol, SEEPZ)',
      'Saki Naka',
      'Vile Parle & Santacruz',
    ],
  },
  {
    region: 'Central & South Mumbai',
    areas: [
      'Kurla',
      'Ghatkopar',
      'Vikhroli',
      'Kanjurmarg',
      'Bhandup',
      'Mulund',
      'Powai',
      'Chembur',
      'Wadala & Sewri',
      'Lower Parel',
    ],
  },
  {
    region: 'Thane, Kalyan & Bhiwandi',
    areas: [
      'Wagle Estate MIDC (Thane)',
      'Ghodbunder Road',
      'Kalwa & Mumbra',
      'Bhiwandi Logistics & Industrial Parks',
      'Kalyan',
      'Dombivli MIDC',
      'Ambernath MIDC',
      'Badlapur MIDC',
    ],
  },
  {
    region: 'Navi Mumbai & Raigad Corridor',
    areas: [
      'TTC Industrial Area',
      'Airoli & Rabale',
      'Mahape & Pawne',
      'Turbhe & Shiravane',
      'Kopar Khairane & Vashi',
      'Taloja MIDC',
      'Kalamboli',
      'Panvel',
      'Nhava Sheva (JNPT) Corridor',
    ],
  },
];

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: BUSINESS.name,
    description:
      'Industrial wooden box manufacturer in Mira Road East, Mumbai specializing in custom wooden packing boxes, plywood boxes, heavy-duty crates, machinery packing boxes, and wooden pallets since 2008.',
    url: SITE_URL,
    image: `${SITE_URL}/og-share.jpg`,
    telephone: BUSINESS.primaryPhoneRaw,
    foundingDate: '2008',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${BUSINESS.addressLine1}, ${BUSINESS.addressLine2}`,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.countryCode,
    },
    areaServed: SERVICE_AREAS.map((area) => ({
      '@type': 'AdministrativeArea',
      name: area,
    })),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS.primaryPhoneRaw,
        contactType: 'sales',
        areaServed: 'IN',
      },
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS.altPhoneRaw,
        contactType: 'customer support',
        areaServed: 'IN',
      },
    ],
  };
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    image: `${SITE_URL}/og-share.jpg`,
    foundingDate: '2008',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${BUSINESS.addressLine1}, ${BUSINESS.addressLine2}`,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.countryCode,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS.primaryPhoneRaw,
        contactType: 'sales',
        areaServed: 'IN',
      },
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS.altPhoneRaw,
        contactType: 'customer support',
        areaServed: 'IN',
      },
    ],
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: BUSINESS.name,
    url: SITE_URL,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
