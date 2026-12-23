# steamdeck.mx

Sitio estático de guías en español de México sobre juegos y gaming en Steam Deck (decisión de Frank 2026-12-23: todo el contenido gira en torno a los juegos). Astro 7 + Markdown, sin frameworks de CSS ni JavaScript en cliente.

## Estado

- Dominio: `steamdeck.mx` (DNS en Cloudflare, CNAME proxied a `frankoropeza.github.io`). No tocar DNS.
- Publisher único: GitHub Pages por Actions (`.github/workflows/deploy.yml`). `public/CNAME` reclama el dominio.
- Repo previsto: `Frankoropeza/steamdeck-mx`.
- Giro: **contenido / guías de juegos** (confirmado por Frank 2026-12-23). Sin empresa, sin NAP, sin contacto por ahora, sin afiliados.

## Estructura

```
astro.config.mjs        site, trailingSlash always, sitemap
src/content.config.ts   colección `guias` (glob .md) con esquema estricto: fuentes ≥1, revisado, verificar[]
src/content/guias/      una guía = un .md
src/config/site.ts      SSoT: nombre, URL, aviso de marcas, categorías, navegación
src/lib/seo.ts          fitTitle/fitDescription + grafo JSON-LD único por página (Organization, WebSite, WebPage/CollectionPage, BreadcrumbList, Article, FAQPage)
src/lib/markdown.mjs    plugin Sätteri: toda tabla sale en <div class="tabla-scroll"> (región desplazable accesible)
src/lib/anclas.ts       regla CON-02 (ancla = palabra clave del destino)
src/layouts/Base.astro  head completo (canonical, OG, JSON-LD), header, footer
src/pages/              index, guias/index, guias/[id], acerca, aviso-legal, 404, rss.xml, llms.txt, guias/[id].md
scripts/                check-contraste (prebuild) · build-id, og-images, csp, check-anclas, check-metas, check-codigo (postbuild)
```

## Reglas del contenido

- Cero datos inventados. Lo que cambia con el tiempo va en `verificar:` del frontmatter y se muestra en la página.
- Cada guía lleva `fuentes:` (oficiales o de autoridad). Sin enlaces a tiendas de terceros ni competencia.
- Aviso de marcas (`site.avisoMarcas`) en pie y en `/acerca/`. No se retira: uso nominativo de «Steam Deck».
- Sin `aggregateRating` ni reseñas en JSON-LD.
- Anclas: palabra clave del destino, nunca «ver más» (lo vigila `check-anclas.mjs`).

## Comandos

```
npm install
npm run build      # contraste + astro check + astro build + postbuild (build-id, og, csp, anclas, metas, código)
npm run audit      # npm audit --audit-level=high (DEPS-004; también corre en el workflow)
npm run dev
```

## Deploy

Push a `main` dispara el workflow: build, sello `dist/build-id.txt`, deploy a Pages y gate que exige que `https://steamdeck.mx/build-id.txt` devuelva el SHA publicado. Si el monitor de minutos marca VIGILAR/RIESGO, el commit lleva `[skip ci]` y el deploy sale desde la Mac.

## Pendientes que decide Frank

- Canal de contacto y responsable legal para `/acerca/` y `/aviso-legal/` (Frank: por ahora no hay contacto).
- Zona DNS de steamdeck.mx: hoy en la cuenta Cloudflare de ccarsolio; Frank quiere todo en Frankoropeza (requiere cambiar NS en HOSPEDANDO.MX).

## Canon y verificación

El sitio se mide contra el canon publicado en https://ejemplos.mx/desarrollo-web/estandares.md (212 requisitos) y el manual de ejemplos.mx. Cada tanda deja su registro en el vault `OBSIDIAN/STEAMDECKMX-Vault/`. Gates que corren en cada build (QA-002): anclas CON-02, metas y sitemap, código (CSP por hash, JSON-LD en grafo, social, hreflang, jerarquía de encabezados, peso gzip por tipo de página, `.md` por guía, `rss.xml`, `llms.txt`), contraste de tokens. Fuera del build, antes de publicar: axe-core en escritorio y móvil (se corre con `scripts/check-a11y.mjs` de EJEMPLOS apuntando a este `dist/`) y Lighthouse, tres mediciones por tipo de página y dispositivo.

## Decisiones y excepciones (fechadas)

- **CF-001 · Publisher GitHub Pages** (2026-12-23). Sitio estático puro, sin lógica de servidor; el DNS ya apuntaba a `frankoropeza.github.io`. Un dominio, un publisher.
- **SEC-001/003 · CSP por `<meta http-equiv>`** (2026-12-23). GitHub Pages no admite cabeceras HTTP propias. La política va en cada documento: `script-src 'none'`, `style-src` por hash SHA-256 del único `<style>` inlinado (sin `'unsafe-inline'`, que ejemplos.mx sí conserva), `default-src 'none'`. La inyecta `scripts/csp.mjs` y la verifica `scripts/check-codigo.mjs`.
- **Excepción SEC-008/009/013 · cabeceras no expresables en una meta** (2026-12-23, revisión 2027-03-31). `frame-ancestors`, `X-Frame-Options`, `Strict-Transport-Security`, `Permissions-Policy` y `Cross-Origin-Opener-Policy` solo viajan por cabecera HTTP. Riesgo aceptado: sitio sin formularios, sin sesiones y sin JavaScript; el clickjacking no tiene nada que secuestrar. HSTS lo emite el proxy de Cloudflare de la zona. Alternativa si Frank la autoriza: publicar en Cloudflare Workers con recursos estáticos y `_headers`, mismo repo.
- **Excepción DEPS-004 · 4 avisos moderados de `npm audit`** (2026-12-23, revisión 2027-02-28). `svgo` → `css-select` → `css-what`, dependencia transitiva de `astro` ≥ 5.16 sin versión corregida. Solo actúa en build sobre SVG propios; no llega al sitio publicado. `overrides.domutils` cubre el aviso del hook de seguridad local. Umbral del workflow: `--audit-level=high`.
- **Excepción LH-001 · `robots.txt` con `Content-Signal`** (2026-12-23). Lighthouse 13 puede marcar las líneas `Content-Signal` como directiva desconocida. Son la política OrigenLab de uso por IA y no se retiran para subir un número.
- **`@astrojs/markdown-satteri`** se importa como dependencia transitiva de `astro` (igual que en EJEMPLOS); si Astro deja de traerla, se declara en `package.json`.

