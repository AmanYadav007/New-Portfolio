import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Comic_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const comicNeue = Comic_Neue({
  weight: ['300', '400', '700'],
  subsets: ["latin"],
  variable: "--font-comic",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08080a",
};

export const metadata: Metadata = {
  metadataBase: new URL('https://amanypolio.netlify.app/'), // Placeholder base URL for relative images
  title: {
    template: "%s | Aman Yadav",
    default: "Aman Yadav - Product Engineer • Real-time AI Avatars & Voice • Full-Stack",
  },
  description: "I build modern web applications, browser extensions, AI-powered tools, and digital experiences used by businesses worldwide.",
  keywords: ["Product Engineer", "Real-time AI", "AI Avatars", "Voice AI", "BwithU", "Full-Stack", "React", "Next.js", "TypeScript", "GSAP", "Chrome Extensions", "HTML5 Ads", "AdTech", "Aman Yadav"],
  authors: [{ name: "Aman Yadav", url: "https://www.linkedin.com/in/aman-yadav-9144021a3/" }],
  creator: "Aman Yadav",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Aman Yadav - Product Engineer • Real-time AI Avatars & Voice • Full-Stack",
    description: "I build modern web applications, browser extensions, AI-powered tools, and digital experiences used by businesses worldwide.",
    siteName: "Aman Yadav Portfolio",
    images: [
      {
        url: "/images/projects/profile.png",
        width: 1200,
        height: 630,
        alt: "Aman Yadav - Product Engineer • Real-time AI Avatars & Voice • Full-Stack",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aman Yadav - Product Engineer • Real-time AI Avatars & Voice • Full-Stack",
    description: "I build modern web applications, browser extensions, AI-powered tools, and digital experiences used by businesses worldwide.",
    creator: "@Amanyad57536099",
    images: ["/images/projects/profile.png"],
  },
  icons: {
    icon: "/images/favicon/favicon.ico",
    shortcut: "/images/favicon/favicon.ico",
    apple: "/images/favicon/apple-touch-icon.png",
  },
  manifest: '/images/favicon/site.webmanifest',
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
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${comicNeue.variable}`}>
      <body className="antialiased font-body bg-background text-foreground selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
