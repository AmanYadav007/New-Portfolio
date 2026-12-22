import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const viewport: Viewport = {
  themeColor: "#09090b",
};

const title = "Aman Yadav | Product Engineer, Real-time AI";
const description =
  "Product engineer building real-time AI products end to end. Founder of BwithU, an AI companion you video-call in the browser. Full-stack at Spotter AI. Mumbai, open to relocating to Seattle.";

export const metadata: Metadata = {
  metadataBase: new URL("https://amanypolio.netlify.app/"),
  title: { default: title, template: "%s | Aman Yadav" },
  description,
  keywords: ["Aman Yadav", "Product Engineer", "Real-time AI", "Voice AI", "AI avatars", "BwithU", "Full-Stack", "TypeScript", "Python"],
  authors: [{ name: "Aman Yadav", url: "https://www.linkedin.com/in/aman-yadav-9144021a3/" }],
  creator: "Aman Yadav",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title,
    description,
    siteName: "Aman Yadav",
    images: [{ url: "/images/me/og.jpg", width: 1200, height: 630, alt: "Aman Yadav working on his laptop" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/me/og.jpg"],
  },
  icons: {
    icon: "/images/favicon/favicon.ico",
    shortcut: "/images/favicon/favicon.ico",
    apple: "/images/favicon/apple-touch-icon.png",
  },
  manifest: "/images/favicon/site.webmanifest",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
