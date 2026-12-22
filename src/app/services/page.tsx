import type { Metadata } from "next";
import { StartProject } from "@/components/home/StartProject";
import { ServicesContentMarketing } from "@/components/services/ServicesContentMarketing";
import { ServicesCreative } from "@/components/services/ServicesCreative";
import { ServicesDigitalMarketing } from "@/components/services/ServicesDigitalMarketing";
import { ServicesAi } from "@/components/services/ServicesAi";
import { ServicesEngineBanner } from "@/components/services/ServicesEngineBanner";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesIndustries } from "@/components/services/ServicesIndustries";
import { ServicesRadio } from "@/components/services/ServicesRadio";
import { ServicesRendering } from "@/components/services/ServicesRendering";
import { ServicesStarPower } from "@/components/services/ServicesStarPower";
import { ServicesWebPrint } from "@/components/services/ServicesWebPrint";
import { pageMetadata, SERVICE_KEYWORDS } from "@/lib/seo";
import "@/styles/services/hero.css";
import "@/styles/services/engine-banner.css";
import "@/styles/services/creative.css";
import "@/styles/services/content.css";
import "@/styles/services/star-power.css";
import "@/styles/services/digital-marketing.css";
import "@/styles/services/web-print.css";
import "@/styles/services/web-mockup.css";
import "@/styles/services/radio.css";
import "@/styles/services/render.css";
import "@/styles/services/ai.css";
import "@/styles/services/industries.css";
import "@/styles/services/explore.css";
import "@/styles/services/responsive.css";
import { SHOW_AI_SERVICES } from "@/lib/feature-flags";

const baseMetadata = pageMetadata({
  title: "Advertising & Digital Services | Ritz Media World Delhi-NCR",
  description:
    "Explore Ritz Media World's full-service solutions in creative, digital, print, radio, and 3D rendering, designed to grow your brand and drive real results.",
  keywords: SERVICE_KEYWORDS,
  path: "/services",
  image: {
    url: "/logo.png",
    width: 380,
    height: 480,
    alt: "Ritz Media World services: creative, digital, print, radio and 3D rendering",
  },
});

export const metadata: Metadata = {
  ...baseMetadata,
  twitter: {
    ...baseMetadata.twitter,
    creator: "@ritzmediaworld",
    description:
      "Full-service creative, digital, print, radio, and 3D rendering solutions to grow your brand and drive real results.",
    images: [
      {
        url: "/logo.png",
        alt: "Ritz Media World services: creative, digital, print, radio and 3D rendering",
      },
    ],
  },
};

export default function ServicesPage() {
  /* A single root element: ServicesWebPrint pins its previous sibling into a
     GSAP pin-spacer, so React must not remove the sections one by one. */
  return (
    <div className="svc-page">
      <ServicesHero />
      <ServicesEngineBanner
        id="brand"
        index="01"
        kicker="Engine One"
        title="Brand & Creative"
        copy="Branding, design, content, and celebrity and influencer partnerships that help people notice, remember, and trust your brand."
        km="KM 01 – 04"
      />
      <ServicesCreative />
      <ServicesContentMarketing />
      <ServicesStarPower />
      <ServicesEngineBanner
        id="digital"
        index="02"
        kicker="Engine Two"
        title="Digital & Media"
        copy="Digital marketing, web development, and print and radio advertising, planned together so every channel reaches the right audience and turns attention into enquiries."
        km="KM 05 – 08"
        tone="#1457a8"
        border="scallop"
      />
      <ServicesDigitalMarketing />
      <ServicesWebPrint />
      <ServicesRadio />
      <ServicesEngineBanner
        id="film"
        index="03"
        kicker="Engine Three"
        title="3D Rendering Services"
        copy="Photorealistic renders that show a project before it’s built, with the detail and clarity needed to make confident decisions."
        km="KM 09 – 10"
        tone="#167a7d"
        border="scallop"
      />
      <ServicesRendering />
      {SHOW_AI_SERVICES ? <ServicesAi /> : null}
      <ServicesIndustries />
      <StartProject />
    </div>
  );
}
