import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from '@/contexts/LanguageContext';

const workSans = Work_Sans({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
  variable: "--font-work-sans",
});

export const metadata: Metadata = {
  title: "MARE Virtual Solutions - Transform Your Real Estate Business",
  description: "Connect with skilled global talent, streamline operations, and scale your real estate business. MARE Virtual Solutions provides comprehensive support services for realtors, agents, and brokers to focus on closing deals.",
  keywords: [
    "real estate virtual assistant",
    "real estate support services",
    "global talent pool real estate",
    "real estate business scaling",
    "real estate operations management",
    "MARE Virtual Solutions",
    "real estate productivity solutions",
    "real estate training programs",
    "real estate agents support",
    "virtual assistant for realtors",
    "real estate lead management",
    "real estate business solutions"
  ],
  authors: [{ name: "MARE Virtual Solutions" }],
  creator: "MARE Virtual Solutions",
  publisher: "MARE Virtual Solutions",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://marevirtualsolutions.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "MARE Virtual Solutions - Transform Your Real Estate Business",
    description: "Connect with skilled global talent, streamline operations, and scale your real estate business. Comprehensive support services for realtors, agents, and brokers.",
    url: 'https://marevirtualsolutions.com',
    siteName: 'MARE Virtual Solutions',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MARE Virtual Solutions - Transform Your Real Estate Business',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "MARE Virtual Solutions - Transform Your Real Estate Business",
    description: "Connect with skilled global talent and streamline your real estate operations. Comprehensive support for realtors and agents.",
    images: ['/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={workSans.variable}>
      <head></head>
      <body className={`${workSans.className} bg-white text-secondary-900`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
