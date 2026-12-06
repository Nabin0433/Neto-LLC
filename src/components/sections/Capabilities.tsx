import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
const capabilities = [
  {
    name: "Software & platforms",
    description:
      "Websites, mobile apps, CRM systems and dashboards built around your operations.",
    team: "Neto Tech",
    link: "https://netotech.net/",
  },
  {
    name: "AI & automation",
    description:
      "Connect inquiries, workflows and internal tools to reduce repetitive work.",
    team: "Neto Tech",
    link: "https://netotech.net/",
  },
  {
    name: "Brand & digital growth",
    description:
      "Search, social and paid campaigns shaped around your audience and goals.",
    team: "Neto Digital",
    link: "https://netodigital.co/",
  },
  {
    name: "Film, content & production",
    description:
      "Brand films, podcasts, interviews and creative content with a clear point of view.",
    team: "Neto Digital",
    link: "https://netodigital.co/",
  },
];
export function Capabilities() {
  return (
    <section className="section capabilities-section" id="capabilities">
      <div className="container capabilities-layout">
        <SectionHeading label="OUR CAPABILITIES">
          Good thinking.
          <br />
          <span className="muted-heading">Put to work.</span>
        </SectionHeading>
        <div className="capability-rows">
          {capabilities.map((c, i) => (
            <a
              key={c.name}
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              className="capability-row"
              data-reveal
            >
              <span className="eyebrow">0{i + 1}</span>
              <div>
                <h3>{c.name}</h3>
                <p>{c.description}</p>
                <span className="capability-team">{c.team}</span>
              </div>
              <ArrowUpRight size={21} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
