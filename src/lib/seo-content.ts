export const SEO_BASE_URL = 'https://abpinteriors.in';
export const DEFAULT_DESCRIPTION = 'ABP Interiors provides interior construction, turnkey execution, plywood, laminates and hardware in Ahmedabad, Gujarat.';

export function normalizePublicPath(path: string): string {
  const match = path.match(/^([^?#]*)([\s\S]*)$/);
  const pathname = match?.[1] || '/';
  const suffix = match?.[2] || '';
  if (pathname === '/') return `/${suffix}`;
  return `${pathname.replace(/\/+$/, '')}/${suffix}`;
}

export function withBrandTitle(title: string): string {
  const suffix = ' | ABP Interiors';
  const base = title.trim().replace(/\s*\|\s*ABP\s+Interiors?\s*$/i, '').slice(0, 60 - suffix.length).trimEnd();
  return `${base || 'Interior services'}${suffix}`;
}

export const publicPageSeo = [
  { path: '/', title: 'Interior Construction in Ahmedabad | ABP Interiors', description: DEFAULT_DESCRIPTION },
  { path: '/services', title: 'Plywood & Interior Services | ABP Interiors', description: 'Explore interior construction, turnkey execution, plywood, laminates, MDF and hardware services from ABP Interiors in Ahmedabad.' },
  { path: '/projects', title: 'Interior Projects in Ahmedabad | ABP Interiors', description: 'Explore ABP Interiors’ residential and commercial interior construction portfolio in Ahmedabad. View project scope, details and images.' },
  { path: '/about', title: 'About | ABP Interiors', description: 'Learn about ABP Interiors, an Ahmedabad interior construction and materials business with more than 20 years of industry experience.' },
  { path: '/contact', title: 'Contact | ABP Interiors', description: 'Contact ABP Interiors in Ahmedabad about residential and commercial interior construction, turnkey execution, plywood and hardware.' },
  { path: '/blog', title: 'Interior Insights | ABP Interiors', description: 'Read articles and practical insights about interior construction, materials and projects from ABP Interiors in Ahmedabad.' },
];

export const serviceSeoPages = [
  {
    path: '/interior-construction-ahmedabad',
    title: 'Turnkey Construction in Ahmedabad | ABP Interiors',
    h1: 'Interior Construction in Ahmedabad',
    category: 'Interior construction',
    description: 'Interior construction and turnkey execution for residential, commercial, hospitality, restaurant, office and retail spaces in Ahmedabad.',
    paragraphs: [
      'ABP Interiors provides interior construction and turnkey execution in Ahmedabad for residential and commercial clients. The work covers a range of project types, including homes, hotels, restaurants and cafés, offices, showrooms and retail spaces.',
      'Discuss your project scope, space and material requirements with the team to understand the next steps for your interior construction work.',
    ],
    related: ['residential-interior-construction', 'commercial-interior-construction', 'hotel-interior-construction', 'restaurant-interior-construction', 'corporate-office-interior-construction', 'showroom-retail-interior-construction'],
  },
  {
    path: '/residential-interior-construction',
    title: 'Residential Interiors in Ahmedabad | ABP Interiors',
    h1: 'Residential Interior Construction',
    category: 'Residential interiors',
    description: 'Residential interior construction and turnkey execution for homes in Ahmedabad, with plywood, laminates and hardware supply available.',
    paragraphs: [
      'ABP Interiors undertakes residential interior construction in Ahmedabad. Homeowners can discuss their layout, required work and material choices with the team before the project begins.',
      'Plywood, laminates, MDF and related hardware are also part of the business’s interior materials supply.',
    ],
    related: ['interior-construction-ahmedabad', 'plywood-hardware-ahmedabad'],
  },
  {
    path: '/commercial-interior-construction',
    title: 'Commercial Interiors in Ahmedabad | ABP Interiors',
    h1: 'Commercial Interior Construction',
    category: 'Commercial interiors',
    description: 'Commercial interior construction and turnkey execution in Ahmedabad for offices, hotels, restaurants, cafés, showrooms and retail spaces.',
    paragraphs: [
      'ABP Interiors provides commercial interior construction and turnkey execution in Ahmedabad. The business works across corporate offices, hotels, restaurants and cafés, showrooms and other retail spaces.',
      'Share the type of space and project requirements to discuss the construction scope and interior materials needed.',
    ],
    related: ['corporate-office-interior-construction', 'hotel-interior-construction', 'restaurant-interior-construction', 'showroom-retail-interior-construction'],
  },
  {
    path: '/hotel-interior-construction',
    title: 'Hotel Interiors in Ahmedabad | ABP Interiors',
    h1: 'Hotel Interior Construction',
    category: 'Hospitality interiors',
    description: 'Interior construction and turnkey execution for hotel projects in Ahmedabad, supported by interior materials including plywood, laminates and hardware.',
    paragraphs: [
      'ABP Interiors undertakes hotel interior construction in Ahmedabad. Project owners can discuss the spaces involved, construction scope and materials required for their hotel project.',
      'The business also supplies plywood, laminates, MDF and related hardware for interior work.',
    ],
    related: ['commercial-interior-construction', 'restaurant-interior-construction'],
  },
  {
    path: '/restaurant-interior-construction',
    title: 'Restaurant Interiors in Ahmedabad | ABP Interiors',
    h1: 'Restaurant & Café Interior Construction',
    category: 'Restaurant and café interiors',
    description: 'Interior construction and turnkey execution for restaurants and cafés in Ahmedabad, with plywood, laminates and hardware supply.',
    paragraphs: [
      'ABP Interiors provides restaurant and café interior construction in Ahmedabad. Discuss the intended space, project scope and material requirements with the team.',
      'Plywood, laminates, MDF and related hardware are among the interior materials the business supplies.',
    ],
    related: ['commercial-interior-construction', 'hotel-interior-construction', 'plywood-hardware-ahmedabad'],
  },
  {
    path: '/corporate-office-interior-construction',
    title: 'Office Interiors in Ahmedabad | ABP Interiors',
    h1: 'Corporate Office Interior Construction',
    category: 'Corporate office interiors',
    description: 'Corporate office interior construction and turnkey execution in Ahmedabad, with interior materials including plywood, laminates and hardware.',
    paragraphs: [
      'ABP Interiors undertakes corporate office interior construction in Ahmedabad. The team can discuss the office project scope and the materials required for the work.',
      'The business also supplies plywood, laminates, MDF and related hardware for interior projects.',
    ],
    related: ['commercial-interior-construction', 'interior-construction-ahmedabad'],
  },
  {
    path: '/showroom-retail-interior-construction',
    title: 'Retail Interiors in Ahmedabad | ABP Interiors',
    h1: 'Showroom & Retail Interior Construction',
    category: 'Showroom and retail interiors',
    description: 'Showroom and retail interior construction with turnkey execution in Ahmedabad, alongside plywood, laminates, MDF and hardware supply.',
    paragraphs: [
      'ABP Interiors provides showroom and retail interior construction in Ahmedabad. Retail businesses can discuss their space, project requirements and construction scope with the team.',
      'Interior materials supplied by the business include plywood, laminates, MDF and related hardware.',
    ],
    related: ['commercial-interior-construction', 'plywood-hardware-ahmedabad'],
  },
  {
    path: '/plywood-hardware-ahmedabad',
    title: 'Plywood & Hardware in Ahmedabad | ABP Interiors',
    h1: 'Plywood & Hardware Supplier in Ahmedabad',
    category: 'Interior materials',
    description: 'Plywood, laminates, MDF and related hardware supply in Ahmedabad from ABP Interiors for interior construction and furnishing requirements.',
    paragraphs: [
      'ABP Interiors supplies plywood, laminates, MDF and related hardware in Ahmedabad. These interior materials support residential and commercial construction and furnishing requirements.',
      'Contact the team to discuss the materials required for your project.',
    ],
    related: ['interior-construction-ahmedabad', 'residential-interior-construction', 'commercial-interior-construction'],
  },
  {
    path: '/modular-interior-solutions',
    title: 'Modular Interiors in Ahmedabad | ABP Interiors',
    h1: 'Modular Interior Solutions',
    category: 'Modular interiors',
    description: 'Discuss modular furniture and interior solutions for your home or office in Ahmedabad with ABP Interiors.',
    paragraphs: ['ABP Interiors lists modular furniture and interior solutions for homes and offices in Ahmedabad.', 'Discuss your space, requirements, and materials with the team to decide what your project needs.'],
    related: ['interior-construction-ahmedabad', 'residential-interior-construction'],
  },
  {
    path: '/interior-design-services',
    title: 'Interior Design in Ahmedabad | ABP Interiors',
    h1: 'Interior Design Services in Ahmedabad',
    category: 'Interior design',
    description: 'Discuss interior design requirements, project scope and material choices with ABP Interiors in Ahmedabad.',
    paragraphs: ['Discuss your interior design needs, space, and project scope with ABP Interiors.', 'Plywood, laminates, MDF, and related hardware are among the interior materials the business supplies.'],
    related: ['interior-construction-ahmedabad', 'residential-interior-construction'],
  },
  {
    path: '/architectural-planning',
    title: 'Architectural Planning | ABP Interiors',
    h1: 'Architectural Planning',
    category: 'Architectural planning',
    description: 'Discuss architectural planning needs for residential and commercial interior projects in Ahmedabad with ABP Interiors.',
    paragraphs: ['Discuss architectural planning needs for residential and commercial interiors, including space requirements and project scope.', 'Plywood, laminates, MDF, and related hardware are among the interior materials the business supplies.'],
    related: ['interior-construction-ahmedabad', 'commercial-interior-construction'],
  },
  {
    path: '/project-management',
    title: 'Interior Project Management | ABP Interiors',
    h1: 'Interior Project Management',
    category: 'Project management',
    description: 'Discuss interior project coordination, requirements and site supervision with ABP Interiors in Ahmedabad.',
    paragraphs: ['Discuss interior project requirements, coordination, and site supervision needs with ABP Interiors.', 'Plywood, laminates, MDF, and related hardware are among the interior materials the business supplies.'],
    related: ['interior-construction-ahmedabad', 'commercial-interior-construction'],
  },
];

export function createBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SEO_BASE_URL}${normalizePublicPath(item.path)}`,
    })),
  };
}