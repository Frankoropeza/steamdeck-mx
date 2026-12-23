# steamdeck.mx

Sitio estático de guías en español de México sobre Steam Deck. Astro 7 + Markdown, sin frameworks de CSS ni JavaScript en cliente.

## Estado

- Dominio: `steamdeck.mx` (DNS en Cloudflare, CNAME proxied a `frankoropeza.github.io`). No tocar DNS.
- Publisher único: GitHub Pages por Actions (`.github/workflows/deploy.yml`). `public/CNAME` reclama el dominio.
- Repo previsto: `Frankoropeza/steamdeck-mx`.
- Giro: **contenido / guías** (decisión por defecto mientras Frank no defina otro). Sin empresa, sin NAP, sin afiliados.

## Estructura

```
astro.config.mjs        site, trailingSlash always, sitemap
src/content.config.ts   colección `guias` (glob .md) con esquema estricto: fuentes ≥1, revisado, verificar[]
src/content/guias/      una guía = un .md
src/config/site.ts      SSoT: nombre, URL, aviso de marcas, categorías, navegación
src/lib/seo.ts          fitTitle/fitDescription + JSON-LD (WebSite, Article, BreadcrumbList, FAQPage, CollectionPage)
src/lib/anclas.ts       regla CON-02 (ancla = palabra clave del destino)
src/layouts/Base.astro  head completo (canonical, OG, JSON-LD), header, footer
src/pages/              index, guias/index, guias/[id], acerca, aviso-legal, 404
scripts/                build-id.mjs, check-anclas.mjs, check-metas.mjs (corren en postbuild)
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
npm run build      # astro check + astro build + postbuild (build-id, anclas, metas)
npm run dev
```

## Deploy

Push a `main` dispara el workflow: build, sello `dist/build-id.txt`, deploy a Pages y gate que exige que `https://steamdeck.mx/build-id.txt` devuelva el SHA publicado. Si el monitor de minutos marca VIGILAR/RIESGO, el commit lleva `[skip ci]` y el deploy sale desde la Mac.

## Pendientes que decide Frank

- Confirmar el giro (contenido vs venta/accesorios/reparación). Si cambia, `src/config/site.ts` es el único punto de entrada para datos de empresa.
- Canal de contacto y responsable legal para `/acerca/` y `/aviso-legal/`.
- Crear el repo en GitHub y autorizar el primer push.
