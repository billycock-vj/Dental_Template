import type { Metadata } from "next";
import "./globals.css";
import { clinicData } from "@/lib/clinic";

export const metadata: Metadata = {
  title: `${clinicData.name} | Clínica Dental en ${clinicData.district}, Lima`,
  description: clinicData.description,
  keywords: [
    "clínica dental Comas",
    "dentista Comas",
    "ortodoncia Comas",
    "odontología pediátrica Comas",
    "brackets Comas",
    "dentista Lima",
    clinicData.name,
  ],
  authors: [{ name: clinicData.name }],
  openGraph: {
    title: `${clinicData.name} | Clínica Dental en ${clinicData.district}`,
    description: clinicData.description,
    url: clinicData.url,
    siteName: clinicData.name,
    locale: "es_PE",
    type: "website",
    images: [{ url: clinicData.images.hero, width: 800, height: 600, alt: clinicData.name }],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: clinicData.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${clinicData.url}#dentist`,
    name: clinicData.name,
    description: clinicData.description,
    url: clinicData.url,
    telephone: `+51${clinicData.phone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinicData.address,
      addressLocality: clinicData.district,
      addressRegion: clinicData.city,
      addressCountry: "PE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -11.934,
      longitude: -77.062,
    },
    areaServed: {
      "@type": "City",
      name: clinicData.district,
      containedInPlace: { "@type": "City", name: clinicData.city },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: clinicData.rating,
      reviewCount: clinicData.reviewsCount,
      bestRating: 5,
    },
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
  };

  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white text-slate-800 antialiased">{children}</body>
    </html>
  );
}
