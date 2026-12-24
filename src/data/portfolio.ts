export type ProjectCategory = 'IT' | 'EN' | 'DEEN' | 'Independent';

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  subcategory: string;
  title: string;
  shortDescription: string;
  fullStory: string;
  image: string;
  imageFit?: 'cover' | 'contain';
  year: string;
  tools: string[];
  deliverables: string;
  ctaLabel: string;
  ctaStyle?: 'gold-folder' | 'link';
  role: string;
  externalUrl?: string;
}

export interface ArcArchiveItem {
  code: string;
  title: string;
  month: string;
  url: string;
}

export interface EnglishVlogItem {
  unit: string;
  size: string;
  highlighted?: boolean;
  url: string;
}

export interface RoadmapPhase {
  code: string;
  title: string;
  range: string;
  output: string;
  outcome: string;
  highlighted?: boolean;
  url?: string;
}

export interface EducationLevel {
  id: 'elementary' | 'junior' | 'senior';
  level: string;
  school: string;
  logo: string;
  photo: string;
  caption: string;
  period: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  proficiency: number;
  tools: string[];
  description: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  type: 'email' | 'whatsapp' | 'instagram';
}

export const DRIVE_ROOT_URL =
  'https://drive.google.com/drive/folders/1l27utMA2xIAwGdmFVdY3gDlu4SK_AFZ8?usp=drive_link';

export const DRIVE_SECONDARY_URL =
  'https://drive.google.com/drive/folders/1URl6a5gIO4juEkUxfb3h8VjQ2QTA7mSh?usp=drive_link';

export const PORTFOLIO_ASSETS = {
  originalPhoto: '/assets/original/img_8_900x1600_obj1214.jpg',
  qinTransform: '/assets/aistudio/images_5ab1b76c.jpg',
  personalLogo: '/assets/original/personal_logo.png',
  hsiLogo: '/assets/original/hsi_logo.png',
  aiCertificate: '/assets/original/img_0_1479x677_obj1180.jpg',
  arcProof: '/assets/aistudio/pake_foto_ini_563d07ca.jpg',
};

export const MARQUEE_TOOL_IMAGES = [
  { name: 'Figma', src: '/assets/original/tool_2.png' },
  { name: 'Canva', src: '/assets/original/tool_0.png' },
  { name: 'Pinterest', src: '/assets/original/tool_1.png' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'arc-01-16',
    category: 'IT',
    subcategory: 'ARC 01–16 Archive',
    title: 'ARC 01–16',
    shortDescription:
      'Collection of IT assignments and structured learning documentation from ARC 01 to ARC 16 on Google Drive.',
    fullStory:
      'An organized repository spanning ARC 01 through ARC 16, keeping every learning module, design file, and project document cleanly indexed across local storage and Google Drive for easy review and portfolio assembly.',
    image: '/assets/aistudio/pake_foto_ini_563d07ca.jpg',
    imageFit: 'contain',
    year: '2026',
    tools: ['Google Drive', 'File Architecture', 'Documentation'],
    deliverables: 'Cloud Archive · 16 Structured Folders',
    ctaLabel: 'Learn more',
    ctaStyle: 'gold-folder',
    role: 'Archive Organizer',
    externalUrl: DRIVE_ROOT_URL,
  },
  {
    id: 'bikin-poster-rapi',
    category: 'IT',
    subcategory: 'E-book',
    title: 'Neat Poster Design in Canva',
    shortDescription:
      'A practical guide to creating neat, clean, and visually engaging posters using Canva for fellow students.',
    fullStory:
      'Written as a concise, beginner-friendly handbook for students, this e-book breaks down core layout rules, typographic hierarchy, margin proportions, and color balance so every Canva poster looks structured, legible, and purposeful without complex software.',
    image: '/assets/original/img_7_358x481_obj1210.jpg',
    imageFit: 'contain',
    year: '2026',
    tools: ['Canva', 'Typography Grid', 'Editorial Layout'],
    deliverables: 'Digital E-Book · Design Guide PDF',
    ctaLabel: 'View details',
    ctaStyle: 'link',
    role: 'Author & Layout Designer',
  },
  {
    id: 'syarah-ilmiyah-aqidatuna',
    category: 'DEEN',
    subcategory: 'Article',
    title: 'Syarah Ilmiyah Aqidatuna',
    shortDescription:
      'An article about aqidah, faith, Islam, ihsan, and the pillars of faith — study notes with Ustadz Dr. Sufyan bin Fuad Baswedan.',
    fullStory:
      'A classic parchment-styled article cover summarizing scholarly study notes on Syarah Aqidatuna delivered by Ustadz Dr. Sufyan bin Fuad Baswedan, highlighting the core principles of aqidah, iman, Islam, ihsan, and the pillars of faith.',
    image: '/assets/aistudio/Screenshot_2026-12-22_133316_16ddf23c.jpg',
    imageFit: 'cover',
    year: '2026',
    tools: ['Canva', 'Editorial Design', 'Typography'],
    deliverables: 'Study Article · Publication Cover',
    ctaLabel: 'View details',
    ctaStyle: 'link',
    role: 'Author & Cover Designer',
  },
  {
    id: 'ummu-sendy-laundry',
    category: 'Independent',
    subcategory: 'Web Design',
    title: 'Ummu Sendy Laundry',
    shortDescription:
      'Independent website layout and wireframe concept designed for a clean, easy-to-navigate local laundry brand.',
    fullStory:
      'A full desktop and mobile wireframe exploration for Ummu Sendy Laundry, organizing hero branding, image gallery, unique value proposition, customer testimonials, and location details into a clear visual flow.',
    image: '/assets/aistudio/mandiri_2_396be5b0.jpg',
    imageFit: 'contain',
    year: '2026',
    tools: ['Figma', 'Wireframing', 'Responsive Layout'],
    deliverables: 'Desktop & Mobile Wireframe Layout',
    ctaLabel: 'View details',
    ctaStyle: 'link',
    role: 'UI/UX Concept Designer',
  },
];

export const ARC_ITEMS: ArcArchiveItem[] = [
  { code: 'ARC 05', title: 'Digital Product', month: 'September', url: DRIVE_ROOT_URL },
  { code: 'ARC 06', title: 'Digital Product', month: 'September', url: DRIVE_ROOT_URL },
  { code: 'ARC 07', title: 'Digital Product', month: 'September', url: DRIVE_ROOT_URL },
  { code: 'ARC 08', title: 'Digital Product', month: 'September', url: DRIVE_ROOT_URL },
  { code: 'ARC 09', title: 'Brand Design', month: 'October', url: DRIVE_ROOT_URL },
  { code: 'ARC 10', title: 'Brand Design', month: 'October', url: DRIVE_ROOT_URL },
  { code: 'ARC 11', title: 'Brand Design', month: 'October', url: DRIVE_ROOT_URL },
  { code: 'ARC 12', title: 'Brand Design', month: 'October', url: DRIVE_ROOT_URL },
  { code: 'ARC 13', title: 'UI/UX Design', month: 'November', url: DRIVE_ROOT_URL },
  { code: 'ARC 14', title: 'UI/UX Design', month: 'November', url: DRIVE_ROOT_URL },
  { code: 'ARC 15', title: 'UI/UX Design', month: 'November', url: DRIVE_ROOT_URL },
  { code: 'ARC 16', title: 'UI/UX Design', month: 'November', url: DRIVE_ROOT_URL },
];

export const ENGLISH_VLOGS: EnglishVlogItem[] = [
  { unit: 'Unit 1', size: '19.8 MB', url: DRIVE_SECONDARY_URL },
  { unit: 'Unit 2', size: '478.7 MB', url: DRIVE_SECONDARY_URL },
  { unit: 'Unit 3', size: '478.7 MB', url: DRIVE_SECONDARY_URL },
  { unit: 'Unit 4', size: '628.5 MB', url: DRIVE_SECONDARY_URL },
  { unit: 'Unit 5', size: '378.5 MB', url: DRIVE_SECONDARY_URL },
  { unit: 'Unit 6', size: '36 MB', url: DRIVE_SECONDARY_URL },
  { unit: 'Unit 7', size: '429 MB', url: DRIVE_SECONDARY_URL },
  { unit: 'UTS Vlog', size: '42.7 MB', highlighted: true, url: DRIVE_SECONDARY_URL },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    code: 'P01',
    title: 'Digital Fluency',
    range: 'ARC01–04 · August',
    output: 'Learned how to study effectively, organize folders, and keep files synchronized.',
    outcome: 'Understood computer & PC components, operating systems, and everyday troubleshooting.',
    url: DRIVE_ROOT_URL,
  },
  {
    code: 'P02',
    title: 'Digital Product',
    range: 'ARC05–08 · September',
    output: 'Created an online sales plan and published my very first e-book in Canva.',
    outcome: 'Mastered communication and product thinking to turn ideas into useful digital products.',
    highlighted: true,
    url: DRIVE_ROOT_URL,
  },
  {
    code: 'P03',
    title: 'Brand Design',
    range: 'ARC09–12 · October',
    output: 'Built a cohesive visual identity anchored by a personal logo.',
    outcome: 'Helped audiences recognize my message clearly through a memorable, authentic mark.',
    url: DRIVE_ROOT_URL,
  },
  {
    code: 'P04',
    title: 'UI/UX Design',
    range: 'ARC13–16 · November',
    output: 'Designed an AI-assisted portfolio website and mapped its wireframe structure in Figma.',
    outcome: 'Learned web user flows, connected button-to-button navigation, and iterated with real proof.',
    url: DRIVE_ROOT_URL,
  },
  {
    code: 'P05',
    title: 'Final Capstone',
    range: 'ARC17 · December',
    output: 'Built and refined the live web portfolio, summarizing and connecting every phase.',
    outcome: 'Demonstrated the full journey from foundation to a polished digital showcase.',
  },
];

export const EDUCATION_LEVELS: EducationLevel[] = [
  {
    id: 'elementary',
    level: 'Elementary',
    school: 'SDIT IBNU KATSIR',
    logo: '/assets/aistudio/ibk_e829ea44.jpg',
    photo: '/assets/aistudio/ibk2_5f0016bf.jpg',
    caption: 'Student assembly and activities at SDIT IBNU KATSIR',
    period: 'Graduated Elementary School',
    description:
      'Built strong character, Quranic values, curiosity, and teamwork habits during my foundational years at SDIT Ibnu Katsir.',
  },
  {
    id: 'junior',
    level: 'Junior High',
    school: 'Lentera Sunnah Madani',
    logo: '/assets/education/smp_logo.jpg',
    photo: '/assets/education/smp_moment.jpg',
    caption: 'Brotherhood and outdoor outing at Lentera Sunnah Madani',
    period: 'Graduated Junior High School',
    description:
      'Deepened independence, friendship, and Islamic values while discovering a growing interest in digital creativity and design.',
  },
  {
    id: 'senior',
    level: 'Senior High',
    school: 'HSI Boarding School',
    logo: '/assets/original/hsi_logo.png',
    photo: '/assets/education/sma_moment.jpg',
    caption: 'Student life and community activity at HSI Boarding School',
    period: 'Currently Studying · Grade X · 2026',
    description:
      'Developing skills in graphic design, UI/UX, branding, and web creation — combining discipline, creativity, and continuous learning.',
  },
];

export const KNOWLEDGE_HIGHLIGHTS = [
  'Hardware, OS, and computer workflow from input to output',
  'Visual communication and product thinking',
  'Aqidah: faith (iman), Islam, ihsan, and the pillars of faith',
  'English practice through vlogs across every unit',
];

export const SKILL_HIGHLIGHTS = [
  'Writing articles',
  'Designing posters',
  'Creating e-books',
  'Recording and editing vlogs',
  'Organizing study folders locally and on Google Drive',
];

export const JOURNEY_PARAGRAPHS = [
  'My journey into design began when I joined HSI, where my interest in visual creativity, colors, and design started to grow.',
  'Over time, I realized that design is more than just aesthetics. It is a way to communicate ideas, build identities, and create meaningful visual experiences.',
  'Through personal projects, school assignments, and learning experiences, I continue to explore graphic design, UI/UX, branding, and visual identity.',
  'One of my projects is the e-book Neat Poster Design in Canva, where I learned to organize information and combine visuals with simple explanations to make design easier to understand.',
  'I believe design is a journey of learning, experimenting, and turning ideas into something meaningful.',
];

export const IMPERIAL_METRICS = [
  { label: 'Featured Works', value: '04', detail: 'Curated Releases' },
  { label: 'English Vlogs', value: '08', detail: 'Units & UTS Recordings' },
  { label: 'ARC Roadmap', value: '05', detail: 'Structured Phases' },
  { label: 'Active Study Year', value: '2026', detail: 'Grade X · HSI' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'graphic-design',
    title: '01. Graphic Design & Posters',
    subtitle: 'Composition · Hierarchy · Print',
    proficiency: 90,
    tools: ['Canva', 'Color Balance', 'Layout Grids'],
    description:
      'Designing structured campaign posters, educational visuals, and digital publications focused on readability and strong visual balance.',
  },
  {
    id: 'ui-ux',
    title: '02. UI/UX & Prototyping',
    subtitle: 'Wireframes · Flows · Interfaces',
    proficiency: 82,
    tools: ['Figma', 'Component Systems', 'Responsive Design'],
    description:
      'Translating ideas into intuitive, modern, and responsive interfaces with deliberate spacing rhythm and clean typography.',
  },
  {
    id: 'visual-branding',
    title: '03. Visual Identity & Concept',
    subtitle: 'Moodboards · Storytelling · Art Direction',
    proficiency: 86,
    tools: ['Pinterest', 'Lateral Thinking', 'Editorial Direction'],
    description:
      'Building cohesive creative concepts through visual research, meaningful symbols, and disciplined color palettes from idea to execution.',
  },
  {
    id: 'web-motion',
    title: '04. Interactive Web & Motion',
    subtitle: 'React · Tailwind · Animation',
    proficiency: 76,
    tools: ['React', 'Tailwind CSS', 'Framer Motion'],
    description:
      'Bringing personal portfolios to life with smooth transitions, measured parallax effects, and lightweight performance.',
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'sendypandjiprasetyo@Gmail.com',
    href: 'mailto:sendypandjiprasetyo@Gmail.com',
    type: 'email',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+62 889 5798 536',
    href: 'https://wa.me/628895798536',
    type: 'whatsapp',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@yns_yanoss.9',
    href: 'https://instagram.com/yns_yanoss.9',
    type: 'instagram',
  },
];

export const LEGAL_DOCUMENTS: Record<
  'privacy' | 'terms' | 'cookies',
  { title: string; updated: string; paragraphs: string[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Updated 2026',
    paragraphs: [
      'This portfolio website showcases the works, learning journey, and contact details of Sendy Pandji Prasetyo without automatically collecting personal data on external servers.',
      'For direct communication, please reach out through Email, WhatsApp, or Instagram listed in the Contact section.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Updated 2026',
    paragraphs: [
      'All project descriptions, e-book guides, and design assets featured on this website belong to the personal portfolio of Sendy Pandji Prasetyo.',
      'You are welcome to browse and draw inspiration from the structure of this site, but please do not redistribute original artworks as your own without permission.',
    ],
  },
  cookies: {
    title: 'Cookies Settings',
    updated: 'Updated 2026',
    paragraphs: [
      'This portfolio does not use advertising tracking cookies or third-party analytics.',
      'All visual effects, background particles, and page transitions run directly in your browser without tracking your activity.',
    ],
  },
};
