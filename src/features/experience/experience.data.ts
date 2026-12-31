export const experience = [
  {
    role: 'Software Development Engineer I',
    start: 'Dec 2026',
    end: 'Present',
    current: true,
    summary: 'Building across the product and the systems that keep it moving.',
    contributions: [
      'Build and evolve Vutto’s C2C app with React Native, connecting customer-facing experiences to Go and Node.js services.',
      'Work on scalable backend systems with PostgreSQL and AWS, with a focus on caching and reliable application workflows.',
      'Develop web experiences with Next.js and improve the inspection and image-processing workflows behind the product.',
    ],
    technologies: ['Go', 'React Native', 'Node.js', 'PostgreSQL', 'AWS', 'Next.js'],
  },
  {
    role: 'Software Engineer Intern',
    start: 'Jul 2026',
    end: 'Nov 2026',
    current: false,
    summary: 'Getting close to the product. Taking ideas through to implementation.',
    contributions: [
      'Contributed to Vutto’s C2C application across mobile experiences and backend services.',
      'Worked on automating inspections and image-processing workflows to support operational teams.',
      'Built hands-on experience with Go, React Native, Node.js, PostgreSQL, AWS, and Next.js in a production engineering environment.',
    ],
    technologies: ['Mobile development', 'Inspection automation', 'Image processing'],
  },
] as const
