import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import ClientEffects from "@/components/ClientEffects";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

// Ganti dengan URL domain asli, atau set env NEXT_PUBLIC_SITE_URL saat deploy.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://umar.dev";
const SITE_NAME = "Umar Al Idrus — AI Native Engineer";
const SITE_DESCRIPTION =
  "Portfolio Umar Al Idrus — AI Native Engineer. Membangun aplikasi web & mobile yang rapi, cepat, dan terstruktur — dari ide hingga produksi, disusun bersama AI di setiap langkah.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s | Umar Al Idrus",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Umar Al Idrus",
    "AI Native Engineer",
    "Software Engineer",
    "Portfolio",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "REST API",
    "Web Developer Indonesia",
  ],
  authors: [{ name: "Umar Al Idrus", url: SITE_URL }],
  creator: "Umar Al Idrus",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Umar Al Idrus",
  url: SITE_URL,
  jobTitle: "AI Native Engineer",
  description: SITE_DESCRIPTION,
  email: "mailto:umaruidrus1@gmail.com",
  // TODO: setelah profil GitHub/LinkedIn asli diketahui, tambahkan di sini:
  // sameAs: ["https://github.com/...", "https://linkedin.com/in/..."],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${spaceMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen antialiased text-brand-dark selection:bg-brand-lime selection:text-black">
        <ClientEffects />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
