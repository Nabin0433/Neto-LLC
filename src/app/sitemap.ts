import type { MetadataRoute } from "next";
import { company } from "@/data/company";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about",
    "/ecosystem",
    "/products",
    "/work",
    "/contact",
    "/privacy",
    "/legal",
  ].map((path) => ({
    url: `${company.url}${path}`,
    changeFrequency: "monthly",
    priority: path ? 0.7 : 1,
  }));
}
