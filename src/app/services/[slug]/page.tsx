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
  const layout = getServiceLayout(service);

  return (
    <article className="sd-page">
      <ServiceHero service={service} />
      <ServiceRouteSection service={service} subServices={getSubServices(service.slug)} />
      <ServiceLowerSections service={service} relatedServices={relatedServices} />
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
