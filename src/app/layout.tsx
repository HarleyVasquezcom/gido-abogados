import type { Metadata } from 'next'
import { Montserrat, DM_Sans, Inter, Source_Serif_4 } from 'next/font/google'
import { Toaster } from 'sonner'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['600', '700', '800'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500'],
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-legal',
  weight: ['400'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://gidoabogados.vercel.app'),
  title: {
    default: 'GIDO Abogados | Derecho Laboral y Especialidades en Colombia',
    template: '%s | GIDO Abogados',
  },
  description: 'GIDO Abogados — expertos en derecho laboral, penal laboral, tutelas, migratorio y 13 áreas más en Colombia.',
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    siteName: 'GIDO Abogados',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO">
      <body className={`${montserrat.variable} ${dmSans.variable} ${inter.variable} ${sourceSerif.variable} font-body`}>
        <GoogleAnalytics />
        <Toaster position="top-right" />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}
