import { existsSync } from "node:fs";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";

export default function(eleventyConfig) {

  // Plugins
  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: {
      name: "feedPosts",
      limit: 20,
    },
    metadata: {
      language: "en",
      title: "Kaniz.Dev",
      subtitle: "Kaniz. Writing about building software, leading people, and figuring things out.",
      base: "https://kanizyrus.github.io/",
      author: {
        name: "Kaniz",
      }
    }
  });

  // Passthrough copy — CSS, JS, and assets go through unchanged
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/assets");

  // Blog post collection — sorted by date, newest first
  eleventyConfig.addCollection("posts", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/posts/*.md").sort((a, b) => {
      return b.date - a.date;
    });
  });

  // The Atom plugin reverses its input before limiting the feed.
  eleventyConfig.addCollection("feedPosts", api => api.getFilteredByGlob("src/posts/*.md").slice().sort((a, b) => a.date - b.date));

  eleventyConfig.addFilter("latestNotes", posts => posts.slice(0, 3));
  eleventyConfig.addFilter("nextNote", (posts, url) => {
    const index = posts.findIndex(post => post.url === url);
    return index >= 0 && posts.length > 1 ? posts[(index + 1) % posts.length] : null;
  });
  eleventyConfig.addFilter("publicationDate", date =>
    date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("coverImage", (slug, cover) => {
    const path = cover || `/assets/covers/${slug}.webp`;
    return path.startsWith("/assets/") && existsSync(`src${path}`) ? path : "/assets/cat-0.webp";
  });
  eleventyConfig.addFilter("noteCategories", (posts) => [...new Set(posts.map(post => post.data.category).filter(Boolean))].sort());
  eleventyConfig.addFilter("relatedNotes", (posts, urls) => posts.filter(post => urls.includes(post.url)));

  // Date formatting filter
  eleventyConfig.addFilter("formatDate", function(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}.${month}.${day}`;
  });

  // Short date (2026.05)
  eleventyConfig.addFilter("shortDate", function(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    return `${year}.${month}`;
  });

  // ISO date for sitemap and meta tags
  eleventyConfig.addFilter("isoDate", function(date) {
    return new Date(date).toISOString();
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};
