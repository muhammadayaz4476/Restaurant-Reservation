import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import PremiumLoader from '@/src/components/loader'

const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000')
const pageTitle = 'Aureum | Luxury Dining Experience'
const pageDescription = 'Luxury restaurant reservation website offering premium dining experiences, curated menus, elegant ambiance, and seamless reservations.'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: pageTitle,
  description: pageDescription,
  keywords: ['luxury restaurant', 'fine dining', 'restaurant reservation', 'premium dining', 'gourmet food'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Aureum',
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Aureum luxury dining preview banner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/opengraph-image'],
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <Script id="sanitize-extension-attrs" strategy="beforeInteractive">
          {`
            (function () {
              function clean(root) {
                if (!root || !root.querySelectorAll) return;

                var nodes = root.querySelectorAll('*');
                for (var i = 0; i < nodes.length; i++) {
                  var attrs = nodes[i].attributes;
                  for (var j = attrs.length - 1; j >= 0; j--) {
                    var name = attrs[j].name;
                    if (name.indexOf('bis_') === 0 || name === 'bis_skin_checked') {
                      nodes[i].removeAttribute(name);
                    }
                  }
                }
              }

              clean(document);
              if (document.documentElement) clean(document.documentElement);
              if (document.body) clean(document.body);
            })();
          `}
        </Script>
        <PremiumLoader />
        {children}
      </body>
    </html>
  )
}
