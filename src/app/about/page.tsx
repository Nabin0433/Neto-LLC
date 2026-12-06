import { pageMetadata } from "@/lib/metadata";
import { DetailIntro } from "@/components/ui/DetailIntro";
import { ArrowUpRight } from "lucide-react";
import { ventures } from "@/data/ventures";
export const metadata = pageMetadata(
  "Our Company | Neto LLC",
  "/about",
  "Meet Neto: a Nepal-rooted group connecting software engineering, digital marketing and mobile services for education and travel.",
);
export default function AboutPage() {
  return (
    <main id="main" className="detail-page">
      <DetailIntro
        label="THE COMPANY"
        title="Complementary by design."
        description="Neto brings distinct businesses together around a practical idea: technology, communication and access work better when they connect."
      />
      <section className="section company-story">
        <div className="container about-grid">
          <h2>
            Starting in Nepal.
            <br />
            <span className="muted-heading">Looking outward.</span>
          </h2>
          <div className="about-copy">
            <p className="lead">
              Our work spans the systems businesses run on, the stories they
              tell, and the services people use to take their next step.
            </p>
            <p>
              Neto Tech focuses on websites, applications, business software and
              automation. Neto Digital brings strategy and creative production
              to search, social and campaigns. The Neto Group app connects
              education, travel, visa and test booking services.
            </p>
            <p>
              We start with a useful first version, keep the user journey
              simple, and build room for the product to grow. Our long-term
              direction is global; our starting point is the needs of people and
              businesses in Nepal.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <p className="eyebrow">HOW THE GROUP FITS TOGETHER</p>
          <div className="company-ventures">
            {ventures.map((v) => (
              <a
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                key={v.id}
              >
                <span className="eyebrow">
                  {v.number} / {v.category}
                </span>
                <h2>{v.name}</h2>
                <p>{v.description}</p>
                <ArrowUpRight size={23} />
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container about-grid">
          <h2>
            Clear work.
            <br />
            <span className="muted-heading">Shared principles.</span>
          </h2>
          <div className="principles">
            {[
              {
                title: "Start with the actual need.",
                text: "Understand the people, workflows and constraints before choosing the technology or channel.",
              },
              {
                title: "Make the next step simple.",
                text: "Design for mobile, use clear language and connect services with straightforward journeys.",
              },
              {
                title: "Build for the long run.",
                text: "Launch practically, learn from real use and extend the foundations as the business grows.",
              },
            ].map((p, i) => (
              <article key={p.title}>
                <span className="eyebrow">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div className="container company-contact">
        <h2>Find the right team.</h2>
        <a className="button button-primary" href="/contact">
          Start a conversation <ArrowUpRight size={17} />
        </a>
      </div>
    </main>
  );
}
