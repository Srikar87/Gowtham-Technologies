import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Best Chip Level Laptop Repair in Vijayawada | Gowtham Technologies",
  description: "Professional Laptop, Desktop, Motherboard & Data Recovery Services in Vijayawada. Expert Chip-Level Repairs, BGA Rework and Hardware Upgrades. Call Now.",
  keywords: "chip level repair vijayawada, laptop repair vijayawada, motherboard repair vijayawada, data recovery vijayawada, BGA repair vijayawada, computer repair near me",
  authors: [{ name: "Gowtham Technologies" }],
  formatDetection: {
    telephone: true,
  },
  openGraph: {
    title: "Best Chip Level Laptop Repair in Vijayawada | Gowtham Technologies",
    description: "Expert Laptop, Desktop, Motherboard & Data Recovery Services. Advanced chip-level diagnostic laboratory in Vijayawada.",
    url: "https://gowthamtechnologies.com",
    siteName: "Gowtham Technologies",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Inject local business structured schema to rank locally in Vijayawada
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Gowtham Technologies",
    "image": "https://gowthamtechnologies.com/hero-bg.jpg",
    "telephone": "+919014386595",
    "url": "https://gowthamtechnologies.com",
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Beside main road, Vijayawada",
      "addressLocality": "Vijayawada",
      "addressRegion": "Andhra Pradesh",
      "postalCode": "520001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 16.506174,
      "longitude": 80.648015
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:30",
      "closes": "20:00"
    },
    "sameAs": [
      "https://wa.me/919014386595"
    ]
  };

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 selection:bg-accent-blue/30 selection:text-white pb-16 md:pb-0">
        {children}
      </body>
    </html>
  );
}
