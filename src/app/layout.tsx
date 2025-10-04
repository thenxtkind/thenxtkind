import type { Metadata } from "next";
import { Poppins, League_Spartan } from "next/font/google";
import "./globals.css";
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import {WixClientContextProvider} from "@/context/WixContext";
import {NotificationProvider} from "@/context/NotificationContext";
import {LoadingProvider} from "@/context/LoadingContext";
import NotificationBanner from "@/components/NotificationBanner";

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const leagueSpartan = League_Spartan({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ["latin"],
  variable: "--font-league-spartan",
});

export const metadata: Metadata = {
  title: "Nxtkind",
  description: "Be the Nxt you!",
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  themeColor: '#7ED957',
  colorScheme: 'light',
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nxtkind.com',
    siteName: 'NxtKind',
    title: 'NxtKind - Be the Nxt you!',
    description: 'Be the Nxt you!',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NxtKind - Be the Nxt you!',
    description: 'Be the Nxt you!',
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${leagueSpartan.variable} font-league-spartan antialiased`}
      >
      <WixClientContextProvider>
        <NotificationProvider>
          <LoadingProvider>
            <Navbar/>
            {children}
            <Footer/>
            <NotificationBanner />
          </LoadingProvider>
        </NotificationProvider>
      </WixClientContextProvider>
      </body>
    </html>
  );
}
