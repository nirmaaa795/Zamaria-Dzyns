import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import '@/styles/globals.css';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { ConsentProvider } from '@/context/ConsentContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieConsentBanner } from '@/components/layout/CookieConsentBanner';
import { CookiePreferencesModal } from '@/components/layout/CookiePreferencesModal';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "Zamaria Dzyns — Women's Fashion, Sarees & Jewellery",
    template: '%s | Zamaria Dzyns',
  },
  description:
    "Discover timeless women's fashion, handcrafted sarees, and statement jewellery at Zamaria Dzyns. Rooted in tradition, styled for today.",
  keywords: ["women's fashion", 'sarees', 'jewellery', 'Indian clothing', 'boutique', 'Zamaria Dzyns'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Zamaria Dzyns',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-zd-ivory text-zd-charcoal antialiased">
        <ConsentProvider>
          <CartProvider>
            <WishlistProvider>
              <Header />
              <main id="main-content" className="flex-1">{children}</main>
              <Footer />
              <CookieConsentBanner />
              <CookiePreferencesModal />
            </WishlistProvider>
          </CartProvider>
        </ConsentProvider>
      </body>
    </html>
  );
}
