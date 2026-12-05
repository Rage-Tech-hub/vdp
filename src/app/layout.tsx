import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource-variable/manrope";
import "lenis/dist/lenis.css";
import "./globals.css";
import { BookingProvider } from "@/components/BookingContext";
import Cursor from "@/components/Cursor";
import FloatingActions from "@/components/FloatingActions";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  metadataBase: new URL("https://vdp.ng"),
  title: {
    default: "Villas De Paradis — Luxury homes in Abuja, 30% below market",
    template: "%s — Villas De Paradis",
  },
  description:
    "Own a world-class villa, apartment or maisonette in Abuja at 30% below the prevailing market rate. Flexible 12–18 month payment plans. Book a private inspection today.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Villas De Paradis — You don't have to be the President to live in a villa",
    description:
      "Luxury homes in Katampe, Dakibyu, Durumi, Gudu and Games Village. 30% below market. Pay over 18 months.",
    url: "https://vdp.ng",
    siteName: "Villas De Paradis",
    images: [{ url: "/properties/estate-streetscape.jpg", width: 2048, height: 1152 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Villas De Paradis — Luxury homes in Abuja",
    description: "30% below market. Pay over 18 months. Book a private inspection.",
    images: ["/properties/estate-streetscape.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Villas De Paradis",
  alternateName: "VDP",
  description:
    "Developers of world-class villas, apartments and maisonettes in Abuja, offered at 30% below the prevailing market rate with 12–18 month payment plans.",
  url: "https://vdp.ng",
  email: "enquiries@vdp.ng",
  telephone: "+2347001239004",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Opposite Human Rights Radio Mast, Games Village",
    addressLocality: "Abuja",
    addressCountry: "NG",
  },
  areaServed: "Abuja, Nigeria",
  sameAs: [
    "https://facebook.com/VillasDeParadisNG/",
    "https://instagram.com/villasdeparadis",
    "https://twitter.com/VillasDeP",
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Apartment", name: "2 & 3 bedroom apartments" } },
    { "@type": "Offer", itemOffered: { "@type": "Apartment", name: "3 & 4 bedroom maisonette duplexes" } },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* App chrome lives here so every page shares navigation, the booking
            context, smooth scroll and the floating conversion paths. */}
        <BookingProvider>
          <SmoothScroll />
          <Cursor />
          <Header />
          <main id="main">{children}</main>
          <FloatingActions />
        </BookingProvider>

        {/* Fine print-like grain: a tactile surface under the whole site. */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[80] opacity-[0.035] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
