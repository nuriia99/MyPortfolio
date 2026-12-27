import { Poppins, Roboto_Mono } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
  preconnect: false,
})

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-roboto-mono',
  display: 'swap',
  preconnect: false,
})

const siteUrl = 'https://dev-nuriia99.vercel.app'
const title = 'Nuria Antón | Backend Developer · .NET & AI'
const description =
  'Backend Developer at Vueling Airlines with 3+ years of experience in C# / .NET, SQL, AWS and Azure DevOps. Skilled in applied AI — LLM integration, RAG and automated evals — and AI-assisted development with GitHub Copilot, Codex and OpenCode.'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s | Nuria Antón',
  },
  description,
  keywords: [
    'Nuria Antón',
    'Backend Developer',
    'C#',
    '.NET',
    'ASP.NET Core',
    'Applied AI',
    'LLM integration',
    'RAG',
    'Automated evals',
    'GitHub Copilot',
    'Codex',
    'OpenCode',
    'Software Engineer',
    'Barcelona',
  ],
  authors: [{ name: 'Nuria Antón Calle' }],
  creator: 'Nuria Antón Calle',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Nuria Antón',
    title,
    description,
    locale: 'en_US',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Nuria Antón — Backend Developer · .NET & AI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffecde' },
    { media: '(prefers-color-scheme: dark)', color: '#030712' },
  ],
}

const themeInitScript = `(function () {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (error) {}
})();`

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${robotoMono.variable} scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[#ffecde] font-sans text-zinc-800 antialiased transition-colors duration-300 selection:bg-red-200 selection:text-zinc-900 dark:bg-gray-950 dark:text-zinc-100 dark:selection:bg-red-800 dark:selection:text-white">
        {children}
      </body>
    </html>
  )
}
