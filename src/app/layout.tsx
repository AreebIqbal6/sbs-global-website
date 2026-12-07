import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { LiquidGlassCursor } from "@/components/LiquidGlassCursor";
import { SITE_CONFIG } from "@/data/sbs-data";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A4D33",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: `${SITE_CONFIG.name} | International Accord, Social/ESG & ISO Consultancy`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "SBS Globals",
    "International Accord consultancy",
    "Pakistan Accord consultancy",
    "Social compliance ESG consultancy",
    "GRI sustainability compliance Pakistan",
    "HRDD Human Rights Due Diligence Pakistan",
    "FEBS Fire Electrical Building Safety",
    "ISO 9001 14001 45001 50001 consultancy Pakistan",
    "ISO consultancy Riyadh Saudi Arabia",
    "Faisalabad textile compliance consultancy",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.domain }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | International Accord, Social/ESG & Management Systems Consultancy`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "SBS Globals — International Accord, Social/ESG & Management Systems Consultancy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | International Accord & ESG Compliance Consultancy`,
    description: SITE_CONFIG.description,
    images: ["/images/og-image.png"],
  },
  icons: {
    icon: [{ url: "/favicon.jpg", type: "image/jpeg" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_CONFIG.name,
  legalName: SITE_CONFIG.legalName,
  url: SITE_CONFIG.domain,
  logo: `${SITE_CONFIG.domain}/images/sbs-logo.png`,
  image: `${SITE_CONFIG.domain}/images/og-image.png`,
  description: SITE_CONFIG.description,
  email: SITE_CONFIG.emails.primary,
  telephone: SITE_CONFIG.phones.pakistanPrimary,
  areaServed: ["Pakistan", "Saudi Arabia", "South Asia", "Middle East"],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Office # 02, 2nd Floor, NBP Plaza, Millat Chowk",
      addressLocality: "Faisalabad",
      addressCountry: "PK",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Riverwalk, Hussain Ibn Ali Road, Taawun",
      addressLocality: "Riyadh",
      addressCountry: "SA",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-liquid-backdrop.jpg"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-ink antialiased selection:bg-pine selection:text-white">
        <SmoothScrollProvider />
        <LiquidGlassCursor />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-pine focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Header />
        <main id="main-content" className="flex-1 w-full">
          {children}
        </main>
        <Footer />
        <Toaster position="bottom-right" richColors closeButton />
      </body>
    </html>
  );
}
