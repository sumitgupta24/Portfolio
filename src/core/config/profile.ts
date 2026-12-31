export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const profile = {
  name: 'Sumit Gupta',
  email: 'cricsumit24@gmail.com',
  github: 'https://github.com/sumitgupta24',
  linkedin: 'https://www.linkedin.com/in/sumit-gupta-24s12s25s30r16b/',
  resume: asset('documents/SUMIT-GUPTA-RESUME-CSE.pdf'),
} as const
