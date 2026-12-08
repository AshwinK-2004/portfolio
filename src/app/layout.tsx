import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Caveat, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { NoiseOverlay } from '@/components/ui/NoiseOverlay';
import { siteConfig } from '@/data/portfolioData';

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
  title: `${siteConfig.name} | AI & Full-Stack Software Developer`,
  description: siteConfig.bio,
  applicationName: `${siteConfig.name} Portfolio`,
  authors: [{ name: siteConfig.name, url: siteConfig.githubUrl }],
  keywords: [
    'Ashwin Ketheeswaran',
    'AI Developer',
    'Full-Stack Software Developer',
    'Machine Learning',
    'SLIIT',
    'Python',
    'Java',
    'TypeScript',
    'Next.js',
    'ESP32',
    'Colombo',
    'Sri Lanka',
  ],
  openGraph: {
    title: `${siteConfig.name} — AI & Full-Stack Software Developer`,
    description: siteConfig.tagline,
    url: siteConfig.githubUrl,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — AI & Full-Stack Software Developer`,
    description: siteConfig.tagline,
  },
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
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <NoiseOverlay />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
