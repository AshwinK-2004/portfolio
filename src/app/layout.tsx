import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Caveat, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { NoiseOverlay } from '@/components/ui/NoiseOverlay';
import { siteConfig } from '@/data/portfolioData';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://ashwin-ketheeswaran.vercel.app';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sans',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '700'],
  display: 'swap',
  variable: '--font-handwriting',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-mono',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | AI & Full-Stack Software Developer`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.bio,
  applicationName: `${siteConfig.name} Portfolio`,
  authors: [{ name: siteConfig.name, url: siteConfig.githubUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Ashwin Ketheeswaran',
    'AI Developer',
    'Full-Stack Software Developer',
    'Machine Learning',
    'SLIIT',
    'Sri Lanka Institute of Information Technology',
    'Python',
    'Java',
    'TypeScript',
    'Next.js',
    'MySQL',
    'ESP32',
    'Colombo',
    'Sri Lanka',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: `${siteConfig.name} — AI & Full-Stack Software Developer`,
    description: siteConfig.tagline,
    url: '/',
    siteName: `${siteConfig.name} Portfolio`,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/portrait.jpg',
        width: 1334,
        height: 2000,
        alt: `${siteConfig.name} — AI & Full-Stack Software Developer`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — AI & Full-Stack Software Developer`,
    description: siteConfig.tagline,
    images: ['/images/portrait.jpg'],
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  url: siteUrl,
  image: `${siteUrl}/images/portrait.jpg`,
  jobTitle: 'AI & Full-Stack Software Developer',
  description: siteConfig.bio,
  email: `mailto:${siteConfig.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Colombo',
    addressRegion: 'Western Province',
    addressCountry: 'LK',
  },
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Sri Lanka Institute of Information Technology (SLIIT)',
  },
  sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl],
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Full-Stack Web Development',
    'Python',
    'Java',
    'TypeScript',
    'Next.js',
    'MySQL',
    'ESP32 Embedded Systems',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${caveat.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen font-sans antialiased selection:bg-[#059669]/20 selection:text-[#059669] dark:selection:text-emerald-400">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <NoiseOverlay />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
