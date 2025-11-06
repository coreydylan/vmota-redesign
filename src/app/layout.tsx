import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'VMOTA - Visions Museum of Textile Art',
  description: 'San Diego\'s premier museum dedicated to textile art, celebrating the beauty and cultural significance of fiber arts.',
  keywords: 'textile art, fiber art, museum, San Diego, Liberty Station, exhibitions, workshops',
  authors: [{ name: 'VMOTA' }],
  openGraph: {
    title: 'VMOTA - Visions Museum of Textile Art',
    description: 'San Diego\'s premier museum dedicated to textile art',
    url: 'https://vmota.org',
    siteName: 'VMOTA',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'VMOTA Museum',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VMOTA - Visions Museum of Textile Art',
    description: 'San Diego\'s premier museum dedicated to textile art',
    images: ['/og-image.jpg'],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: '#0066CC',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}