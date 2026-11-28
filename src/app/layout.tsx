import type { Metadata, Viewport } from 'next';
import { siteUrl } from '@/lib/site';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import { I18nProvider } from '@/components/i18n-provider';

const description =
  'Portafolio de Milagros Tongo, desarrolladora de software Jr. (Java, Python, .NET, SQL) con experiencia en el sector financiero (Mibanco) y estudiante de último ciclo de Ingeniería de Software en la UPC, Lima.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Milagros Tongo · Desarrolladora de Software',
    template: '%s · Milagros Tongo',
  },
  description,
  keywords: ['Milagros Tongo', 'Desarrolladora de Software', 'Software Developer', 'Java', 'Python', '.NET', 'SQL', 'Databricks', 'QA', 'Mibanco', 'UPC', 'Lima', 'Perú'],
  authors: [{ name: 'Milagros Tongo' }],
  creator: 'Milagros Tongo',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Milagros Tongo · Desarrolladora de Software',
    description,
    siteName: 'Milagros Tongo',
    locale: 'es_PE',
    alternateLocale: ['en_US'],
    images: [{ url: '/yop-spider-verse.png', alt: 'Milagros Tongo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Milagros Tongo · Desarrolladora de Software',
    description,
    images: ['/yop-spider-verse.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22 style=%22fill:%23F4B4D4;%22>M</text></svg>" />
      </head>
      <body className="font-body antialiased">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <I18nProvider>
            {children}
          </I18nProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
