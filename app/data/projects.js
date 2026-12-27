import apocrifoImg from '../../public/apocrifo.jpg'
import apocrifoPortraitImg from '../../public/apocrifo-portrait.jpg'
import tfgImg from '../../public/tfg1.png'
import tfgPortraitImg from '../../public/tfg-portrait.jpg'
import appleImg from '../../public/apple.png'
import bookingImg from '../../public/booking.png'
import easybankImg from '../../public/easybank.png'
import personalTrainerImg from '../../public/personal-trainer.png'

export const featuredProjects = [
  {
    id: 'apocrifo',
    title: 'Apócrifo — AI-narrative card game',
    category: 'Applied AI · .NET 10 · LLM',
    description:
      'A single-player narrative card game with 28 cards across 3 acts and 3 routes. Players can write free-form actions in natural language; the LLM narrates the outcome but never changes game state directly — a deterministic rules engine validates every proposal while RAG keeps the story grounded in canon.',
    flow: ['Action', 'LLM (IChatClient)', 'JSON proposal', 'Rules engine', 'Accept / Reject'],
    highlights: [
      'Rules engine validates every LLM proposal; invalid output is retried once, then degraded safely.',
      'Hybrid RAG: vector + Spanish full-text search with RRF and reranking, local embeddings and PostgreSQL + pgvector.',
      '20 eval cases with a 20/20 baseline gate CI; OpenTelemetry gen_ai.* traces, rate limiting and nonced CSP; Azure Container Apps via OIDC.',
    ],
    tech: [
      'C# / .NET 10',
      'ASP.NET Core',
      'Blazor',
      'Microsoft.Extensions.AI',
      'PostgreSQL + pgvector',
      'OpenTelemetry',
      'Azure Container Apps',
      'xUnit',
    ],
    image: apocrifoImg,
    imagePortrait: apocrifoPortraitImg,
    landscapeAspectClass: 'aspect-[1680/860] lg:aspect-auto',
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
      'Multiplatform web application for primary care centres in Spain: patient search, medical history, visit creation and patient lists. Awarded the highest mark in my Final Degree Project (TFG).',
    highlights: ['Built end to end as my Final Degree Project, from data model and REST API to tested UI.'],
    tech: ['React', 'SASS', 'Axios', 'REST API', 'Express', 'MongoDB', 'Postman', 'Cypress'],
    image: tfgImg,
    imagePortrait: tfgPortraitImg,
    landscapeAspectClass: 'aspect-[1070/623] lg:aspect-auto',
    imageAlt: 'Screenshots of the primary care management platform: patient notes and visits',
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
      'A task-planning API that helps you decide what to work on today. Given your tasks and available hours, it orders them by priority and estimated duration, then hides completed tasks until their waiting period has expired.',
    highlights: [
      'Clean Architecture solution split into WebApi, Application, Domain, Infrastructure, XCutting and unit tests.',
      'JWT authentication, PostgreSQL with EF Core and OpenAPI documentation with Scalar.',
    ],
    tech: [
      'C# / .NET 10',
      'ASP.NET Core Web API',
      'PostgreSQL',
      'EF Core',
      'JWT',
      'xUnit',
      'OpenAPI / Scalar',
    ],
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
    title: 'Railway Platform Worker',
    category: 'Backend · .NET 10 · RabbitMQ',
    description:
      'Background worker that consumes RabbitMQ messages and routes them to dedicated handlers using the Strategy pattern, with configurable retries, a retry queue and safe discarding after the maximum number of attempts.',
    highlights: [
      'Asynchronous message processing with extensible handlers and retry handling.',
      'Unit tested with xUnit, NSubstitute and FluentAssertions; Dockerized and ready for Fly.io.',
    ],
    tech: ['C# / .NET 10', 'RabbitMQ', 'ASP.NET Core', 'xUnit', 'NSubstitute', 'FluentAssertions', 'Docker'],
    gradient: 'from-slate-800 via-slate-900 to-red-950',
    visual: {
      kicker: 'Backend · Event-driven',
      headline: '.NET 10 API Backend',
      description: 'RabbitMQ worker with pluggable message handlers, retries and a dedicated retry queue.',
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
