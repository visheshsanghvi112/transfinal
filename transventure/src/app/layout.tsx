import type { Metadata } from 'next';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Trans-Venture | Strategic Growth, M&A, and GCC Advisory',
  description: 'A premium Next.js advisory platform for M&A, growth, and global capability center execution.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}