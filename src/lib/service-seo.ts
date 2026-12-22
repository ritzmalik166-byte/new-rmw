export type ServiceSeo = {
  title: string;
  description: string;
  image: string;
  ogTitle?: string;
  keywords?: string[];
};

const PRINT_ADVERTISING_SEO: ServiceSeo = {
  title: "Ritz Media World | Print Advertising Agency India",
  description:
    "Reach the right audience with Ritz Media World's print advertising services. From newspaper and magazine ads to creative design and strategic ad placement.",
  image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=80",
};

export const SERVICE_SEO: Record<string, ServiceSeo> = {
  "digital-marketing": {
    title: "Ritz Media World | Digital Marketing Agency India",
    description:
      "Grow your business with Ritz Media World's digital marketing services, including SEO, social media, PPC, and lead generation to reach the right audience.",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1400&q=80",
  },
  "creative-services": {
    title: "Ritz Media World | Creative Services Agency India",
    description:
      "Bring your brand to life with Ritz Media World's creative services, from logo and graphic design to branding, packaging, and print advertising solutions.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=80",
  },
  "print-advertising": PRINT_ADVERTISING_SEO,
  "news-paper": {
    ...PRINT_ADVERTISING_SEO,
    title: "Ritz Media World | Print and News Paper Advertising Agency India",
  },
  "radio-advertising": {
    title: "Ritz Media World | Radio Advertising Agency India",
    description:
      "Reach the right audience with Ritz Media World's radio advertising services. From creative scripts to FM ad placements, make your brand heard.",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1400&q=80",
  },
  "content-marketing": {
    title: "Content Marketing Agency in India | Ritz Media World",
    description:
      "Build your brand with SEO content, website copy, blogs, social media, email and content strategy designed to attract traffic, leads and long-term online growth.",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1400&q=80",
  },
  "web-designing-and-development": {
    title: "Website Design & Development Company in India | Ritz Media World",
    description:
      "Looking for a website design & development company in India? Ritz Media World builds responsive, SEO-friendly, WordPress, and custom websites.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    keywords: [
      "Website Development Company in India",
      " Website Design Agency",
      " Web Development Company in Noida",
      " WordPress Website Development",
      " Ecommerce Website Development",
      " Custom Website Development",
      " Responsive Website Design",
      " SEO-Friendly Website Development",
      " Landing Page Design Services",
      " UI UX Design Services",
      " Website Development Agency in Delhi NCR",
    ],
  },
  "celebrity-endorsements": {
    title: "Ritz Media World | Celebrity Endorsement Agency India",
    description:
      "Connect your brand with the right celebrities through Ritz Media World's endorsement services. Build trust, increase brand awareness, and reach new audiences.",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1400&q=80",
  },
  "influencer-marketing-agency-in-india": {
    title: "Ritz Media World | Influencer Marketing Agency India",
    description:
      "Partner with Ritz Media World for influencer marketing that connects your brand with the right creators, builds trust, boosts engagement, and drives results.",
    image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=1400&q=80",
  },
  "3d-rendering": {
    title: "3D Rendering Services | Ritz Media World",
    description:
      "Ritz Media World delivers premium 3D rendering and architectural visualization for real estate, interiors, exteriors, floor plans, townships and landscapes.",
    image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?auto=format&fit=crop&w=1400&q=80",
  },
  "ai-services": {
    title: "AI Services for Brands | Ritz Media World",
    description:
      "Explore AI services for brands, including AI creatives, brand videos, AI implementation and workflow automation to streamline work and strengthen your brand.",
    image: "https://ritzmediaworld.com/services/ai-services-logo.png",
  },
};
