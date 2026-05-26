import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import PremiumLoader from '@/src/components/loader'

const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000')
const pageTitle = 'Aureum Reserve | Guest Dashboard'
const pageDescription = 'A secure restaurant reservation dashboard with authentication, booking management, menu discovery, reviews, and profile controls.'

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
  keywords: ['restaurant dashboard', 'reservation system', 'guest panel', 'fine dining', 'menu discovery'],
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
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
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

                function run() {
                  clean(document);
                  if (document.documentElement) clean(document.documentElement);
                  if (document.body) clean(document.body);
                }

                run();

                var observer = new MutationObserver(run);
                observer.observe(document.documentElement, {
                  attributes: true,
                  childList: true,
                  subtree: true,
                });

                window.addEventListener('load', function () {
                  run();
                }, { once: true });
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <PremiumLoader />
        {children}
      </body>
    </html>
  )
}
