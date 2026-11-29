import { defineConfig } from 'astro/config';

// Vite's default CSS target writes media queries as `(width>=1024px)`, which
// Safari before 16.4 ignores; keep the min-width form the site always shipped.
export default defineConfig({
  vite: { build: { cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14'] } },
});
