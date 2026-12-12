const sitemapPlugin = require("@quasibit/eleventy-plugin-sitemap");
module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({"src/assets":"assets"});
  eleventyConfig.addPassthroughCopy({"src/admin":"admin"});
  eleventyConfig.addPassthroughCopy({"src/robots.txt":"robots.txt"});
  eleventyConfig.addPassthroughCopy({"src/404.html":"404.html"});
  eleventyConfig.addPassthroughCopy({
    "CNAME":"CNAME",
    "invoice.html":"invoice.html",
    "invoices-mcc.html":"invoices-mcc.html",
    "MCC_Invoice_Pro_Blank_Custom_Fields_Bulk - Copy.html":"MCC_Invoice_Pro_Blank_Custom_Fields_Bulk - Copy.html",
    "styles.css":"styles.css",
    "script.js":"script.js",
    "create-one-polished-corporate-combination-logo-for-motion-c.png":"create-one-polished-corporate-combination-logo-for-motion-c.png"
  });
  eleventyConfig.addPlugin(sitemapPlugin, {sitemap:{hostname:"https://mcontrolsco.com"}});
  eleventyConfig.addCollection("blog", api => api.getFilteredByGlob(["src/blog/*.md", "src/blog/posts/*.{md,njk}"]).sort((a,b)=>b.date-a.date));
  eleventyConfig.addCollection("news", api => api.getFilteredByGlob("src/news/*.md").sort((a,b)=>b.date-a.date));
  eleventyConfig.addCollection("knowledge", api => api.getFilteredByGlob(["src/knowledge/*.md", "src/knowledge/posts/*.{md,njk}"]).sort((a,b)=>b.date-a.date));
  eleventyConfig.addFilter("dateDisplay", d => new Date(d).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}));
  return {dir:{input:"src",includes:"_includes",data:"_data",output:"_site"}, templateFormats:["md","njk","html"], markdownTemplateEngine:"njk", htmlTemplateEngine:"njk"};
};