export type ServiceSeo = {
  title: string;
  description: string;
  image: string;
  ogTitle?: string;
  keywords?: string[];
};

const PRINT_ADVERTISING_SEO: ServiceSeo = {
  title: "Ritz Media World | Print and News Paper Advertising Agency India",
  description:
    "Reach the right audience with Ritz Media World's print advertising services. From newspaper and magazine ads to creative design and strategic ad placement.",
  image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=80",
  keywords: [
    "Newspaper Advertising Agency in Noida",
    "Newspaper Advertising Agency in India",
    "Print Advertising Agency in Noida",
    "Newspaper Ad Booking Agency",
    "Newspaper Advertisement Booking",
    "Newspaper Ad Design Services",
    "Newspaper Advertising Rates",
    "Newspaper Advertising in Delhi NCR",
    "Magazine Advertising Agency",
    "Print Media Advertising Services",
  ],
};

export const SERVICE_SEO: Record<string, ServiceSeo> = {
  "digital-marketing": {
    title: "Ritz Media World | Digital Marketing Agency India",
    description:
      "Grow your business with Ritz Media World's digital marketing services, including SEO, social media, PPC, and lead generation to reach the right audience.",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1400&q=80",
    keywords: [
      "Digital Marketing Agency in Noida",
      "Digital Marketing Company in Noida",
      "Digital Marketing Services in Noida",
      "Digital Marketing Agency in Delhi NCR",
      "Digital Marketing Company in Delhi NCR",
      "SEO Services in Noida",
      "Social Media Marketing Services",
      "PPC Advertising Services",
      "Google Ads Agency in Noida",
      "Lead Generation Services",
    ],
  },
  "creative-services": {
    title: "Creative Services Agency in India | Ritz Media World",
    description:
      "Bring your brand to life with Ritz Media World's creative services, from logo and graphic design to branding, packaging, and print advertising solutions.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=80",
    keywords: [
      "Creative Agency in Noida",
      "Creative Services in Noida",
      "Creative Advertising Agency in Noida",
      "Creative Agency in Delhi NCR",
      "Branding Agency in Noida",
      "Graphic Design Services in Noida",
      "Logo Design Company in Noida",
      "Print Advertising Agency in Noida",
      "Newspaper Ad Design Services",
      "Packaging Design Agency in India",
    ],
  },
  "print-advertising": PRINT_ADVERTISING_SEO,
  // "news-paper": PRINT_ADVERTISING_SEO,
  "radio-advertising": {
    title: "Ritz Media World | Radio Advertising Agency India",
    description:
      "Reach the right audience with Ritz Media World's radio advertising services. From creative scripts to FM ad placements, make your brand heard.",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1400&q=80",
    keywords: [
      "Radio Advertising Agency in Noida",
      "Radio Advertising Agency in India",
      "FM Radio Advertising Agency",
      "Radio Advertising Services in Delhi NCR",
      "Radio Advertising Company in Noida",
      "FM Advertising Services in India",
      "Radio Ad Production Company",
      "Radio Media Planning Services",
      "FM Radio Ad Booking",
      "Radio Jingle Production",
    ],
  },
  "content-marketing": {
    title: "Content Marketing Agency in India | Ritz Media World",
    description:
      "Build your brand with SEO content, website copy, blogs, social media, email and content strategy designed to attract traffic, leads and long-term online growth.",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1400&q=80",
    keywords: [
      "Content Marketing Agency in Noida",
      "Content Marketing Company in Noida",
      "Content Marketing Services in Noida",
      "Content Marketing Agency in Delhi NCR",
      "SEO Content Writing Services",
      "Website Content Writing Services",
      "Blog Writing Services in Noida",
      "Professional Content Writing Agency",
      "Copywriting Services in Noida",
      "Content Strategy Services",
    ],
  },
  "web-designing-and-development": {
    title: "Website Design & Development Company in India | Ritz Media World",
    description:
      "Looking for a website design & development company in India? Ritz Media World builds responsive, SEO-friendly, WordPress, and custom websites.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    keywords: [
      "Web Designing Company in Noida",
      "Website Development Company in Noida",
      "Web Design Company in Noida",
      "Website Designing Services in Noida",
      "Web Development Company in Delhi NCR",
      "Custom Website Development Services",
      "WordPress Website Development Company",
      "eCommerce Website Development Company",
      "UI UX Design Services",
      "Landing Page Development Services",
    ],
  },
  "celebrity-endorsements": {
    title: "Ritz Media World | Celebrity Endorsement Agency India",
    description:
      "Connect your brand with the right celebrities through Ritz Media World's endorsement services. Build trust, increase brand awareness, and reach new audiences.",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1400&q=80",
    keywords: [
      "Celebrity Endorsement Agency in India",
      "Celebrity Endorsement Agency in Noida",
      "Celebrity Endorsement Services in Delhi NCR",
      "Bollywood Celebrity Endorsement Agency",
      "Celebrity Management Agency in India",
      "Celebrity Brand Promotion Services",
      "Brand Ambassador Agency in India",
      "Celebrity Marketing Agency in Noida",
      "Celebrity Advertising Agency in Delhi NCR",
      "Celebrity Campaign Management",
    ],
  },
  "influencer-marketing-agency-in-india": {
    title: "Ritz Media World | Influencer Marketing Agency India",
    description:
      "Partner with Ritz Media World for influencer marketing that connects your brand with the right creators, builds trust, boosts engagement, and drives results.",
    image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=1400&q=80",
    keywords: [
      "Influencer Marketing Agency in India",
      "Influencer Marketing Agency in Noida",
      "Influencer Marketing Company in India",
      "Influencer Marketing Services in Delhi NCR",
      "Social Media Influencer Marketing Agency",
      "Instagram Influencer Marketing Agency",
      "YouTube Influencer Marketing Agency",
      "Micro Influencer Marketing Agency",
      "Influencer Campaign Management",
      "Creator Marketing Agency in India",
    ],
  },
  "3d-rendering": {
    title: "3D Rendering Services | Ritz Media World",
    description:
      "Ritz Media World delivers premium 3D rendering and architectural visualization for real estate, interiors, exteriors, floor plans, townships and landscapes.",
    image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?auto=format&fit=crop&w=1400&q=80",
    keywords: [
      "3D Rendering Services in India",
      "3D Rendering Company in Noida",
      "3D Rendering Services in Noida",
      "Architectural Visualization Services in India",
      "Real Estate 3D Rendering Services",
      "3D Exterior Rendering Services",
      "3D Interior Rendering Services",
      "3D Floor Plan Rendering Services",
      "3D Walkthrough Animation Services",
      "3D Rendering Company in Delhi NCR",
    ],
  },
  "ai-services": {
    title: "AI Services for Brands | Ritz Media World",
    description:
      "Explore AI services for brands, including AI creatives, brand videos, AI implementation and workflow automation to streamline work and strengthen your brand.",
    image: "https://ritzmediaworld.com/services/ai-services-logo.png",
    keywords: [
      "AI Services Company in India",
      "AI Services Agency in Noida",
      "AI Solutions Company in India",
      "AI Automation Services in India",
      "AI Creative Agency in Noida",
      "AI Video Production Company in India",
      "AI Generated Content Services",
      "AI Workflow Automation Services",
      "AI Implementation Services for Businesses",
      "AI Marketing Agency in India",
    ],
  },
};
