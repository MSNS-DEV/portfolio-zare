import { Analytics } from '@vercel/analytics/next'
import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
})

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://zarwish.pro'),
  title: {
    default: 'Zarwish Bint-e-Ishaq | HR & Aviation Professional | Smart Business Strategy',
    template: '%s | Zarwish Bint-e-Ishaq',
  },
  description: 'Creative visionary, HR Manager, Aviation Specialist, IOSH & OSHA QHSE Manager, Lecturer, and Researcher based in Birmingham, UK.',
  keywords: [
    'Zarwish Bint-e-Ishaq',
    'Zarwish Zare',
    'HR Manager Birmingham',
    'Aviation Management Specialist',
    'IOSH QHSE Manager',
    'OSHA Certified',
    'Business Strategy Consultant',
    'BTEC HR Lecturer',
    'West Bromwich Collegiate Academy',
    'Britannia Design & Print',
    'Ulster University Aviation',
    'University of Sialkot HR',
    'PCAA Flight Operations',
    'Qualitative Research NVivo',
    'SPSS SmartPLS Research',
    'Aviation Safety Audit',
    'Human Resource Management UK',
    'Aviation Industry Consultant',
  ],
  authors: [{ name: 'Zarwish Bint-e-Ishaq', url: 'https://zarwish.pro' }],
  creator: 'Zarwish Bint-e-Ishaq',
  publisher: 'Zarwish Bint-e-Ishaq',
  alternates: {
    canonical: 'https://zarwish.pro',
  },
  openGraph: {
    title: 'Zarwish Bint-e-Ishaq | HR & Aviation Professional',
    description: 'Creative visionary, HR Manager, Aviation Specialist, IOSH & OSHA QHSE Manager, Lecturer, and Researcher.',
    url: 'https://zarwish.pro',
    siteName: 'Zarwish Bint-e-Ishaq Portfolio',
    images: [
      {
        url: '/IMG-20260719-WA0017.jpg',
        width: 1200,
        height: 630,
        alt: 'Zarwish Bint-e-Ishaq',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zarwish Bint-e-Ishaq | HR & Aviation Professional',
    description: 'Creative visionary, HR Manager, Aviation Specialist, IOSH & OSHA QHSE Manager, Lecturer, and Researcher.',
    images: ['/IMG-20260719-WA0017.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    other: {
      'msvalidate.01': '82A9534DF3D0F0FD20332C0DB01BEAC0',
    },
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#2E5266',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

const jsonLdPerson = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Zarwish Bint-e-Ishaq',
  alternateName: ['Zarwish Zare'],
  jobTitle: 'HR Manager, Aviation Specialist, Lecturer & Researcher',
  worksFor: [
    {
      '@type': 'Organization',
      name: 'West Bromwich Collegiate Academy',
    },
    {
      '@type': 'Organization',
      name: 'Britannia Design & Print Ltd',
    },
  ],
  alumniOf: [
    {
      '@type': 'EducationalOrganization',
      name: 'Ulster University',
    },
    {
      '@type': 'EducationalOrganization',
      name: 'University of Sialkot',
    },
  ],
  url: 'https://zarwish.pro',
  email: 'mailto:zarwish.zare57@gmail.com',
  telephone: '+447424662020',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Birmingham',
    addressCountry: 'United Kingdom',
  },
  sameAs: [
    'https://linkedin.com/in/zarwish-bint-e-ishaq-',
  ],
  knowsAbout: [
    'Human Resource Management',
    'Aviation Management',
    'QHSE (IOSH & OSHA)',
    'Business Strategy',
    'Qualitative & Quantitative Research',
    'Higher Education Teaching',
  ],
}

const jsonLdWebsite = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Zarwish Bint-e-Ishaq Portfolio',
  url: 'https://zarwish.pro',
  description: 'Official portfolio of Zarwish Bint-e-Ishaq - HR Manager, Aviation Specialist, Lecturer, and Researcher.',
  author: {
    '@type': 'Person',
    name: 'Zarwish Bint-e-Ishaq',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
      </head>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
