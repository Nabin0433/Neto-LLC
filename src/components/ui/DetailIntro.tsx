import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export function DetailIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="container detail-intro">
      <Link href="/" className="inline-link detail-back">
        <ArrowLeft size={14} /> Back to the universe
      </Link>
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
