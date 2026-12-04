import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { DetailIntro } from "@/components/ui/DetailIntro";
import { Portfolio } from "@/components/sections/Portfolio";
import { projects } from "@/data/projects";
export const metadata = pageMetadata("Our Work | Neto LLC", "/work");
export default function WorkPage() {
  return (
    <main id="main" className="detail-page">
      <DetailIntro
        label="IDEAS INTO IMPACT"
        title="What could we build together?"
        description="Engineering, creativity and connected products come together around the needs of your business."
      />
      <Portfolio />
      {!projects.some((p) => p.approved) && (
        <div className="container">
          <div className="work-empty">
            <p className="eyebrow">YOUR NEXT CHAPTER</p>
            <h2>
              A meaningful challenge.
              <br />A shared starting point.
            </h2>
            <p>
              Whether you&apos;re shaping a digital product, connecting your
              operations or growing a brand, tell us what you have in mind.
              Explore our ventures to find the right expertise for your next
              step.
            </p>
            <Link className="button button-outline" href="/#ecosystem">
              Meet our ventures <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
