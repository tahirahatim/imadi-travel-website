import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MotionScene } from '@/components/MotionScene';
import { WhatsAppWidget } from '@/components/WhatsAppWidget';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Imadi Travel | Explore the world like never before', template: '%s | Imadi Travel' },
  description: 'Thoughtful domestic and international travel management for individuals, families, corporate clients and travel partners.',
  icons: { icon: '/images/imadi-mark.svg', shortcut: '/images/imadi-mark.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><Header/><MotionScene/><div id="main-content">{children}</div><Footer/><WhatsAppWidget/></body></html>;
}
