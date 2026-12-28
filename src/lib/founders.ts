/* Shared by the About page, the Organization schema and the image sitemap. */

export type Founder = {
  id: string;
  name: string;
  alternateName?: string;
  jobTitle: string;
  /** Photo for search engines and AI tools (schema, image sitemap); not shown on the page. */
  photo: { src: string; width: number; height: number };
  /** Artwork shown on the About page. */
  portrait: string;
  alt: string;
  kicker: string;
  title: [string, string];
  role: string;
  lede: string;
};

export const FOUNDERS: Founder[] = [
  {
    id: "ritz-malik",
    name: "Ritz Malik",
    alternateName: "Ritesh Malik",
    jobTitle: "Founder & Promoter",
    photo: { src: "/founders/ritesh-malik.jpg", width: 1200, height: 750 },
    portrait: "/about/founder-portrait.png",
    alt: "Ritz Malik, founder of Ritz Media World since 2008",
    kicker: "Founder details & journey",
    title: ["The Visionary", "Behind the Wheel"],
    role: "Ritz Malik · Founder & Promoter, Ritz Media World & Creative Thinks Media",
    lede: "Mr. Ritz Malik founded Ritz Media World in August 2008 with a simple belief: brands deserve ideas built on insight, not assumption. For 18 years, he has shaped the agency's vision and creative direction, growing it into a full-service creative, digital, and media partner, and he also founded Creative Thinks Media. He believes brands win through clear, authentic storytelling.",
  },
  {
    id: "satvinder-kaur",
    name: "Satvinder Kaur",
    jobTitle: "Co-Founder",
    photo: { src: "/founders/satvinder-kaur.jpg", width: 800, height: 1000 },
    portrait: "/about/cofounder-portrait.png",
    alt: "Satvinder Kaur, co-founder of Ritz Media World",
    kicker: "Co-founder details & journey",
    title: ["The Strength", "Behind the Studio"],
    role: "Satvinder Kaur · Co-Founder, Ritz Media World",
    lede: "Ms. Satvinder Kaur has co-led Ritz Media World since its earliest days, building it into a place where people do their best work. For 18 years, she has looked after the agency's people, its clients and its day-to-day running, making sure every promise becomes delivered work. She believes great work is built on trust, care and consistency.",
  },
];
