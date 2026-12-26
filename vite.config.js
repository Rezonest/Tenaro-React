import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const onGitHubPages = process.env.GITHUB_ACTIONS === 'true';

// GitHub Pages has no redirect rules: refreshing or opening an inner page (/contact) looks for a file that
// does not exist and shows 404.html. Making that file a copy of index.html lets the app open the right page.
// Other hosts use public/_redirects instead.
const githubPagesFallback = {
  name: 'github-pages-404-fallback',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    this.emitFile({ type: 'asset', fileName: '404.html', source: bundle['index.html'].source });
  },
};

export default defineConfig({
  plugins: [react(), onGitHubPages && githubPagesFallback],
  base: onGitHubPages
    ? '/Tenaro-React/'
    : '/',
});
