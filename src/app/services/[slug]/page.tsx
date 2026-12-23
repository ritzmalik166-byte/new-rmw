import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StartProject } from "@/components/home/StartProject";
import { HomeFaq } from "@/components/homepage/HomeFaq";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceLowerSections } from "@/components/services/ServiceLowerSections";
import { ServiceRouteSection } from "@/components/services/ServiceRouteSection";
import { pageMetadata, SERVICE_KEYWORDS } from "@/lib/seo";
import { getServiceLayout } from "@/lib/service-layout";
import { SERVICE_SEO } from "@/lib/service-seo";
import {
  getAllServices,
  getRelatedServices,
  getServiceBySlug,
} from "@/lib/services-data";
import { getSubServices } from "@/lib/sub-services-data";

export const revalidate = 3600;

const SERVICE_FAQ_TITLE = [{ text: "Questions at the" }, { text: "dhaba.", accent: true }];

export async function generateStaticParams() {
  const services = getAllServices();
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: { absolute: "Service Not Found | Ritz Media World" },
    };
  }

  const seo: { title: string; description: string; image?: string; ogTitle?: string; keywords?: string[] } =
    SERVICE_SEO[service.slug] ?? {
      title: `${service.name} | Ritz Media World`,
      description: service.shortDescription,
    };
  const socialTitle = seo.ogTitle ?? seo.title;
  const socialImage = seo.image ?? service.image;

  return {
    ...pageMetadata({
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords ?? SERVICE_KEYWORDS,
      path: `/services/${service.slug}`,
    }),
    openGraph: {
      title: socialTitle,
      description: seo.description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: seo.description,
      images: [socialImage],
    },
  };
}

export default async function SubServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service.slug, 3);
  const subServices = getSubServices(service.slug);
  const boardFromCapabilities = service.capabilities.some((cap) => cap.subService || cap.details);
  const boardFromSubs = !boardFromCapabilities && subServices.length >= 3;
  const layout = getServiceLayout(
    service,
    boardFromSubs ? subServices.length : service.capabilities.length,
  );

  return (
    <article className="sd-page">
      <ServiceHero
        service={{
          slug: service.slug,
          name: service.name,
          uppercaseName: service.uppercaseName,
          engine: service.engine,
          engineCategory: service.engineCategory,
          heroTitle: service.heroTitle,
          tagline: service.tagline,
          truckArt: service.truckArt,
        }}
      />
      <ServiceRouteSection
        service={{
          slug: service.slug,
          name: service.name,
          heading: service.heading,
          problemHeading: service.problemHeading,
          shortDescription: service.shortDescription,
          definitionLabel: service.definitionLabel,
          definitionText: service.definitionText,
          capabilities: service.capabilities,
        }}
        subServices={subServices.map((sub) => ({
          service: sub.service,
          slug: sub.slug,
          name: sub.name,
          intro: sub.intro,
          sectionTitles: sub.sections.map((section) => section.title),
        }))}
        layout={{
          problemSummary: layout.problemSummary,
          problemFlags: layout.problemFlags,
          planKicker: layout.planKicker,
          planTitle: layout.planTitle,
          planHeading: layout.planHeading,
          planLede: layout.planLede,
          planClosing: layout.planClosing,
          planCta: layout.planCta,
          queryLede: layout.queryLede,
          requirementsSign: layout.requirementsSign,
        }}
      />
      <ServiceLowerSections
        service={{
          slug: service.slug,
          name: service.name,
          process: service.process.slice(0, 4),
          stats: service.stats,
        }}
        layout={{
          wallKicker: layout.wallKicker,
          wallTitle: layout.wallTitle,
          wallHiddenHeading: layout.wallHiddenHeading,
          wallLede: layout.wallLede,
          processTitle: layout.processTitle,
          intentKicker: layout.intentKicker,
          intentTitle: layout.intentTitle,
          intentPoints: layout.intentPoints,
          intentTape: layout.intentTape,
          proofTitle: layout.proofTitle,
          proofHiddenHeading: layout.proofHiddenHeading,
          proofDisclaimer: layout.proofDisclaimer,
          hideProof: layout.hideProof,
        }}
        relatedServices={relatedServices.map((related) => ({
          slug: related.slug,
          name: related.name,
        }))}
      />
      <HomeFaq
        id="service-faq"
        kicker="KM 07"
        title={
          service.slug === "ai-services"
            ? [
                { text: layout.faqTitle.lead },
                { text: layout.faqTitle.accent, accent: true },
              ]
            : SERVICE_FAQ_TITLE
        }
        lede={null}
        faqs={layout.faqs.map((faq) => ({ q: faq.question, a: faq.answer }))}
      />
      <StartProject
        {...(service.slug === "print-advertising" /* || service.slug === "news-paper" */
          ? {
              title: "Get a Free Consultation for Your Newspaper & Print Advertising Campaign.",
              pills: [
                "Newspaper Advertising",
                "Print Advertising",
                "Magazine Advertising",
                "Media Planning",
              ],
            }
          : {})}
      />
    </article>
  );
}
