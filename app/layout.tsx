import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Instrument_Serif, Inter } from 'next/font/google';
import '@/styles/_globals.scss';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import CustomCursor from '@/components/CustomCursor';
import { MotionProvider } from '@/components/MotionContext';
import { PROFILE, PROJECTS } from '@/lib/data/portfolio';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#070707',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://bariqmalik.vercel.app'),
  title: {
    default: 'Bariq Ishtiaq Malik — Computer Science Student & Aspiring Software Engineer',
    template: '%s | Bariq Ishtiaq Malik',
  },
  description:
    'Personal software engineering portfolio of Bariq Ishtiaq Malik, B.E. Computer Science & Engineering student at Chandigarh University building web apps, C++20 graph engines, Java systems, and Python automation.',
  keywords: [
    'Bariq Ishtiaq Malik',
    'Bariq Malik',
    'Chandigarh University',
    'Computer Science Student',
    'Aspiring Software Engineer',
    'Full-Stack Developer',
    'Next.js',
    'C++20',
    'Java 17',
    'Algorithms',
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.links.github }],
  creator: PROFILE.fullName,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    title: 'Bariq Ishtiaq Malik — Student. Builder. Engineer in Progress.',
    description:
      'Computer Science & Engineering student at Chandigarh University building practical web, algorithmic, and automation software.',
  },
  robots: { index: true, follow: true },
};

function buildStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'Bariq Ishtiaq Malik — Portfolio',
        description:
          'Personal software engineering portfolio of Bariq Ishtiaq Malik, Computer Science & Engineering student at Chandigarh University.',
        inLanguage: 'en',
      },
      {
        '@type': 'Person',
        name: PROFILE.fullName,
        alternateName: PROFILE.displayName,
        jobTitle: 'Computer Science Student and Aspiring Software Engineer',
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: PROFILE.university,
          address: { '@type': 'PostalAddress', addressCountry: 'IN' },
        },
        address: { '@type': 'PostalAddress', addressCountry: 'IN' },
        sameAs: [PROFILE.links.github, PROFILE.links.linkedin],
      },
      ...PROJECTS.map((project) => ({
        '@type': 'SoftwareApplication',
        name: project.title,
        applicationCategory: project.category,
        description: project.summary,
        author: { '@type': 'Person', name: PROFILE.fullName },
        codeRepository: project.githubUrl,
        ...(project.liveUrl ? { url: project.liveUrl } : {}),
        keywords: project.stack.join(', '),
      })),
    ],
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = buildStructuredData();

  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${ibmPlexMono.variable}`}
      data-motion="on"
    >
      <head>
        <meta
          name="google-site-verification"
          content="nKJvgUZewnu5jLIakJYwPa9sJ84Dm50HuYUGYP6aWYE"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <CustomCursor />
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
