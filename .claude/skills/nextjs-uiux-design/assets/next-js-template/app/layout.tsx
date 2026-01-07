import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-base',
});

export const metadata: Metadata = {
  title: 'Next.js UI/UX App',
  description: 'A production-ready Next.js application with modern UI/UX patterns',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Next.js UI/UX App',
    description: 'A production-ready Next.js application with modern UI/UX patterns',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${inter.variable} font-base antialiased`}>
        <div id="app">{children}</div>
      </body>
    </html>
  );
}
