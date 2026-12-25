import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { seoPages, SITE_URL } from './src/seo/seoConfig.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function seoRouteHtmlPlugin() {
  return {
    name: 'seo-route-html',
    closeBundle() {
      const outDir = path.resolve(__dirname, 'dist')
      const baseHtmlPath = path.join(outDir, 'index.html')
      if (!fs.existsSync(baseHtmlPath)) return

      const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8')

      for (const [key, page] of Object.entries(seoPages)) {
        if (key === 'notFound') continue
        const canonical = `${SITE_URL}${page.path === '/' ? '/' : page.path}`
        const ogWidth = page.ogImageWidth || '1200'
        const ogHeight = page.ogImageHeight || '630'
        let html = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeAttr(page.title)}</title>`)
          .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, () => `<link rel="canonical" href="${escapeAttr(canonical)}" />`)
          .replace(/<meta name="description"[\s\S]*?content="[^"]*"\s*\/?>/, () => `<meta name="description" content="${escapeAttr(page.description)}" />`)
          .replace(/<meta name="keywords"[\s\S]*?content="[^"]*"\s*\/?>/, () => `<meta name="keywords" content="${escapeAttr(page.keywords)}" />`)
          .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, () => `<meta property="og:title" content="${escapeAttr(page.title)}" />`)
          .replace(/<meta property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/, () => `<meta property="og:description" content="${escapeAttr(page.description)}" />`)
          .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, () => `<meta property="og:url" content="${escapeAttr(canonical)}" />`)
          .replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, () => `<meta property="og:image" content="${escapeAttr(page.ogImage)}" />`)
          .replace(/<meta property="og:image:secure_url" content="[^"]*"\s*\/?>/, () => `<meta property="og:image:secure_url" content="${escapeAttr(page.ogImage)}" />`)
          .replace(/<meta property="og:image:width" content="[^"]*"\s*\/?>/, () => `<meta property="og:image:width" content="${escapeAttr(ogWidth)}" />`)
          .replace(/<meta property="og:image:height" content="[^"]*"\s*\/?>/, () => `<meta property="og:image:height" content="${escapeAttr(ogHeight)}" />`)
          .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/, () => `<meta property="og:image:alt" content="${escapeAttr(page.ogImageAlt)}" />`)
          .replace(/<meta name="twitter:url" content="[^"]*"\s*\/?>/, () => `<meta name="twitter:url" content="${escapeAttr(canonical)}" />`)
          .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, () => `<meta name="twitter:title" content="${escapeAttr(page.title)}" />`)
          .replace(/<meta name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/, () => `<meta name="twitter:description" content="${escapeAttr(page.description)}" />`)
          .replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, () => `<meta name="twitter:image" content="${escapeAttr(page.ogImage)}" />`)
          .replace(/<meta name="twitter:image:alt" content="[^"]*"\s*\/?>/, () => `<meta name="twitter:image:alt" content="${escapeAttr(page.ogImageAlt)}" />`)

        if (page.schema) {
          html = html.replace(
            /<script id="seo-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
            () => `<script id="seo-jsonld" type="application/ld+json">${JSON.stringify(page.schema)}</script>`
          )
        }

        if (page.path === '/') {
          fs.writeFileSync(baseHtmlPath, html, 'utf-8')
        } else {
          const routeDir = path.join(outDir, page.path.replace(/^\//, ''))
          fs.mkdirSync(routeDir, { recursive: true })
          fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8')
        }
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), seoRouteHtmlPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    strictPort: false,
  },
})
