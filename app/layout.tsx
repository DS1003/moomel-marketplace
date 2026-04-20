import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import NextAuthSessionProvider from '@/components/providers/SessionProvider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ScrollToTop } from '@/components/ui/scroll-to-top';
import { LanguageProvider } from '@/components/providers/LanguageProvider';
import { SettingsProvider } from '@/components/providers/SettingsProvider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Moomel Marketplace',
    template: '%s | Moomel Marketplace',
  },
  description: 'La marketplace officielle de produits cosmétiques naturels sénégalais.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = {
    site_name: 'Moomel Marketplace',
    site_description: 'La marketplace officielle de produits cosmétiques naturels sénégalais.',
    primary_color: '#B88636',
  };

  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} scroll-smooth`} suppressHydrationWarning>
      <body
        className="min-h-screen font-sans bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary pt-0"
        suppressHydrationWarning
      >
        <NextAuthSessionProvider>
          <SettingsProvider settings={settings}>
            <LanguageProvider>
              <div className="flex flex-col min-h-screen" suppressHydrationWarning>
                <Header />
                <main className="flex-grow">
                  {children}
                </main>
                <Footer />
                <ScrollToTop />
              </div>
            </LanguageProvider>
          </SettingsProvider>
        </NextAuthSessionProvider>
      </body>
    </html>
  );
}
