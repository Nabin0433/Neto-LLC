export const projectCategories = [
  "All",
  "Technology",
  "Digital Marketing",
  "Mobile Applications",
  "Creative Production",
] as const;
export type Project = {
  id: string;
  approved: boolean;
  client: string;
  title: string;
  category: (typeof projectCategories)[number];
  challenge: string;
  approach: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  results?: string;
  url: string;
};
// Only publish projects with approved client/media permissions and substantiated results.
export const projects: Project[] = [];
