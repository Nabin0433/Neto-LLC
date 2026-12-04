import { ArrowUpRight } from "lucide-react";
export function Vision() {
  return (
    <section className="vision-section" id="vision">
      <div className="vision-stars" aria-hidden="true" />
      <div className="container vision-content" data-reveal>
        <p className="eyebrow">06 / THE NEXT FRONTIER</p>
        <h2>
          The Future Is
          <br />
          Still Being <span>Written.</span>
        </h2>
        <p>
          Meaningful progress happens when technology,
          <br className="desktop-break" /> creativity and opportunity come
          together.
        </p>
        <a className="inline-link" href="#contact">
          Be part of what comes next <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="planet-horizon" aria-hidden="true" />
    </section>
  );
}
