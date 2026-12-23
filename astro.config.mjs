import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// steamdeck.mx — sitio estático de guías. Publica GitHub Pages por Actions
// (ver .github/workflows/deploy.yml); el dominio lo reclama public/CNAME.
export default defineConfig({
  site: 'https://steamdeck.mx',
  trailingSlash: 'always',
  build: {
    // Una sola hoja de estilos pequeña: va en línea y evita la petición bloqueante.
    inlineStylesheets: 'always'
  },
  integrations: [
    sitemap({
      filter: (page) => !new URL(page).pathname.startsWith('/404')
    })
  ]
});
