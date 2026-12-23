// Plugins de Sätteri (procesador Markdown de Astro 7) para las guías.
// tablasDesplazables: cada <table> sale envuelta en <div class="tabla-scroll">
// para que una tabla ancha se desplace dentro de su propia región (A11Y-017)
// sin perder la semántica de tabla (display: block la rompe en lectores).
const vistas = new WeakSet();

export function tablasDesplazables() {
  return {
    name: 'tablas-desplazables',
    table(node, ctx) {
      if (vistas.has(node)) return;
      vistas.add(node);
      ctx.replaceNode(node, {
        type: 'tablaScroll',
        data: { hName: 'div', hProperties: { className: 'tabla-scroll', tabindex: '0', role: 'region', 'aria-label': 'Tabla desplazable' } },
        children: [node]
      });
    }
  };
}
