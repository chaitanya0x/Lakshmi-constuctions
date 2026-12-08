export const STUDIO_INFO = {
  companyName: 'LAKSHMI ARCHITECTS & CONSTRUCTION',
  companyDisplayName: 'LAKSHMI Architects & Construction',
  owner: 'S. Tarak',
  ownerUpper: 'S. TARAK',
  profession: 'Civil Engineer | Freelance Architectural Designer',
  tagline: 'Designing Spaces and Building Dreams.',
  whatsappDisplay: '+91 8099082224',
  whatsappNumber: '918099082224',
  email: 'lakshmiconstructions@gmail.com',
  description:
    'LAKSHMI Architects & Construction transforms ideas into thoughtfully designed spaces. From detailed 2D floor plans and realistic 3D architectural visualizations to interior design, exterior elevations, and construction consultation, we provide creative and practical architectural solutions.',
} as const;

export type ServiceIconKey =
  | 'drafting-compass'
  | 'box'
  | 'armchair'
  | 'building-2'
  | 'layers'
  | 'file-spreadsheet'
  | 'hard-hat'
  | 'calculator';

export type TechnicalVisualKind = 'cad-plan' | 'bim-model' | 'working-drawing' | 'quantity-schedule';

export interface StudioService {
  number: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  image?: string;
  imageAlt?: string;
  technicalKind?: TechnicalVisualKind;
}

export const STUDIO_SERVICES: StudioService[] = [
  {
    number: '01',
    title: 'AutoCAD 2D Floor Plans',
    description:
      'Detailed 2D architectural floor plans designed with proper dimensions, spatial planning, and practical layouts.',
    icon: 'drafting-compass',
    technicalKind: 'cad-plan',
  },
  {
    number: '02',
    title: '3D Architectural Renders',
    description:
      'Realistic 3D architectural visualizations that help you experience your building design before construction.',
    icon: 'box',
    image: '/src/assets/images/service_3d_visualization_1796701753622.jpg',
    imageAlt: 'Photorealistic 3D architectural visualization render of a two-story courtyard residence at twilight',
  },
  {
    number: '03',
    title: 'Interior Design',
    description:
      'Thoughtfully designed interior spaces combining aesthetics, functionality, comfort, and modern design elements.',
    icon: 'armchair',
    image: '/src/assets/images/service_interior_luxury_1796701752185.jpg',
    imageAlt: 'Minimalist modern living room interior with travertine stone wall, walnut cabinetry, and natural light',
  },
  {
    number: '04',
    title: 'Exterior Elevation Design',
    description:
      'Beautiful and modern building elevations that give your property a distinctive architectural identity.',
    icon: 'building-2',
    image: '/src/assets/images/service_exterior_elevation_1796701752848.jpg',
    imageAlt: 'Contemporary building exterior elevation featuring vertical timber louvers, stone cladding, and bronze framing',
  },
  {
    number: '05',
    title: 'Revit BIM Modeling',
    description:
      'Intelligent 3D building information modeling for coordinated architectural visualization and design development.',
    icon: 'layers',
    technicalKind: 'bim-model',
  },
  {
    number: '06',
    title: 'Working Drawings',
    description:
      'Detailed architectural working drawings to support project planning and construction coordination.',
    icon: 'file-spreadsheet',
    technicalKind: 'working-drawing',
  },
  {
    number: '07',
    title: 'Construction Consultation',
    description:
      'Professional guidance and consultation to help clients understand design and construction-related requirements.',
    icon: 'hard-hat',
    image: '/src/assets/images/about_architect_studio_1796701752851.jpg',
    imageAlt: 'Architectural blueprints, scale model, and brass scale ruler on an engineering studio desk',
  },
  {
    number: '08',
    title: 'Quantity Estimation',
    description:
      'Quantity estimation and material calculations to help clients understand project requirements and plan effectively.',
    icon: 'calculator',
    technicalKind: 'quantity-schedule',
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Residential Architecture',
  'Modern Villas',
  'Interior Design',
  'Exterior Elevations',
  'Commercial Buildings',
  '3D Architectural Visualizations',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  studyType: string;
  summary: string;
  image: string;
  alt: string;
  featuredSpan?: 'wide' | 'standard';
}

// Replace image paths and studyType notes here when adding completed site photography.
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'cantilevered-limestone-residence',
    title: 'Cantilevered Travertine Residence',
    category: 'Residential Architecture',
    studyType: 'Architectural Design Concept',
    summary:
      'Open-plan multi-level residence organized around a reflecting water court, deep overhangs, and full-height glazing.',
    image: '/src/assets/images/hero_luxury_villa_1796701750691.jpg',
    alt: 'Modern cantilevered limestone and concrete residence beside a reflecting pool at golden hour',
    featuredSpan: 'wide',
  },
  {
    id: 'courtyard-twilight-villa',
    title: 'Courtyard Glass & Concrete Villa',
    category: 'Modern Villas',
    studyType: 'Concept Study',
    summary:
      'Two-story villa composition pairing board-formed concrete balconies with warm interior illumination and landscaped court.',
    image: '/src/assets/images/service_3d_visualization_1796701753622.jpg',
    alt: 'Two-story courtyard modern villa with cantilevered concrete balcony and infinity water feature',
  },
  {
    id: 'travertine-living-suite',
    title: 'Honed Travertine Living Pavilion',
    category: 'Interior Design',
    studyType: 'Interior Design Concept',
    summary:
      'Bespoke walnut millwork, indirect architectural cove lighting, and honed stone textures framed by garden glazing.',
    image: '/src/assets/images/service_interior_luxury_1796701752185.jpg',
    alt: 'Minimalist luxury living room interior with travertine wall and custom walnut storage',
  },
  {
    id: 'timber-louver-elevation',
    title: 'Timber Louver & Stone Facade',
    category: 'Exterior Elevations',
    studyType: 'Elevation Design Study',
    summary:
      'Vertical teak shading fins, bronze window mullions, and natural stone base designed for solar control and street presence.',
    image: '/src/assets/images/service_exterior_elevation_1796701752848.jpg',
    alt: 'Three-story contemporary facade with vertical teak timber louvers and natural stone cladding',
  },
  {
    id: 'atrium-commercial-hub',
    title: 'Double-Height Atrium Commercial Hub',
    category: 'Commercial Buildings',
    studyType: 'Commercial Facade Study',
    summary:
      'Sculptural architectural concrete fins flanking a luminous central glass atrium and stone entry plaza.',
    image: '/src/assets/images/portfolio_commercial_building_1796701752395.jpg',
    alt: 'Modern boutique commercial building facade with double-height glass atrium at dusk',
    featuredSpan: 'wide',
  },
  {
    id: 'studio-planning-visualization',
    title: 'Architectural Planning & Massing Study',
    category: '3D Architectural Visualizations',
    studyType: 'Visualization & Planning Study',
    summary:
      'Coordinated spatial zoning, physical massing models, and drafted floor plan documentation prepared prior to execution.',
    image: '/src/assets/images/about_architect_studio_1796701752851.jpg',
    alt: 'Architectural drafting table with detailed floor plans, brass scale ruler, and physical scale model',
  },
];

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
  icon: 'compass' | 'ruler' | 'scan-eye' | 'handshake';
}

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    number: '01',
    title: 'Creative Design Approach',
    description: 'Design solutions that balance visual appeal and practical requirements.',
    icon: 'compass',
  },
  {
    number: '02',
    title: 'Technical Understanding',
    description: 'Engineering knowledge combined with architectural design thinking.',
    icon: 'ruler',
  },
  {
    number: '03',
    title: 'Attention to Detail',
    description: 'Careful consideration of dimensions, layouts, and design elements.',
    icon: 'scan-eye',
  },
  {
    number: '04',
    title: 'Client-Focused Solutions',
    description: 'Designs developed around individual client requirements and preferences.',
    icon: 'handshake',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'STEP 01',
    title: 'DISCUSSION',
    description: "Understand the client's requirements, ideas, budget, and expectations.",
  },
  {
    step: 'STEP 02',
    title: 'PLANNING',
    description: 'Develop the initial concepts, layouts, and design direction.',
  },
  {
    step: 'STEP 03',
    title: 'DESIGN & VISUALIZATION',
    description: 'Prepare the required drawings, 3D renders, and architectural designs.',
  },
  {
    step: 'STEP 04',
    title: 'DELIVERY',
    description: 'Present the completed design deliverables and provide relevant consultation.',
  },
];
