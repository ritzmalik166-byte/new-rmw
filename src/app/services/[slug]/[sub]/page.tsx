import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StartProject } from "@/components/home/StartProject";
import { SubServiceHero } from "@/components/sub-service/SubServiceHero";
import { SubServiceRoute } from "@/components/sub-service/SubServiceRoute";
import { SubServiceSiblings } from "@/components/sub-service/SubServiceSiblings";
import { pageMetadata } from "@/lib/seo";
import { getServiceBySlug } from "@/lib/services-data";
import { SUB_SERVICES, getSubService, getSubServices, subServiceHref } from "@/lib/sub-services-data";


const BLOCKED_SUB_SERVICES = new Set([
  // Digital Marketing
  "digital-marketing/search-engine-optimization-seo",
  "digital-marketing/ppc-google-ads-agency",
  "digital-marketing/social-media-management",
  "digital-marketing/orm-in-digital-marketing",
  "digital-marketing/lead-generation",
  "digital-marketing/brand-awareness",

  // Creative Services
  "creative-services/branding-and-identity-development",
  "creative-services/graphic-designing",
  "creative-services/logo-design",
  "creative-services/print-advertisement-design",
  "creative-services/packaging-design",

  // Radio Advertising
  "radio-advertising/advertisement-concept-development",
  "radio-advertising/scriptwriting",
  "radio-advertising/voiceover-casting",
  "radio-advertising/recording-and-production",
  "radio-advertising/media-planning-and-buying",
  "radio-advertising/radio-cost-negotiation-india",

  // Content Marketing
  "content-marketing/customized-content-strategy",
  "content-marketing/email-and-newsletters-marketing",
  "content-marketing/asset-creation-and-infographics",
  "content-marketing/content-promotion-and-optimization",

  // Web Designing and Development
  "web-designing-and-development/ui-ux-design",

  // Celebrity Endorsements
  "celebrity-endorsements/celebrity-identification-services",
  "celebrity-endorsements/negotiating-contracts",
  "celebrity-endorsements/campaign-integration",
  "celebrity-endorsements/creative-collaboration",
  "celebrity-endorsements/public-relations",
  "celebrity-endorsements/legal-compliance",

  // Influencer Marketing
  "influencer-marketing-agency-in-india/identification-influence-marketing-agency",
  "influencer-marketing-agency-in-india/cost-benefit-analysis",
  "influencer-marketing-agency-in-india/terms-negotiations",
  "influencer-marketing-agency-in-india/creative-collaboration",
  "influencer-marketing-agency-in-india/campaign-integration",
  "influencer-marketing-agency-in-india/messaging-optimization",

   // 3D Rendering
  "3d-rendering/3d-exterior-rendering",
  "3d-rendering/3d-interior-rendering",
  "3d-rendering/aerial-township",
  "3d-rendering/3d-floor-plan-rendering",
  "3d-rendering/amenity-landscape-rendering",

  // Web Designing and Development
  "web-designing-and-development/custom-design-development",
  "web-designing-and-development/e-commerce-web-designing",
  "web-designing-and-development/landing-page-development-services",
  "web-designing-and-development/wordpress-web-designing",

  // Print Advertising
  "print-advertising/advertisement-designing",
  "print-advertising/ad-placements",
  "print-advertising/copywriting",
  "print-advertising/negotiating-rates",
  "print-advertising/ad-size-optimization",
  "print-advertising/advertisement-scheduling",
]);

const isBlockedSubService = (slug: string, sub: string) =>
  BLOCKED_SUB_SERVICES.has(`${slug}/${sub}`);

export const dynamicParams = false;

type Params = Promise<{ slug: string; sub: string }>;

export function generateStaticParams() {
  return SUB_SERVICES
    .filter((sub) => !isBlockedSubService(sub.service, sub.slug))
    .map((sub) => ({
      slug: sub.service,
      sub: sub.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug, sub: subSlug } = await params;

  if (isBlockedSubService(slug, subSlug)) {
    notFound();
  }

  const sub = getSubService(slug, subSlug);
  if (!sub) return { title: { absolute: "Service Not Found | Ritz Media World" } };

  return {
    ...pageMetadata({
      title: sub.metaTitle,
      description: sub.description,
      keywords: [...sub.keywords, "Ritz Media World"],
      path: subServiceHref(sub),
    }),
    openGraph: { title: sub.metaTitle, description: sub.description, images: [sub.cover] },
  };
}

export default async function SubServiceDetailPage({ params }: { params: Params }) {
  const { slug, sub: subSlug } = await params;

  if (isBlockedSubService(slug, subSlug)) {
    notFound();
  }

  const service = getServiceBySlug(slug);
  const sub = getSubService(slug, subSlug);

  if (!service || !sub) notFound();

  const siblings = getSubServices(service.slug);

  return (
    <article className="sd-page ssd-page">
      <SubServiceHero service={service} sub={sub} stop={siblings.indexOf(sub) + 1} total={siblings.length} />
      <SubServiceRoute sub={sub} />
      <SubServiceSiblings service={service} current={sub} siblings={siblings} />
      <StartProject />
    </article>
  );
}
