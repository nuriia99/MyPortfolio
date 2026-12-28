export const site = {
  url: 'https://dev-nuriia99.vercel.app',
  name: 'Nuria Antón Calle',
  shortName: 'Nuria Antón',
  brand: '{dev-nuriia99}',
  role: 'Backend Developer',
  heroRole: 'Backend Developer · C# / .NET',
  company: 'Vueling Airlines',
  location: 'Barcelona',
  university: 'Universitat Politècnica de Catalunya (UPC)',
  country: 'ES',
  email: 'nurianton1999@gmail.com',
  phone: '+34 657 314 695',
  phoneHref: 'tel:+34657314695',
  linkedin: 'https://www.linkedin.com/in/nuria-anton/',
  github: 'https://github.com/nuriia99',
  cvHref: '/cv.pdf',
}

export const navItems = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export const heroContent = {
  eyebrow: "Hi, I'm",
  intro:
    "I build reliable backend services with C# / .NET at Vueling Airlines, where I've worked for 3+ years. Based in Barcelona and focused on clean architecture, testing and cloud-native systems. My skills also include applied AI (LLM integration, RAG and automated evals) and AI-assisted development with GitHub Copilot, Codex and OpenCode.",
  highlights: [
    '3+ years at Vueling Airlines',
    'Applied AI · LLM + RAG',
    'Software Engineering · UPC',
    'Highest mark in TFG',
    'Barcelona, Spain',
  ],
}

export const aboutContent = {
  paragraphs: [
    "Hi, I'm Nuria — a Backend Developer based in Barcelona. I studied Software Engineering at UPC and since 2023 I've been working at Vueling Airlines, where I lead technical and functional projects that contribute to the company's revenue growth.",
    'I enjoy building reliable backend services with C# / .NET, well-defined architecture and automated tests. My Final Degree Project — a multiplatform healthcare web app for primary care centres — was awarded the highest mark.',
  ],
  focus: 'Backend · C# / .NET · Applied AI',
  languages: 'Spanish (native) · Catalan (native) · English (B2)',
}

export const contactContent = {
  intro:
    "Want to talk about backend engineering, .NET or a project? Reach out — I'd be happy to hear from you.",
  links: [
    {
      id: 'email',
      label: 'Email',
      value: 'nurianton1999@gmail.com',
      href: 'mailto:nurianton1999@gmail.com',
      external: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'Nuria Antón Calle',
      href: 'https://www.linkedin.com/in/nuria-anton/',
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/nuriia99',
      href: 'https://github.com/nuriia99',
      external: true,
    },
    {
      id: 'phone',
      label: 'Phone',
      value: '+34 657 314 695',
      href: 'tel:+34657314695',
      external: false,
    },
  ],
}

export const footerContent = {
  tagline: 'Built with Next.js and Tailwind CSS.',
}
