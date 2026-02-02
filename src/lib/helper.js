import projects from "@/data/projects";

export function getCategory(slug) {
  return projects.find((cat) => cat.slug === slug);
}

export function getProject(categorySlug, projectSlug) {
  const category = getCategory(categorySlug);
  if (!category) return null;

  return category.allProjects.find((project) => project.slug === projectSlug);
}
