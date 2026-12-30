import { SEO_ORIGIN } from "@/lib/seo";

/** Rich Organization + ProfessionalService JSON-LD schema rendered in the root layout. */
export function professionalServiceJsonLd() {
  const orgId = `${SEO_ORIGIN}/#organization`;
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId,
    name: "Ritz Media World",
    alternateName: "RMW",
    url: `${SEO_ORIGIN}/`,
    description:
      "Ritz Media World is an independent creative advertising, branding, digital marketing and media agency founded in 2008 and headquartered in Noida, Delhi NCR, serving brands across India with creative campaigns, digital marketing, SEO, social media, film production, 3D rendering and AI solutions.",
    foundingDate: "2008-08",
    email: "info@ritzmediaworld.com",
    telephone: "+91-7290002168",
    logo: {
      "@type": "ImageObject",
      "@id": `${SEO_ORIGIN}/#logo`,
      url: `${SEO_ORIGIN}/logo.png`,
      contentUrl: `${SEO_ORIGIN}/logo.png`,
      caption: "Ritz Media World logo",
    },
    image: [
      {
        "@type": "ImageObject",
        url: `${SEO_ORIGIN}/hero-section/truck-drive.png`,
        caption: "Ritz Media World - Creative Advertising, Branding and Digital Marketing Agency in India",
      },
      {
        "@type": "ImageObject",
        url: `${SEO_ORIGIN}/trucks/rmw-billboard-truck.webp`,
        caption: "Ritz Media World truck carrying a Free Consultation billboard",
      },
      {
        "@type": "ImageObject",
        url: `${SEO_ORIGIN}/s6/black-and-white-avenue.jpg`,
        caption: "Black and White Avenue - real estate campaign by Ritz Media World",
      },
      {
        "@type": "ImageObject",
        url: `${SEO_ORIGIN}/s6/risland-sky-mansion.png`,
        caption: "Risland Sky Mansion - The art of living in harmony, campaign by Ritz Media World",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "7th Floor, Tower A2, Corporate Park, Sector 142",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201305",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Noida" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
      { "@type": "Country", name: "India" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-7290002168",
        email: "info@ritzmediaworld.com",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-9220516777",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
    ],
    founder: [
      {
        "@type": "Person",
        name: "Ritz Malik",
        alternateName: "Ritesh Malik",
        jobTitle: "Founder & Promoter",
        url: `${SEO_ORIGIN}/about.html`,
        image: {
          "@type": "ImageObject",
          url: `${SEO_ORIGIN}/about/founder-portrait.png`,
          caption: "Ritz Malik, founder of Ritz Media World since 2008",
        },
        worksFor: { "@id": orgId },
      },
      {
        "@type": "Person",
        name: "Satvinder Kaur",
        jobTitle: "Co-Founder",
        url: `${SEO_ORIGIN}/about.html`,
        image: {
          "@type": "ImageObject",
          url: `${SEO_ORIGIN}/about/cofounder-portrait.png`,
          caption: "Satvinder Kaur, co-founder of Ritz Media World",
        },
        worksFor: { "@id": orgId },
      },
    ],
    award: "Best Creative Agency (Real Estate) in Delhi NCR - Big FM, 2025",
    knowsAbout: [
      "Creative Advertising",
      "Brand Strategy",
      "Digital Marketing",
      "Search Engine Optimization",
      "Social Media Marketing",
      "Media Planning and Buying",
      "Film Production",
      "3D Rendering",
      "Real Estate Marketing",
      "AI Content",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Ritz Media World Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Creative Services" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Content Marketing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Celebrity Endorsements" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Influencer Marketing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Digital Marketing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Development" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Print Advertising" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Radio Advertising" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "3D Rendering Services" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Services" } },
      ],
    },
    sameAs: [
      "https://www.facebook.com/RitzMediaWorld/",
      "https://www.instagram.com/ritzmediaworld/",
      "https://www.linkedin.com/company/ritz-media-world/",
      "https://x.com/ritzmediaworld",
      "https://www.youtube.com/@ritzmediaworld",
    ],
  };
}
