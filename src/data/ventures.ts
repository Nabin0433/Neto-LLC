export const ventures = [
  {
    id: "technology",
    name: "Neto Tech",
    category: "TECHNOLOGY",
    color: "#398EFF",
    number: "01",
    title: "Engineering the Digital Future.",
    description:
      "From an ambitious first idea to the systems behind a growing business. We turn complex challenges into thoughtful, dependable technology.",
    capabilities: [
      "Websites & mobile apps",
      "Custom software & CRM",
      "AI & automation",
      "Dashboards & UI/UX",
      "Optimization & support",
    ],
    url: "https://netotech.net/",
    cta: "Explore Neto Tech",
    material: "Titanium / circuitry",
  },
  {
    id: "digital",
    name: "Neto Digital",
    category: "DIGITAL MARKETING",
    color: "#A58AFF",
    number: "02",
    title: "Turning Creativity Into Growth.",
    description:
      "Strategy meets storytelling. We bring brands into focus through search, social, campaigns and creative production that work together.",
    capabilities: [
      "SEO & search visibility",
      "Social media & paid ads",
      "Video production",
      "Podcasts & interviews",
      "Personal branding & content",
    ],
    url: "https://netodigital.co/",
    cta: "Explore Neto Digital",
    material: "Violet / flowing energy",
  },
  {
    id: "platform",
    name: "Neto Group App",
    category: "MOBILE PLATFORM",
    color: "#20D9AE",
    number: "03",
    title: "Your World. Connected.",
    description:
      "Education, travel and everyday opportunities, brought closer. A connected mobile platform designed to make your next step simpler.",
    capabilities: [
      "Study abroad & test preparation",
      "Flights, hotels & tours",
      "Visa assistance",
      "Referrals & rewards",
      "Profile management",
    ],
    url: "https://netogroup.ai/",
    cta: "Explore the Platform",
    material: "Emerald / glass networks",
  },
] as const;
export type VentureId = (typeof ventures)[number]["id"];
