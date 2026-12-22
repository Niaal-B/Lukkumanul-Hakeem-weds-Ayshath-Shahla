import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// The site's public address, needed for link previews (WhatsApp only shows the
// preview image when its URL is absolute). Set in .env.production (VITE_SITE_URL);
// otherwise Netlify (URL) / Vercel (VERCEL_PROJECT_PRODUCTION_URL) provide it.
function siteUrl(env) {
  const raw =
    env.VITE_SITE_URL ||
    process.env.URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    ''
  return raw.replace(/\/+$/, '')
}

function linkPreviewUrl(env) {
  return {
    name: 'link-preview-url',
    transformIndexHtml(html, ctx) {
      const url = siteUrl(env)
      if (!url && ctx.bundle) {
        console.warn('\n[link preview] No site URL set: WhatsApp will not show the preview image.' +
          '\n  Build with VITE_SITE_URL=https://your-site.example npm run build\n')
      }
      return html.replaceAll('__SITE_URL__', url)
    },
  }
}

// base './' so the build works from any sub-path (e.g. site.netlify.app/nikah/)
export default defineConfig(({ mode }) => {
  const env = { ...process.env, ...loadEnv(mode, process.cwd(), '') }
  return {
    plugins: [react(), linkPreviewUrl(env)],
    base: './',
  }
})
