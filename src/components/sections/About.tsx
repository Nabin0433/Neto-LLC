import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <SectionHeading label="01 / OUR PURPOSE">
            One Vision.
            <br />
            <span className="muted-heading">Infinite Possibilities.</span>
          </SectionHeading>
          <div className="about-copy" data-reveal>
            <p className="lead">
              We bring technology, creativity and digital products together to
              solve meaningful challenges and create new opportunities.
            </p>
            <p>
              Our ecosystem combines engineering, marketing and connected
              digital experiences under a shared vision of continuous
              innovation.
            </p>
            <a className="inline-link" href="/about">
              The thinking behind our universe <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="purpose-visual" aria-hidden="true">
          <svg className="streams-art" viewBox="0 0 1200 210" fill="none">
            <defs>
              <linearGradient id="streamBlue">
                <stop stop-color="#398EFF" stop-opacity="0" />
                <stop offset="1" stop-color="#398EFF" />
              </linearGradient>
              <linearGradient id="streamViolet">
                <stop stop-color="#8364FF" stop-opacity="0" />
                <stop offset="1" stop-color="#a58aff" />
              </linearGradient>
              <linearGradient id="streamGreen">
                <stop stop-color="#20D9AE" stop-opacity="0" />
                <stop offset="1" stop-color="#20D9AE" />
              </linearGradient>
              <radialGradient id="convergence">
                <stop stop-color="#b8a8ff" stop-opacity=".6" />
                <stop offset="1" stop-color="#8364FF" stop-opacity="0" />
              </radialGradient>
            </defs>
            <ellipse
              cx="870"
              cy="110"
              rx="130"
              ry="90"
              fill="url(#convergence)"
            />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i} opacity={1 - i * 0.12}>
                <path
                  d={`M0 ${10 + i * 4} C500 ${10 + i * 4} 550 ${105 + i} 870 110 L1200 110`}
                  stroke="url(#streamBlue)"
                />
                <path
                  d={`M0 ${105 + i * 4} C450 ${105 + i * 4} 650 ${105 + i} 870 110 L1200 110`}
                  stroke="url(#streamViolet)"
                />
                <path
                  d={`M0 ${210 - i * 4} C500 ${210 - i * 4} 550 ${115 - i} 870 110 L1200 110`}
                  stroke="url(#streamGreen)"
                />
              </g>
            ))}
            <circle cx="870" cy="110" r="5" fill="#f5f7ff" />
          </svg>
        </div>
        <div className="purpose-pillars">
          {[
            {
              n: "01",
              title: "Build",
              text: "Reliable technology.",
              color: "#398EFF",
            },
            {
              n: "02",
              title: "Grow",
              text: "Stronger digital presence.",
              color: "#A58AFF",
            },
            {
              n: "03",
              title: "Connect",
              text: "People, services and opportunities.",
              color: "#20D9AE",
            },
          ].map((p) => (
            <div key={p.n} data-reveal>
              <span className="eyebrow" style={{ color: p.color }}>
                {p.n} /
              </span>
              <h3>
                {p.title}
                <span style={{ color: p.color }}>.</span>
              </h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
