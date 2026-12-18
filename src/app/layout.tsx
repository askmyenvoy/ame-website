import "./globals.css";
import { Inter, JetBrains_Mono, Montserrat } from "next/font/google";
import { Metadata } from 'next';
import { headers } from 'next/headers';
import Header from './components/Header';
import Footer from './components/Footer';
import ClsProbe from './components/ClsProbe';
import SiteJsonLd from './components/SiteJsonLd';
import { getWebsiteVersionLabel } from '@/lib/system-version';

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://askmyenvoy.com'),
  title: {
    default: 'Ask My Envoy',
    template: '%s | Ask My Envoy'
  },
  description: 'The trusted coordination layer between your agent and your network.',
  authors: [{ name: 'Ask My Envoy' }],
  robots: 'index, follow',
  alternates: {
    canonical: 'https://askmyenvoy.com',
  },
  openGraph: {
    type: 'website',
    siteName: 'Ask My Envoy',
    images: [
      {
        url: '/og-card.png',
        width: 1200,
        height: 630,
        alt: "Ask My Envoy. Your agent does not need everyone's calendar. It needs your Envoy."
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-card.png'],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const versionLabel = await getWebsiteVersionLabel();
  const headersList = await headers();
  const pathname = headersList.get('x-pathname') ?? '';
  const lang = pathname.startsWith('/fr') ? 'fr' : 'en';

  return (
    <html className={`scroll-smooth ${inter.variable} ${montserrat.variable} ${jetbrains.variable}`} lang={lang}>
      <body className={`${inter.className} bg-surface-base text-copy-primary`}>
        <a href="#content" className="skip-link">Skip to content</a>
        <SiteJsonLd />
        <ClsProbe />
        <Header />
        <main id="content">
          {children}
        </main>
        <Footer versionLabel={versionLabel} />
      </body>
    </html>
  );
}
