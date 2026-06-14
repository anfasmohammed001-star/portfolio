import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mohammed Anfas - Full Stack Developer & AI Enthusiast',
  description:
    'Premium portfolio of Mohammed Anfas, a full stack developer, software engineer, and AI enthusiast from Kerala, India.',
  keywords: ['Mohammed Anfas', 'Full Stack Developer', 'Software Engineer', 'AI Enthusiast', 'Next.js', 'Python', 'Kerala'],
  authors: [{ name: 'Mohammed Anfas', url: 'https://www.linkedin.com/in/mohammed-anfas-j' }],
  openGraph: {
    title: 'Mohammed Anfas - Full Stack Developer & AI Enthusiast',
    description: 'Explore projects, skills, education, and contact details for Mohammed Anfas.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohammed Anfas Portfolio',
    description: 'Full Stack Developer | Software Engineer | AI Enthusiast',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Mohammed Anfas',
              jobTitle: 'Full Stack Developer',
              description: 'Full Stack Developer, Software Engineer, and AI Enthusiast from Kerala, India',
              email: 'mohammedanfas012@gmail.com',
              sameAs: ['https://www.linkedin.com/in/mohammed-anfas-j', 'https://github.com/anfasmohammed001-star'],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
