import type { Blog } from "@/lib/blogs";
import { extractFaqsFromHtml, htmlToText } from "@/lib/blog-faq";
import { FOUNDERS, type Founder } from "@/lib/founders";
import { SEO_ORIGIN } from "@/lib/seo";
import { site } from "@/lib/site";

export type Crumb = { name: string; path: string };

const ORGANIZATION_ID = `${SEO_ORIGIN}/#organization`;
const ABOUT_URL = `${SEO_ORIGIN}/about.html`;

const ORGANIZATION = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Ritz Media World",
  url: SEO_ORIGIN,
  logo: { "@type": "ImageObject", url: `${SEO_ORIGIN}/logo.png` },
};

function founderJsonLd(founder: Founder) {
  const imageUrl = `${SEO_ORIGIN}${founder.photo.src}`;
  return {
    "@type": "Person",
    "@id": `${ABOUT_URL}#${founder.id}`,
    name: founder.name,
    alternateName: founder.alternateName,
    jobTitle: founder.jobTitle,
    description: founder.lede,
    url: ABOUT_URL,
    image: {
      "@type": "ImageObject",
      "@id": `${ABOUT_URL}#${founder.id}-image`,
      url: imageUrl,
      contentUrl: imageUrl,
      width: founder.photo.width,
      height: founder.photo.height,
      caption: founder.alt,
    },
    worksFor: { "@id": ORGANIZATION_ID },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Ritz Media World",
    alternateName: "RMW",
    url: `${SEO_ORIGIN}/`,
    logo: `${SEO_ORIGIN}/logo.png`,
    description: site.footer.blurb,
    foundingDate: "2008-08",
    founder: FOUNDERS.map(founderJsonLd),
    email: site.footer.email,
    telephone: "+91-9220516777",
    address: {
      "@type": "PostalAddress",
      streetAddress: "7th Floor, Tower A2, Corporate Park, Sector 142",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201305",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9220516777",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: "en",
    },
    sameAs: [
      "https://www.facebook.com/ritzmediaworld/",
      "https://twitter.com/ritzmediaworld",
      "https://www.instagram.com/ritzmediaworld/",
      "https://www.youtube.com/@ritzmediaworld",
      "https://www.linkedin.com/company/ritzmediaworld/",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SEO_ORIGIN}/#website`,
    name: "Ritz Media World",
    url: `${SEO_ORIGIN}/`,
    publisher: { "@id": ORGANIZATION_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SEO_ORIGIN}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function aboutPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${ABOUT_URL}#webpage`,
    url: ABOUT_URL,
    name: "About Ritz Media World",
    isPartOf: { "@id": `${SEO_ORIGIN}/#website` },
    mainEntity: { "@id": ORGANIZATION_ID },
    mentions: FOUNDERS.map(({ id }) => ({ "@id": `${ABOUT_URL}#${id}` })),
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SEO_ORIGIN}${crumb.path}`,
    })),
  };
}

export function articleJsonLd(blog: Blog, isCaseStudy: boolean) {
  const pageUrl = `${SEO_ORIGIN}/${blog.slug}`;
  const bodyText = htmlToText(blog.content);
  const keywords = blog.keywords
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    url: pageUrl,
    headline: blog.title,
    description: blog.excerpt || bodyText.slice(0, 160) || undefined,
    image: blog.image ? [blog.image] : undefined,
    datePublished: blog.createdAt ?? undefined,
    dateModified: blog.updatedAt ?? blog.createdAt ?? undefined,
    author: ORGANIZATION,
    publisher: ORGANIZATION,
    keywords: keywords.length ? keywords.join(", ") : undefined,
    articleSection: isCaseStudy ? "Case Study" : "Blog",
    wordCount: bodyText ? bodyText.split(" ").length : undefined,
    inLanguage: "en",
  };
}

export function blogFaqJsonLd(blog: Blog) {
  const faqs = extractFaqsFromHtml(blog.content);
  if (!faqs.length) return null;

  const pageUrl = `${SEO_ORIGIN}/${blog.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function faqPageJsonLd(faqs: readonly { q: string; a: string }[], path = "/") {
  const pageUrl = `${SEO_ORIGIN}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
