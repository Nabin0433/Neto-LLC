import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
const capabilities = [
  {
    name: "Software & Engineering",
    art: "software-engineering",
    description:
      "Thoughtful websites, applications and business systems, engineered around real needs.",
    link: "https://netotech.net/",
    tag: "BUILD",
    color: "#398EFF",
  },
  {
    name: "AI & Automation",
    art: "artificial-intelligence",
    description:
      "Connect your workflows. Make more room for the work that matters.",
    link: "https://netotech.net/",
    tag: "SIMPLIFY",
    color: "#398EFF",
  },
  {
    name: "Digital Marketing & Growth",
    art: "digital-growth",
    description:
      "Search, social and campaigns that bring your brand into focus.",
    link: "https://netodigital.co/",
    tag: "GROW",
    color: "#A58AFF",
  },
  {
    name: "Creative Media & Production",
    art: "creative-production",
    description:
      "Brand stories made tangible through video, podcasts and creative content.",
    link: "https://netodigital.co/",
    tag: "CREATE",
    color: "#A58AFF",
  },
  {
    name: "Mobile Products",
    art: "mobile-products",
    description: "Useful digital experiences, designed for a world that moves.",
    link: "https://netogroup.ai/",
    tag: "EXPERIENCE",
    color: "#20D9AE",
  },
  {
    name: "Connected Digital Services",
    art: "connected-services",
    description:
      "Education, travel and opportunity, brought together in one ecosystem.",
    link: "https://netogroup.ai/",
    tag: "CONNECT",
    color: "#20D9AE",
  },
];
export function Capabilities() {
  return (
    <section className="section capabilities-section" id="capabilities">
      <div className="container">
        <SectionHeading label="04 / WHAT WE MAKE POSSIBLE">
          From Ideas <span className="muted-heading">to Impact.</span>
        </SectionHeading>
        <div className="bento-grid">
          {capabilities.map((c, i) => (
            <a
              className={`capability-card capability-${i}`}
              href={c.link}
              key={c.name}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
            >
              <div className="card-top">
                <span className="eyebrow" style={{ color: c.color }}>
                  {c.tag} / 0{i + 1}
                </span>
                <ArrowUpRight size={18} />
              </div>
              <Image
                src={`/images/capabilities/${c.art}.svg`}
                width={400}
                height={280}
                alt=""
                className="capability-art"
              />
              <div className="card-copy">
                <h3>{c.name}</h3>
                <p>{c.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
