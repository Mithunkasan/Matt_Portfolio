"use client";

import React from "react";
import { companyDetails } from "@/data/portfolioData";

export function StructuredData() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": companyDetails.name,
    "url": "https://www.mattengineeringsolutions.com",
    "logo": "https://www.mattengineeringsolutions.com/favicon.ico",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": companyDetails.phone,
      "contactType": "customer service",
      "email": companyDetails.email,
      "availableLanguage": ["en", "ta", "ml"]
    },
    "sameAs": [
      "https://www.facebook.com/mattenggsolutions",
      "https://www.instagram.com/mattengineering",
      "https://www.linkedin.com/company/mattengineeringsolutions",
      "https://x.com/mattenggsoln"
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": companyDetails.name,
    "image": "https://www.mattengineeringsolutions.com/favicon.ico",
    "telephone": companyDetails.phone,
    "email": companyDetails.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "3rd Floor, Pillars Gate, Vadasery",
      "addressLocality": "Kanyakumari",
      "addressRegion": "Tamil Nadu",
      "postalCode": "629001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 8.0883,
      "longitude": 77.5385
    },
    "url": "https://www.mattengineeringsolutions.com"
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": "https://www.mattengineeringsolutions.com",
    "name": companyDetails.name,
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.mattengineeringsolutions.com/?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
