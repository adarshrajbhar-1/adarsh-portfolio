export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export interface SkillItem {
  name: string;
  category: 'Mobile & Android' | 'Web & Frontend' | 'Backend & Data';
  level: string;
  description: string;
  accent: 'gold' | 'purple';
}

export interface ServiceItem {
  title: string;
  description: string;
  highlights: string[];
  iconName:
    | 'smartphone'
    | 'globe'
    | 'monitor'
    | 'server'
    | 'database'
    | 'plug'
    | 'wrench'
    | 'palette';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ProjectScreenshotPlaceholder {
  id: string;
  label: string;
  subtitle: string;
  badge: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Process', href: '#process', id: 'process' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Kotlin',
    category: 'Mobile & Android',
    level: 'Core Language',
    description: 'Modern, concise, and null-safe native Android application development.',
    accent: 'purple',
  },
  {
    name: 'Java',
    category: 'Mobile & Android',
    level: 'Core Language',
    description: 'Object-oriented Android foundations, SDK integration, and core logic.',
    accent: 'gold',
  },
  {
    name: 'Android Studio',
    category: 'Mobile & Android',
    level: 'Primary IDE',
    description: 'Profiling, Gradle builds, emulators, and native debugging workflows.',
    accent: 'purple',
  },
  {
    name: 'Jetpack Compose',
    category: 'Mobile & Android',
    level: 'Modern UI',
    description: 'Declarative, reactive, and animated native Android user interfaces.',
    accent: 'gold',
  },
  {
    name: 'React',
    category: 'Web & Frontend',
    level: 'UI Library',
    description: 'Component-driven web applications with clean state management.',
    accent: 'purple',
  },
  {
    name: 'TypeScript',
    category: 'Web & Frontend',
    level: 'Type Safety',
    description: 'Strongly typed frontend and backend codebases built for maintainability.',
    accent: 'gold',
  },
  {
    name: 'JavaScript',
    category: 'Web & Frontend',
    level: 'Web Core',
    description: 'Interactive client-side logic, DOM workflows, and async API handling.',
    accent: 'purple',
  },
  {
    name: 'HTML',
    category: 'Web & Frontend',
    level: 'Semantics',
    description: 'Accessible, SEO-friendly document structure for modern web pages.',
    accent: 'gold',
  },
  {
    name: 'CSS',
    category: 'Web & Frontend',
    level: 'Styling',
    description: 'Responsive layouts, custom animations, and modern visual systems.',
    accent: 'purple',
  },
  {
    name: 'Tailwind CSS',
    category: 'Web & Frontend',
    level: 'Utility CSS',
    description: 'Rapid, consistent, responsive UI development with custom design tokens.',
    accent: 'gold',
  },
  {
    name: 'Node.js',
    category: 'Backend & Data',
    level: 'Runtime',
    description: 'Event-driven backend services powering mobile and web endpoints.',
    accent: 'purple',
  },
  {
    name: 'Express.js',
    category: 'Backend & Data',
    level: 'API Framework',
    description: 'Structured routing, middleware pipelines, and RESTful APIs.',
    accent: 'gold',
  },
  {
    name: 'MongoDB',
    category: 'Backend & Data',
    level: 'NoSQL Database',
    description: 'Flexible document schemas and scalable data modeling for apps.',
    accent: 'purple',
  },
  {
    name: 'Firebase',
    category: 'Backend & Data',
    level: 'Cloud & Auth',
    description: 'Authentication, Firestore, real-time sync, and cloud services.',
    accent: 'gold',
  },
  {
    name: 'REST APIs',
    category: 'Backend & Data',
    level: 'Integration',
    description: 'Structured JSON communication, token auth, and error-resilient clients.',
    accent: 'purple',
  },
];

export const MANGOBITE_PROJECT = {
  title: 'MangoBite Android Application',
  subtitle: 'Social Live Streaming, Video & Audio Calling App',
  badge: 'Featured Android App',
  status: 'Active Concept & Development',
  introduction:
    'MangoBite is a featured Android application built around real-time social interaction, live broadcasting, and interactive community features. Engineered with a modern Kotlin & Jetpack Compose frontend connected to a Node.js, Express.js, MongoDB, and Socket.IO backend.',
  features: [
    'User authentication',
    'Live streaming',
    'Video and audio calling',
    'Real-time chat',
    'Virtual gifts and coins',
    'User profiles',
    'Wallet system',
  ],
  techStack: ['Kotlin', 'Jetpack Compose', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO'],
  screenshots: [
    {
      id: 'live-stream',
      label: 'Live Streaming & Chat',
      subtitle: 'Real-time broadcast room with live chat and virtual gifts',
      badge: 'Android Screen 01',
    },
    {
      id: 'video-audio-call',
      label: 'Video & Audio Calling',
      subtitle: 'Interactive one-on-one video and audio call interface',
      badge: 'Android Screen 02',
    },
    {
      id: 'profile-wallet',
      label: 'User Profile & Wallet',
      subtitle: 'Profile overview, coin balance, and wallet management',
      badge: 'Android Screen 03',
    },
  ] satisfies ProjectScreenshotPlaceholder[],
};

export const NGO_WEBSITE_PROJECT = {
  title: 'NGO Website Development',
  subtitle: 'Modern Non-Profit & Community Outreach Web Platform',
  badge: 'Featured Web Project',
  status: 'Website Showcase',
  introduction:
    'A modern, responsive NGO website designed to present organizational purpose clearly, highlight community initiatives, and make it easy for visitors to learn about donation options, register as volunteers, and get in touch across mobile and desktop devices.',
  features: [
    'Modern NGO website design',
    'About NGO section',
    'Mission and vision',
    'Social work and activities',
    'Donation information section',
    'Volunteer registration section',
    'Contact section',
    'Responsive mobile and desktop layout',
  ],
  techStack: ['React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'Responsive Design'],
  screenshots: [
    {
      id: 'ngo-about-mission',
      label: 'About, Mission & Vision',
      subtitle: 'Hero overview, About NGO section, and Mission & Vision blocks',
      badge: 'Web Preview 01',
    },
    {
      id: 'ngo-activities-donation',
      label: 'Social Work & Donation Info',
      subtitle: 'Community activities showcase and transparent donation information',
      badge: 'Web Preview 02',
    },
    {
      id: 'ngo-volunteer-contact',
      label: 'Volunteer & Contact',
      subtitle: 'Volunteer registration form and responsive contact section',
      badge: 'Web Preview 03',
    },
  ] satisfies ProjectScreenshotPlaceholder[],
};

export const SERVICES: ServiceItem[] = [
  {
    title: 'Android Application Development',
    description:
      'Native Android apps built with Kotlin, Java, and Jetpack Compose for smooth performance and modern user experiences.',
    highlights: ['Kotlin & Java', 'Jetpack Compose', 'Clean Architecture'],
    iconName: 'smartphone',
  },
  {
    title: 'Website Development',
    description:
      'Modern, fast, and SEO-friendly websites built with React, TypeScript, HTML, CSS, and Tailwind CSS.',
    highlights: ['React & TypeScript', 'Modern UI', 'SEO-Friendly'],
    iconName: 'globe',
  },
  {
    title: 'Responsive Website Design',
    description:
      'Adaptive mobile, tablet, and desktop layouts that look sharp and function seamlessly across every screen size.',
    highlights: ['Mobile-First', 'Tailwind CSS', 'Cross-Browser'],
    iconName: 'monitor',
  },
  {
    title: 'Backend Development',
    description:
      'Scalable server-side logic and real-time services powered by Node.js, Express.js, and Socket.IO.',
    highlights: ['Node.js & Express.js', 'Auth & Middleware', 'Real-Time Events'],
    iconName: 'server',
  },
  {
    title: 'Database Integration',
    description:
      'Structured data modeling and cloud database integration using MongoDB and Firebase.',
    highlights: ['MongoDB Schemas', 'Firebase & Firestore', 'Real-Time Sync'],
    iconName: 'database',
  },
  {
    title: 'API Integration',
    description:
      'Reliable integration of REST APIs and third-party services with proper state handling and error recovery.',
    highlights: ['RESTful Endpoints', 'Token Auth', 'JSON Data Parsing'],
    iconName: 'plug',
  },
  {
    title: 'Bug Fixing',
    description:
      'Systematic debugging, crash resolution, layout fixes, and performance improvements for Android apps and websites.',
    highlights: ['Crash Diagnostics', 'Layout Fixes', 'Code Cleanup'],
    iconName: 'wrench',
  },
  {
    title: 'UI/UX Design',
    description:
      'Sleek, user-centered mobile and web interfaces with thoughtful typography, dark-mode aesthetics, and clear flows.',
    highlights: ['Wireframes & Flows', 'Component Systems', 'Modern Aesthetics'],
    iconName: 'palette',
  },
];

export const WORK_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Understanding Requirements',
    description:
      'Clarifying product goals, target users, core features, and technical constraints before writing a single line of code.',
  },
  {
    step: '02',
    title: 'Planning & Design',
    description:
      'Structuring app and web architecture, user flows, database models, and clean UI layouts for a cohesive experience.',
  },
  {
    step: '03',
    title: 'Development',
    description:
      'Building modular, maintainable Android screens, responsive web pages, backend APIs, and database integrations.',
  },
  {
    step: '04',
    title: 'Testing',
    description:
      'Verifying edge cases, responsiveness across screen sizes, API reliability, and smooth UI interactions.',
  },
  {
    step: '05',
    title: 'Final Delivery',
    description:
      'Delivering clean, well-organized source code, build-ready packages, and clear documentation for launch.',
  },
];
