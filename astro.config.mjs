import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://quantumredoubt.com",
  trailingSlash: "ignore",
  // Keep the spaces between words and inline elements that span lines.
  compressHTML: false,
  build: {
    // Every stylesheet is a file, so the CSP can say style-src 'self'.
    inlineStylesheets: "never",
    format: "directory",
  },
});
