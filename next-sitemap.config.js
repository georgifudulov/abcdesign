const projects = require("./src/data/projects").default;

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.abcdesign.bg",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  sitemapSize: 7000,
  additionalPaths: async (config) => {
    const result = [];

    projects.forEach((category) => {
      result.push({
        loc: `/projects/${category.slug}`,
        changefreq: "weekly",
        priority: 0.8,
      });

      if (category.allProjects && category.allProjects.length > 0) {
        category.allProjects.forEach((project) => {
          result.push({
            loc: `/projects/${category.slug}/${project.slug}`,
            changefreq: "monthly",
            priority: 0.6,
          });
        });
      }
    });

    return result;
  },
};
