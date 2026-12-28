import apocrifoImg from '@/public/apocrifo.jpg'
import tfg1Img from '@/public/tfg1.png'
import tfg2Img from '@/public/tfg2.png'
import tfg3Img from '@/public/tfg3.png'
import tfg4Img from '@/public/tfg4.png'
import tfg5Img from '@/public/tfg5.png'
import appleImg from '@/public/apple.png'
import bookingImg from '@/public/booking.png'
import easybankImg from '@/public/easybank.png'
import personalTrainerImg from '@/public/personal-trainer.png'

export const projectsIntro =
  'A mix of backend .NET projects and full-stack work. Every card links to its source code — and to a live demo where one is available.'

export const featuredProjects = [
  {
    id: 'apocrifo',
    title: 'Apócrifo — AI-narrative card game',
    category: 'Applied AI · .NET 10 · LLM',
    description:
      'Narrative card game with 28 cards: players write free-form actions, the LLM narrates, a deterministic rules engine validates every proposal and RAG keeps the story in canon.',
    tech: ['C# / .NET 10', 'ASP.NET Core', 'Microsoft.Extensions.AI', 'PostgreSQL + pgvector'],
    image: apocrifoImg,
    imageAspectClass: 'aspect-[1680/860]',
    imageAlt: 'Apócrifo in-game card selection screen with face-down cards',
    links: {
      code: 'https://github.com/nuriia99/apocrifos-project',
      demo: 'https://ca-apocrifo-web-dev.ambitiousgrass-2dffc4b2.northeurope.azurecontainerapps.io',
    },
  },
  {
    id: 'tfg',
    title: 'Primary Care Management Platform — Final Degree Project',
    category: 'Full-stack · TFG · Highest mark',
    description:
      'Multiplatform web app for primary care centres in Spain: patient search, medical history, visits and patient lists. Awarded the highest mark in my TFG.',
    tech: ['React', 'SASS', 'REST API', 'Express', 'MongoDB', 'Cypress'],
    image: tfg1Img,
    imageAspectClass: 'aspect-[1070/623]',
    imageAlt: 'Screenshot of the primary care management platform',
    gallery: true,
    links: {
      code: 'https://github.com/nuriia99/tfgFrontend',
      docs: '/memoria.pdf',
      video: 'https://www.youtube.com/watch?v=ct58Lc0EC2c',
    },
  },
  {
    id: 'retask',
    title: 'Retask — Smart Task Planning API',
    category: 'Backend · .NET 10 · Clean Architecture',
    description:
      'Smart task-planning API that orders tasks by priority and available hours, with JWT auth, PostgreSQL and Clean Architecture.',
    tech: ['C# / .NET 10', 'ASP.NET Core', 'PostgreSQL', 'EF Core', 'JWT', 'xUnit'],
    gradient: 'from-rose-800 via-red-900 to-slate-950',
    visual: {
      kicker: 'Backend · Clean Architecture',
      headline: '.NET 10 API Backend',
      description: 'Smart task planning API that orders tasks by priority and available hours, with JWT auth and PostgreSQL.',
    },
    links: {
      code: 'https://github.com/nuriia99/Retask.WebApi',
    },
  },
  {
    id: 'railway',
    title: 'Email Worker',
    category: 'Backend · .NET 10 · RabbitMQ',
    description:
      'RabbitMQ background worker that consumes HTML messages from a queue and sends them as emails.',
    tech: ['C# / .NET 10', 'RabbitMQ', 'ASP.NET Core', 'xUnit', 'Docker'],
    gradient: 'from-slate-800 via-slate-900 to-red-950',
    visual: {
      kicker: 'Backend · RabbitMQ · Email',
      headline: '.NET 10 API Backend',
      description: 'Consumes HTML messages from RabbitMQ and delivers them as emails.',
    },
    links: {
      code: 'https://github.com/nuriia99/Railway.Platform.WebApi',
    },
  },
]

export const otherProjects = [
  {
    id: 'apple',
    title: 'Apple Ecommerce',
    category: 'Full-stack · Next.js',
    description:
      'E-commerce storefront built with Next.js and Redux, featuring Stripe payment integration and deployed on Google Cloud.',
    tech: ['Next.js', 'React', 'Redux', 'Tailwind CSS', 'Stripe', 'Google Cloud'],
    image: appleImg,
    imageAlt: 'Screenshot of the Apple Ecommerce storefront',
    links: {
      code: 'https://github.com/nuriia99/AppleProject',
      demo: 'https://apple-project-git-master-nuriia99.vercel.app/',
    },
  },
  {
    id: 'booking',
    title: 'Booking Clone',
    category: 'Frontend · React',
    description:
      "Responsive clone of Booking.com's main page focused on complex image layouts, carousels and reusable UI components.",
    tech: ['React', 'SASS'],
    image: bookingImg,
    imageAlt: 'Screenshot of the Booking clone homepage',
    links: {
      code: 'https://github.com/nuriia99/BookingProjectFrontend',
      demo: 'https://bookclone.netlify.app/',
    },
  },
  {
    id: 'easybank',
    title: 'Easybank Landing Page',
    category: 'Frontend · HTML & SASS',
    description:
      'Frontend Mentor challenge: a responsive landing page for a fictional bank built with CSS Grid, Flexbox and animations.',
    tech: ['HTML', 'SASS'],
    image: easybankImg,
    imageAlt: 'Screenshot of the Easybank landing page',
    links: {
      code: 'https://github.com/nuriia99/EasybankLandingPage',
      demo: 'https://naceasybank.netlify.app/',
    },
  },
  {
    id: 'fityourself',
    title: 'FitYourself Landing Page',
    category: 'Frontend · Bootstrap',
    description:
      "Responsive landing page for a personal trainer's services, focused on layout and responsive design with Bootstrap.",
    tech: ['HTML', 'CSS', 'Bootstrap'],
    image: personalTrainerImg,
    imageAlt: 'Screenshot of the FitYourself landing page',
    links: {
      code: 'https://github.com/nuriia99/PersonalTrainer',
      demo: 'https://nacfityourself.netlify.app/',
    },
  },
]

export const tfgGallerySlides = [tfg1Img, tfg2Img, tfg3Img, tfg4Img, tfg5Img]
