/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://www.riwaastore.com', // Replace with your site's URL
    generateRobotsTxt: true, // (optional) Generate a robots.txt file
    sitemapSize: 5000, // (optional) Maximum number of URLs per sitemap file
    exclude: ['/server-sitemap.xml'], // (optional) Paths to exclude from the sitemap
    // Additional options
  };
  