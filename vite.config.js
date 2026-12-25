import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { notFoundPage, pages } from './src/pages.js'

// Folder the site lives in on the server: '/' = the top of its own domain.
// For a sub-folder use e.g. '/design/construction-uk/' (and see server-dir in deploy.yml).
const BASE = '/'
// Full address of the live site, used in sitemap.xml
const SITE_URL = 'https://baserootconstruction.co.uk'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/* The site is a single-page React app (React Router). The FTP host can't be told to
   send every URL to index.html, so after the build we write a copy of index.html into
   a folder per page (about/index.html …) with that page's own <title> and description.
   Opening or refreshing /about then loads a real file, and React Router takes over.
   Old .html links (about.html …) get a tiny redirect page to the new address.
   404.html / 404.shtml are the "page not found" page: the server shows one of them
   (which name depends on the hosting) for addresses that don't exist.
   It also writes sitemap.xml, listing every page in src/pages.js. */
function pageFolders() {
  let outDir
  return {
    name: 'page-folders',
    apply: 'build',
    configResolved(c) { outDir = resolve(c.root, c.build.outDir) },
    closeBundle() {
      const html = readFileSync(resolve(outDir, 'index.html'), 'utf8')
      for (const p of pages) {
        if (p.path === '/') continue
        const slug = p.path.slice(1)
        const pageHtml = html
          .replace(/<title>[^<]*<\/title>/, `<title>${esc(p.title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(p.description)}`)
        mkdirSync(resolve(outDir, slug), { recursive: true })
        writeFileSync(resolve(outDir, slug, 'index.html'), pageHtml)

        const to = `${BASE}${slug}/`
        writeFileSync(resolve(outDir, `${slug}.html`), `<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="UTF-8">
<title>${esc(p.title)}</title>
<link rel="canonical" href="${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script>
</head><body><a href="${to}">${esc(p.title)}</a></body></html>
`)
      }

      const notFoundHtml = html
        .replace(/<title>[^<]*<\/title>/, `<title>${esc(notFoundPage.title)}</title>\n  <meta name="robots" content="noindex">`)
        .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(notFoundPage.description)}`)
      for (const f of ['404.html', '404.shtml']) writeFileSync(resolve(outDir, f), notFoundHtml)

      // Addresses end in "/" because that is where the server sends /about etc.
      const urls = pages.map((p) => `  <url><loc>${SITE_URL}${BASE}${p.path === '/' ? '' : `${p.path.slice(1)}/`}</loc></url>`)
      writeFileSync(resolve(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react(), pageFolders()],
  // Absolute asset paths so pages in sub-folders (/about/) still find /assets/…
  base: command === 'build' ? BASE : '/',
}))
