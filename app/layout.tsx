import type { Metadata } from 'next'
import { Space_Mono, Inter } from 'next/font/google'
import './globals.css'

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Alexander Seto — Machine Learning Engineer',
  description: 'Alexander Seto — Machine Learning Engineer based in Brooklyn, NY. Specializing in recommender systems, MLOps, and production ML infrastructure.',
  keywords: ['Alexander Seto', 'Alex Seto', 'Machine Learning Engineer', 'MLOps', 'Brooklyn', 'Data Science', 'Recommender Systems'],
  authors: [{ name: 'Alexander Seto' }],
  creator: 'Alexander Seto',
  metadataBase: new URL('https://alexseto.io'),
  alternates: { canonical: 'https://alexseto.io' },
  openGraph: {
    title: 'Alexander Seto — Machine Learning Engineer',
    description: 'Alexander Seto — Machine Learning Engineer based in Brooklyn, NY. Specializing in recommender systems, MLOps, and production ML infrastructure.',
    url: 'https://alexseto.io',
    siteName: 'Alexander Seto',
    locale: 'en_US',
    type: 'profile',
    firstName: 'Alexander',
    lastName: 'Seto',
  },
  twitter: {
    card: 'summary',
    title: 'Alexander Seto — Machine Learning Engineer',
    description: 'Alexander Seto — Machine Learning Engineer based in Brooklyn, NY.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Alexander Seto',
  alternateName: 'Alex Seto',
  url: 'https://alexseto.io',
  jobTitle: 'Machine Learning Engineer',
  worksFor: { '@type': 'Organization', name: 'Yahoo News' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Tufts University' },
  address: { '@type': 'PostalAddress', addressLocality: 'Brooklyn', addressRegion: 'NY' },
  sameAs: ['https://www.linkedin.com/in/alexseto/'],
  knowsAbout: ['Machine Learning', 'MLOps', 'Recommender Systems', 'Data Science', 'Python'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-ink font-mono antialiased scanlines">
        <div className="scan-beam" />
        {children}
      </body>
    </html>
  )
}
