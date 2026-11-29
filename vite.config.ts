import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

/**
 * Link-preview tags (Facebook, iMessage, X, Slack) need the site's full
 * address. Build with VITE_SITE_URL=https://example.com to add them.
 */
function sharePreview(siteUrl: string): Plugin {
  return {
    name: 'share-preview',
    transformIndexHtml(html) {
      if (!/^https:\/\/[^\s"<>]+$/.test(siteUrl)) return html;
      const base = siteUrl.replace(/\/+$/, '');
      const tags = [
        `<link rel="canonical" href="${base}/" />`,
        `<meta property="og:url" content="${base}/" />`,
        `<meta property="og:image" content="${base}/og-image.jpg" />`,
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        '<meta property="og:image:alt" content="Housebroken by David Fletcher, a Rexie Books release" />',
        `<meta name="twitter:image" content="${base}/og-image.jpg" />`,
      ].join('\n    ');
      return html
        .replace('<meta name="twitter:card" content="summary" />', '<meta name="twitter:card" content="summary_large_image" />')
        .replace('</head>', `    ${tags}\n  </head>`);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), sharePreview(loadEnv(mode, process.cwd(), '').VITE_SITE_URL ?? '')],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
}));
