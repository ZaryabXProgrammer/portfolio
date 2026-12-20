import { projects } from "../data/portfolio";

export default function sitemap() {
  const baseUrl = "https://zaryab-portfolio.vercel.app";

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    ...projectRoutes,
  ];
}
