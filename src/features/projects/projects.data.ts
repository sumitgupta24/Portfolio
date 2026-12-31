export type ProjectCategory = 'Full stack' | 'Experiments' | 'Data & Python'
export type Project = {
  name: string
  category: ProjectCategory
  description: string
  image: string
  imageAlt: string
  stack: string[]
  source: string
  live?: string
  tone: string
  featured: boolean
}

export const projects: Project[] = [
  {
    name: 'PrepWise',
    category: 'Full stack',
    description:
      'A smarter way to prepare for interviews. An AI interview platform that brings practice, feedback, and preparation into one place.',
    image: 'prepwise.png',
    imageAlt: 'PrepWise AI interview preparation application',
    stack: ['React', 'Node.js', 'MongoDB', 'OpenRouter', 'Razorpay'],
    source: 'https://github.com/sumitgupta24/PrepWise',
    live: 'https://prepwise-rust-beta.vercel.app',
    tone: 'lavender',
    featured: true,
  },
  {
    name: 'EventXpert',
    category: 'Full stack',
    description:
      'Less logistics, more great events. A platform for managing events from the first plan through to execution.',
    image: 'eventxpert.png',
    imageAlt: 'EventXpert event management platform',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    source: 'https://github.com/sumitgupta24/eventxpert-frontend',
    live: 'https://eventxpert-frontend.vercel.app',
    tone: 'sand',
    featured: true,
  },
  {
    name: 'Hush',
    category: 'Full stack',
    description:
      'Conversations in real time. A messaging application with live presence and a focused, dark interface.',
    image: 'hush.png',
    imageAlt: 'Hush real-time messaging application with a dark interface',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.IO'],
    source: 'https://github.com/sumitgupta24/Hush',
    live: 'https://hush.sevalla.app',
    tone: 'ice',
    featured: true,
  },
  {
    name: 'SportSpark',
    category: 'Full stack',
    description:
      'Built for the love of sport. A full-stack e-commerce experience for sports enthusiasts.',
    image: 'sportspark.png',
    imageAlt: 'SportSpark sports e-commerce storefront',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    source: 'https://github.com/sumitgupta24/sportspark',
    live: 'https://sportspark-b9cu.vercel.app/',
    tone: 'sage',
    featured: true,
  },
  {
    name: 'Wave',
    category: 'Experiments',
    description:
      'An exploration of responsive interfaces, smooth interactions, and web fundamentals.',
    image: 'wave.png',
    imageAlt: 'Wave responsive web application',
    stack: ['HTML', 'CSS', 'JavaScript'],
    source: 'https://github.com/sumitgupta24/Wave',
    live: 'https://sumitgupta24.github.io/Wave/',
    tone: 'ice',
    featured: false,
  },
  {
    name: 'Budget Tracker',
    category: 'Experiments',
    description:
      'A practical tool for recording expenses and keeping a clearer picture of everyday spending.',
    image: 'budgettracker.png',
    imageAlt: 'Budget Tracker personal finance interface',
    stack: ['JavaScript', 'Local storage'],
    source: 'https://github.com/sumitgupta24/Budget-Tracker',
    live: 'https://sumitgupta24.github.io/Budget-Tracker/',
    tone: 'sand',
    featured: false,
  },
  {
    name: 'Structural Health Monitoring',
    category: 'Data & Python',
    description:
      'A data-driven project exploring structural health, monitoring signals, and potential failures.',
    image: 'shm.png',
    imageAlt: 'Structural health monitoring project visualization',
    stack: ['Python', 'Pandas', 'Matplotlib'],
    source: 'https://github.com/sumitgupta24/Structural-Health-Monitoring-System',
    tone: 'sage',
    featured: false,
  },
]
