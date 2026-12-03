import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/constants";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0d1422",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Arunkumar M — AI Creator + Developer | Software & 3D Web Engineering",
    template: "%s | Arunkumar M",
  },
  description:
    "AI Creator + Developer. Portfolio of Arunkumar M, AI & Data Science undergraduate at Rajalakshmi Institute of Technology, Chennai. Full-Stack, AI, and Interactive 3D Web Engineering.",
  keywords: [
    "Arunkumar M",
    "AI Creator",
    "Software Developer",
    "AI and Data Science",
    "Creative Technologist",
    "Three.js Portfolio",
    "Next.js Developer",
    "Chennai",
    "Rajalakshmi Institute of Technology",
    "VYNORA",
    "ATLANTIS AI",
    "SparkCakes",
  ],
  authors: [{ name: "Arunkumar M", url: SITE_URL }],
  creator: "Arunkumar M",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Arunkumar M — AI Creator + Developer",
    title: "Arunkumar M — Building Digital Experiences at the Intersection of Engineering & Imagination",
    description:
      "AI & Data Science undergraduate exploring software engineering, intelligent systems, and immersive 3D web experiences.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Arunkumar M — AI Creator + Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arunkumar M — Software Developer & Creative Technologist",
    description:
      "AI & Data Science undergraduate exploring software engineering, intelligent systems, and immersive 3D web experiences.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark h-full`}
    >
      <body className="min-h-full bg-[#0d1422] text-slate-50 antialiased selection:bg-sky-400/25 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
