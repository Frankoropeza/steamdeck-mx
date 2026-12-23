# steamdeck.mx — notas para agentes

- Stack: Astro 7 + Markdown. Sin Tailwind, sin MDX, sin JS en cliente. CSS único en `src/styles/global.css`.
- SSoT en `src/config/site.ts`. Nada de datos de contacto inventados: si no hay dato real, no se pone.
- Contenido: `src/content/guias/*.md`. El esquema (`src/content.config.ts`) exige `fuentes` (≥1), `revisado` y permite `verificar[]` para lo que cambia con el tiempo. Una guía sin fuente no compila.
- Aviso de marcas (`site.avisoMarcas`) es obligatorio en pie y `/acerca/`. No se retira ni se suaviza.
- Anclas: regla CON-02 (`src/lib/anclas.ts`); `scripts/check-anclas.mjs` falla el build si un enlace abre con «ver/ir/leer…».
- `npm run build` = `astro check` + `astro build` + postbuild (build-id, anclas, metas). No declarar listo sin verde.
- Deploy: GitHub Pages por Actions, `public/CNAME`. No crear proyecto en Cloudflare Pages. No tocar DNS.
- Push solo con autorización explícita de Frank. Leer el monitor de minutos de Actions antes.
