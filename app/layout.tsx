import '@/app/globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { ThemeProvider } from 'next-themes';
import { ReactNode } from 'react';

export const metadata = {
  title: 'YS Technology — Premium Software Development Agency',
  description: 'YS Technology delivers cutting-edge web, mobile, AI and cybersecurity solutions to startups and enterprises in 30+ countries.',
  keywords: 'software development, web development, mobile apps, AI solutions, cybersecurity, YS Technology',
  openGraph: {
    title: 'YS Technology — Premium Software Development Agency',
    description: 'Cutting-edge software engineering, AI systems, and digital transformation for global brands.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html suppressHydrationWarning lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-[#f5f7ff] dark:bg-navy text-slate-800 dark:text-slate-100 antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
