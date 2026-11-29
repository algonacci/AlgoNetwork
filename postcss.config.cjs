// Tailwind 3 via PostCSS. Replaces the @astrojs/tailwind integration, which
// does not support Astro 6+ (Astro 7 is needed for a clean npm audit).
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
