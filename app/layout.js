import { Poppins, Roboto_Mono } from 'next/font/google'
import { buildMetadata, viewportConfig } from '@/lib/metadata'
import { themeInitScript } from '@/lib/theme'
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

export const metadata = buildMetadata()
export const viewport = viewportConfig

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
