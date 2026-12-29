// Fuente única de verdad del sitio (SSoT). Todo lo que nombre al sitio sale de aquí.
// Sin datos de contacto: steamdeck.mx es un sitio de guías de juegos sin empresa detrás todavía.
// Cuando haya cliente o giro comercial, los datos reales entran aquí y en ningún otro lado.
export const site = {
  name: 'steamdeck.mx',
  domain: 'steamdeck.mx',
  url: 'https://steamdeck.mx',
  lang: 'es-MX',
  tagline: 'Juegos y gaming en Steam Deck, en español para México',
  description:
    'Guías de juegos en Steam Deck para México: qué jugar, títulos verificados, ajustes de rendimiento y batería, controles, jugar en TV, ofertas en pesos, accesorios y soporte.',
  /** Aviso de marcas: nominativo, en pie y en «Acerca». No se retira. */
  avisoMarcas:
    'Sitio independiente. No está afiliado a Valve Corporation ni respaldado por ella. Steam, Steam Deck y SteamOS son marcas de Valve Corporation. Los juegos mencionados son marcas de sus respectivos titulares.',
  /** Origen de las guías: se declara en cada página para que nadie las tome por oficiales. */
  editor: 'Equipo editorial de steamdeck.mx'
} as const;

export type Categoria = 'juegos' | 'jugar' | 'comprar' | 'configurar' | 'accesorios' | 'soporte';

/** Nombre visible de cada categoría. La clave es la que lleva el frontmatter. El orden es el de la portada. */
export const categorias: Record<Categoria, { nombre: string; ancla: string; descripcion: string }> = {
  juegos: {
    nombre: 'Juegos',
    ancla: 'Juegos en Steam Deck',
    descripcion: 'Qué jugar: títulos verificados, géneros que lucen, mods y ofertas en pesos.'
  },
  jugar: {
    nombre: 'Jugar mejor',
    ancla: 'Rendimiento y controles',
    descripcion: 'Rendimiento y batería, controles con Steam Input, TV y multijugador, Remote Play.'
  },
  comprar: {
    nombre: 'Comprar',
    ancla: 'Compra de Steam Deck',
    descripcion: 'Qué modelo elegir para jugar y cómo conseguirla desde México.'
  },
  configurar: {
    nombre: 'Configurar',
    ancla: 'Configuración de Steam Deck',
    descripcion: 'Primer encendido, cuenta, idioma y lo que conviene dejar listo antes del primer juego.'
  },
  accesorios: {
    nombre: 'Accesorios',
    ancla: 'Accesorios para Steam Deck',
    descripcion: 'Dock, microSD, cargador, control y lo que sí mejora las partidas.'
  },
  soporte: {
    nombre: 'Soporte',
    ancla: 'Soporte de Steam Deck',
    descripcion: 'Problemas comunes en plena partida y cómo resolverlos sin abrir la consola.'
  }
};

/** Navegación principal. El ancla es la palabra clave del destino (regla CON-02). */
export const navegacion = [
  { href: '/guias/juegos-verificados-para-empezar/', texto: 'Juegos verificados' },
  { href: '/guias/comprar-steam-deck-en-mexico/', texto: 'Comprar en México' },
  { href: '/guias/problemas-comunes-steam-deck/', texto: 'Soporte' },
  { href: '/acerca/', texto: 'Acerca del sitio' }
] as const;
