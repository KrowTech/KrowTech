export type FilterCategory = 'all' | 'uiux' | 'web' | 'digital';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortCategory: string;
  category: string;
  tags: Exclude<FilterCategory, 'all'>[];
  primaryService: 'Web Development' | 'UI/UX Design' | 'Digital Solutions';
  year: string;
  format: string;
  image: string;
  alt: string;
  summary: string;
  overview: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  stack: string[];
  fallbackAccent: string;
}

export interface ServiceItem {
  number: string;
  title: 'Web Development' | 'UI/UX Design' | 'Digital Solutions';
  description: string;
  highlights: string[];
}

export interface TeamMember {
  number: string;
  name: string;
  initials: string;
  role: string;
  focus: string;
}

export const KROWTECH_EMAIL = 'hello@krowtech.id';

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com/krowtech.id' },
  { label: 'TikTok', href: 'https://tiktok.com/@krowtech.id' },
  { label: 'GitHub', href: 'https://github.com/krowtech' },
  { label: 'Email', href: `mailto:${KROWTECH_EMAIL}` },
] as const;

export const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'uiux', label: 'UI/UX Design' },
  { id: 'web', label: 'Web Development' },
  { id: 'digital', label: 'Digital Solutions' },
];

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'data-flow',
    index: '01',
    title: 'Data Flow',
    shortCategory: 'Dashboard UI',
    category: 'Dashboard & Digital Solutions',
    tags: ['digital', 'uiux'],
    primaryService: 'Digital Solutions',
    year: '2026',
    format: 'Concept Study',
    image: assetUrl('src/assets/images/proj_data_flow_1797913262286.jpg'),
    alt: 'Layered smoked glass panels with subtle indigo edge lighting representing structured data flows',
    summary: 'A calm operations dashboard designed to make dense metrics easy to scan.',
    overview:
      'An exploration into how teams monitor operational metrics without visual overload, built around layered dark surfaces, tabular numerals, and clear hierarchy.',
    challenge:
      'Traditional analytics interfaces stack bright charts and competing alerts on every screen, slowing down everyday decision making.',
    approach:
      'We reduced color to a single signal accent, organized views into progressive disclosure panels, and standardized spacing so key numbers stand out immediately.',
    deliverables: ['Interface architecture', 'Interactive view states', 'Component tokens', 'Responsive layout spec'],
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    fallbackAccent: 'from-[#16192c] via-[#0f1012] to-[#08090a]',
  },
  {
    id: 'noir-interiors',
    index: '02',
    title: 'Noir Interiors',
    shortCategory: 'UI/UX Design',
    category: 'Website Design & UI/UX',
    tags: ['uiux'],
    primaryService: 'UI/UX Design',
    year: '2026',
    format: 'Concept Study',
    image: assetUrl('src/assets/images/proj_noir_interiors_1797913262001.jpg'),
    alt: 'Minimalist dark living room with charred oak walls, linen sofa, and travertine table',
    summary: 'An editorial digital experience for a contemporary interior architecture studio.',
    overview:
      'A quiet showcase designed to let architectural photography breathe while guiding prospective residential and commercial clients directly to consultation booking.',
    challenge:
      'Interior portfolios often hide contact details behind sprawling galleries or slow full-screen animations that frustrate mobile visitors.',
    approach:
      'Paired generous dark-neutral framing with concise project briefs, fast progressive image loading, and a direct inquiry path from every case study.',
    deliverables: ['Visual direction', 'Editorial grid system', 'Case study template', 'Mobile navigation flow'],
    stack: ['Figma', 'React', 'CSS Grid'],
    fallbackAccent: 'from-[#221f1c] via-[#121110] to-[#08090a]',
  },
  {
    id: 'mono-objects',
    index: '03',
    title: 'Mono Objects',
    shortCategory: 'E-Commerce',
    category: 'E-Commerce & Web Development',
    tags: ['web'],
    primaryService: 'Web Development',
    year: '2026',
    format: 'Concept Study',
    image: assetUrl('src/assets/images/proj_mono_objects_1797913263354.jpg'),
    alt: 'Matte black ceramic vessel, brushed aluminum lamp, and smoked glass carafe on dark slate plinth',
    summary: 'A streamlined storefront built for tactile modern homeware and lighting.',
    overview:
      'A fast product catalog and checkout concept focusing on clear product photography, effortless variant selection, and crisp typographic pricing.',
    challenge:
      'Cluttered e-commerce templates bury material details and shipping timelines beneath promotional banners and distracting popups.',
    approach:
      'Stripped away unnecessary chrome in favor of disciplined product cards, scannable specification lists, and a calm single-column mobile checkout.',
    deliverables: ['Storefront frontend', 'Filterable catalog UI', 'Product detail architecture', 'Performance budget'],
    stack: ['React', 'Vite', 'Tailwind CSS'],
    fallbackAccent: 'from-[#1a1d21] via-[#101113] to-[#08090a]',
  },
  {
    id: 'studio-forma',
    index: '04',
    title: 'Studio Forma',
    shortCategory: 'Brand Website',
    category: 'Brand Website & UI Design',
    tags: ['uiux'],
    primaryService: 'UI/UX Design',
    year: '2026',
    format: 'Concept Study',
    image: assetUrl('src/assets/images/proj_studio_forma_1797913262931.jpg'),
    alt: 'Architectural design studio workspace at dusk overlooking city lights',
    summary: 'A digital identity and portfolio platform for an independent creative practice.',
    overview:
      'Designed to communicate clarity and craft immediately, giving small creative teams a structured home for selected work, capabilities, and inquiries.',
    challenge:
      'Small studios need a strong first impression that competes with larger agencies without heavy custom maintenance overhead.',
    approach:
      'Built a modular section system with calm dark typography, reusable case study blocks, and clear visual hierarchy from headline to contact form.',
    deliverables: ['Brand web system', 'Typography scale', 'Reusable page blocks', 'Interactive prototype'],
    stack: ['Design System', 'TypeScript', 'Tailwind CSS'],
    fallbackAccent: 'from-[#171c26] via-[#0f1012] to-[#08090a]',
  },
  {
    id: 'arcadia-group',
    index: '05',
    title: 'Arcadia Group',
    shortCategory: 'Corporate Web',
    category: 'Corporate Website & Development',
    tags: ['web'],
    primaryService: 'Web Development',
    year: '2026',
    format: 'Concept Study',
    image: assetUrl('src/assets/images/proj_arcadia_group_1797913262179.jpg'),
    alt: 'Minimalist corporate glass and steel headquarters architecture at blue hour twilight',
    summary: 'A structured corporate website built to communicate credibility and precision.',
    overview:
      'A multi-section company presence presenting business units, governance information, and leadership profiles with effortless readability across devices.',
    challenge:
      'Corporate sites frequently feel dated, overly dense, and slow to navigate for stakeholders seeking straightforward company information.',
    approach:
      'Introduced crisp architectural grid alignment, restrained contrast, clear navigation landmarks, and lightweight responsive markup.',
    deliverables: ['Frontend architecture', 'Accessible navigation', 'Information hierarchy', 'SEO metadata structure'],
    stack: ['HTML5', 'TypeScript', 'Tailwind CSS'],
    fallbackAccent: 'from-[#151f2e] via-[#0e1014] to-[#08090a]',
  },
  {
    id: 'future-form',
    index: '06',
    title: 'Future Form',
    shortCategory: 'Digital Experience',
    category: 'Digital Experience & Creative Tech',
    tags: ['digital'],
    primaryService: 'Digital Solutions',
    year: '2026',
    format: 'Concept Study',
    image: assetUrl('src/assets/images/proj_future_form_1797913263970.jpg'),
    alt: 'Sculptural matte dark obsidian and brushed titanium curved ribbons with subtle cool rim lighting',
    summary: 'An interactive web exploration blending restrained motion and technical craft.',
    overview:
      'A focused prototype demonstrating how compositor-only transitions, clean dark surfaces, and crisp layout rhythm elevate modern product storytelling.',
    challenge:
      'Experimental websites often sacrifice usability, frame rate, and reading comfort for heavy visual gimmicks.',
    approach:
      'Limited motion strictly to subtle transform and opacity curves respecting reduced-motion preferences while keeping primary copy immediately readable.',
    deliverables: ['Interactive prototype', 'Motion guidelines', 'Responsive staging', 'Accessibility audit'],
    stack: ['React', 'CSS Transforms', 'SVG'],
    fallbackAccent: 'from-[#1a1a2c] via-[#0f1014] to-[#08090a]',
  },
];

export const HERO_FEATURED_IDS = ['data-flow', 'noir-interiors', 'mono-objects', 'arcadia-group'] as const;

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Web Development',
    description:
      'Fast, responsive marketing websites and web applications engineered for clarity, accessibility, and reliable long-term maintenance.',
    highlights: [
      'Responsive layouts from mobile to wide desktop',
      'Clean semantic HTML & WCAG-conscious contrast',
      'Optimized imagery and lightweight asset bundles',
      'Straightforward code handoff ready to scale',
    ],
  },
  {
    number: '02',
    title: 'UI/UX Design',
    description:
      'Interfaces shaped around how visitors scan, understand, and act—replacing visual clutter with calm hierarchy and clear navigation.',
    highlights: [
      'Information architecture & user flow mapping',
      'Typography, spacing & surface systems',
      'Interactive prototypes before build starts',
    ],
  },
  {
    number: '03',
    title: 'Digital Solutions',
    description:
      'Custom web dashboards, internal tools, and tailored digital workflows designed around real day-to-day business operations.',
    highlights: [
      'Custom client portals & operations views',
      'Structured forms & validation workflows',
      'Integration-ready frontend architecture',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    detail: 'Align on goals, target visitors, and exact scope before designing.',
  },
  {
    step: '02',
    title: 'Design',
    detail: 'Establish hierarchy, layout rhythm, and interactive flows.',
  },
  {
    step: '03',
    title: 'Build',
    detail: 'Write clean, responsive, fast-loading code across screen sizes.',
  },
  {
    step: '04',
    title: 'Launch',
    detail: 'Test usability, polish micro-interactions, and hand over cleanly.',
  },
];

export const STUDIO_PRINCIPLES = [
  {
    title: 'Direct collaboration',
    description:
      'You work straight with the developers and creative building your product—no account-manager telephone games.',
  },
  {
    title: 'Restraint over noise',
    description:
      'Every section, border, and interaction earns its place so visitors stay focused on your message and action.',
  },
  {
    title: 'Built to stay fast',
    description:
      'Lightweight assets, semantic markup, and clean component structure keep your site responsive long after launch.',
  },
];

export const TEAM: TeamMember[] = [
  {
    number: '01',
    name: 'Muhammad Ade Sulaiman',
    initials: 'Ade',
    role: 'Co-Founder · Web Developer',
    focus: 'Frontend engineering, responsive systems & performance',
  },
  {
    number: '02',
    name: 'Niko Ardiansah Triwardana',
    initials: 'Niko',
    role: 'Co-Founder · Web Developer · Software Engineer',
    focus: 'UI engineering, full-stack web builds & digital workflows, System architecture and DevOps',
  },
  {
    number: '03',
    name: 'Farel',
    initials: 'Farel',
    role: 'Marketing · Content & Creative',
    focus: 'Brand messaging, visual direction & launch content',
  },
];
