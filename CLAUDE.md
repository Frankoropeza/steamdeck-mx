# steamdeck.mx — notas para agentes

- Stack: Astro 7 + Markdown. Sin Tailwind, sin MDX, sin JS en cliente. CSS único en `src/styles/global.css`.
- SSoT en `src/config/site.ts`. Nada de datos de contacto inventados: si no hay dato real, no se pone.
- Contenido: `src/content/guias/*.md`. El esquema (`src/content.config.ts`) exige `fuentes` (≥1), `revisado` y permite `verificar[]` para lo que cambia con el tiempo. Una guía sin fuente no compila.
- Aviso de marcas (`site.avisoMarcas`) es obligatorio en pie y `/acerca/`. No se retira ni se suaviza.
- Anclas: regla CON-02 (`src/lib/anclas.ts`); `scripts/check-anclas.mjs` falla el build si un enlace abre con «ver/ir/leer…».
- `npm run build` = contraste + `astro check` + `astro build` + postbuild (build-id, og-images, csp, anclas, metas, código). No declarar listo sin verde. Canon: https://ejemplos.mx/desarrollo-web/estandares.md; decisiones y excepciones fechadas en README.md.
- Metadatos solo por `src/layouts/Base.astro` (props `tipo`, `migas`, `articulo`, `faqs`); JSON-LD único en grafo desde `src/lib/seo.ts`. Ninguna página escribe `<meta>` ni `<script type="application/ld+json">` a mano.
- Cero `<script>` ejecutable, cero `style=` ni `on*=`: la CSP (`scripts/csp.mjs`) lo rechaza y el build falla. Colores nuevos: añadir el par a `scripts/check-contraste.mjs`.
- Cada guía publica también `/guias/<id>.md`, el feed `/rss.xml` y `/llms.txt` salen de la misma colección: no mantener copias a mano.
- Deploy: GitHub Pages por Actions, `public/CNAME`. No crear proyecto en Cloudflare Pages. No tocar DNS.
- Push solo con autorización explícita de Frank. Leer el monitor de minutos de Actions antes.
