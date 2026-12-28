import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Injects absolute HTTPS origin for OpenGraph / WhatsApp link previews
      {
        name: 'inject-og-origin',
        transformIndexHtml(html: string): string {
          const ghRepo = process.env.GITHUB_REPOSITORY;
          let siteUrl = '';
          if (ghRepo && ghRepo.includes('/')) {
            const [owner, repo] = ghRepo.split('/');
            siteUrl = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`
              ? `https://${owner}.github.io`
              : `https://${owner}.github.io/${repo}`;
          } else if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
            siteUrl = process.env.APP_URL.replace(/\/+$/, '');
          } else {
            siteUrl = 'https://tshitso84.github.io/BWGL-Redesign';
          }
          return html.replaceAll('__SITE_URL__', siteUrl);
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
