/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https:/revenuestack.org",
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  outDir: "./public",
  // Add any additional configuration as needed
};
