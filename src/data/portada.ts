/** Bloques de la portada. Cada afirmación sale de las guías o de la política editorial de «Acerca». */
export const RAZONES = [
  { t: 'Fuentes a la vista', d: 'Cada guía lista al final los documentos oficiales de Valve y las fichas de Steam que la sostienen. Sin fuente, una guía no se publica.', href: '/acerca/', ancla: 'Independencia editorial del sitio' },
  { t: 'Escritas para México', d: 'Precios en pesos, formas de pago, importación y garantía explicados desde aquí, no traducidos de otro país.', href: '/guias/comprar-steam-deck-en-mexico/', ancla: 'Compra de Steam Deck en México' },
  { t: 'Lo que cambia se avisa', d: 'La compatibilidad de un juego o un modelo a la venta pueden cambiar. Cada guía trae una lista de lo que debes comprobar antes de decidir.', href: '/guias/deck-verified-juegos-compatibles/', ancla: 'Categorías de Deck Verified' },
  { t: 'Sin afiliados', d: 'No vendemos consolas ni accesorios y no cobramos por recomendar. Por eso también decimos qué accesorios sobran.', href: '/guias/accesorios-steam-deck/', ancla: 'Accesorios que valen la pena' },
];

export const PROCESO = [
  { t: 'Elige el modelo', d: 'LCD y OLED corren los mismos juegos. Cambian la pantalla, la batería, el peso y el Wi-Fi.', href: '/guias/steam-deck-lcd-u-oled/', ancla: 'Diferencias entre LCD y OLED' },
  { t: 'Déjala lista', d: 'Idioma, red, actualización y Steam Guard antes de instalar el primer juego.', href: '/guias/primer-encendido-y-configuracion/', ancla: 'Primer encendido paso a paso' },
  { t: 'Empieza con un Verificado', d: 'Arranca con controles, texto y rendimiento ya resueltos. Así conoces la consola sin pelear con ajustes.', href: '/guias/juegos-verificados-para-empezar/', ancla: 'Juegos verificados para empezar' },
  { t: 'Ajusta batería y controles', d: 'Limita los cuadros, guarda un perfil por juego y asigna los botones traseros.', href: '/guias/ajustes-de-rendimiento-y-bateria/', ancla: 'Ajustes de rendimiento y batería' },
];

/** Lo que cambia por jugar desde México. */
export const MEXICO = [
  { t: 'Conseguir la consola', d: 'Vías de compra, qué revisar al importar y qué debe decir el recibo.', href: '/guias/comprar-steam-deck-en-mexico/', ancla: 'Vías para comprar Steam Deck en México' },
  { t: 'Pagar juegos en pesos', d: 'Una cuenta con región México ve la tienda y paga en pesos mexicanos.', href: '/guias/ofertas-de-steam-desde-mexico/', ancla: 'Ofertas de Steam en pesos' },
  { t: 'Resolver una falla', d: 'Qué probar en casa y cuándo toca acudir al Soporte de Steam.', href: '/guias/problemas-comunes-steam-deck/', ancla: 'Problemas comunes de Steam Deck' },
];

export const SITUACIONES = [
  ['Todavía no la compras', 'Modelo, vía de compra y garantía', '/guias/comprar-steam-deck-en-mexico/', 'Steam Deck en México'],
  ['La acabas de recibir', 'Idioma, red, cuenta y actualización', '/guias/primer-encendido-y-configuracion/', 'Primer encendido'],
  ['La batería dura poco', 'Límite de cuadros, TDP y brillo', '/guias/ajustes-de-rendimiento-y-bateria/', 'Rendimiento y batería'],
  ['Un juego no reconoce el control', 'Plantillas y configuraciones de la comunidad', '/guias/steam-input-controles-en-juegos/', 'Steam Input'],
  ['Te quedaste sin espacio', 'Tarjeta UHS-I y formato desde SteamOS', '/guias/microsd-para-steam-deck/', 'MicroSD para Steam Deck'],
  ['Quieres jugar en la sala', 'Hub USB-C, resolución y varios controles', '/guias/jugar-en-tv-y-multijugador-local/', 'Steam Deck en la TV'],
] as const;

export const PREGUNTAS_PORTADA = [
  { pregunta: '¿Qué es Steam Deck?', respuesta: 'Es una consola portátil de Valve que corre los juegos compatibles de tu biblioteca de Steam. Usa SteamOS, un sistema basado en Linux, y trae los controles integrados. También se conecta a una televisión o a un monitor con un hub USB-C.' },
  { pregunta: '¿Se vende oficialmente en México?', respuesta: 'A la fecha de revisión de nuestra guía de compra, México no aparecía entre los países con venta oficial. La lista ha crecido con los años, así que revísala en steamdeck.com antes de buscar otra vía.' },
  { pregunta: '¿Necesito comprar otra vez los juegos que tengo en la PC?', respuesta: 'No. Es la misma cuenta y la misma biblioteca de Steam. Inicias sesión, descargas el juego en la consola y, si el título usa Steam Cloud, continúas la partida que dejaste en la computadora.' },
  { pregunta: '¿Cómo sé si un juego funciona bien en Steam Deck?', respuesta: 'La ficha de cada juego en Steam muestra su compatibilidad: Verificado, Jugable, No compatible o Desconocido. Un Verificado funciona sin ajustes; un Jugable puede pedir algún cambio en texto o controles.' },
  { pregunta: '¿Conviene la versión LCD o la OLED?', respuesta: 'Rinden igual en los juegos. La OLED tiene mejor pantalla, más batería y Wi-Fi 6E; la LCD es el punto de entrada. Si juegas mucho tiempo lejos de un enchufe, la diferencia de batería se nota más que la de almacenamiento.' },
  { pregunta: '¿Se puede jugar sin internet?', respuesta: 'Sí, en los títulos que lo permiten y después de haber configurado la consola con conexión. Antes de salir, abre el juego una vez en línea para que descargue lo que falta y sincronice la partida.' },
  { pregunta: '¿Qué accesorio compro primero?', respuesta: 'Un protector de pantalla: cuesta poco y ayuda a evitar rayones. Después, una microSD si te falta espacio. El cargador y el estuche ya vienen en la caja, y el hub o dock solo hace falta para jugar en la televisión.' },
  { pregunta: '¿steamdeck.mx vende consolas o es de Valve?', respuesta: 'Ninguna de las dos. Es un sitio editorial independiente con guías en español para México. No vende equipos, no usa enlaces de afiliados y no está afiliado a Valve Corporation.' },
];

export const PREGUNTAS_GUIAS = [
  { pregunta: '¿Por cuál guía empiezo si apenas voy a comprar?', respuesta: 'Por la comparación entre LCD y OLED y después por la de compra en México. La primera define qué modelo buscas; la segunda, por qué vía conseguirlo y qué pedir por escrito al vendedor.' },
  { pregunta: '¿Y si ya tengo la consola?', respuesta: 'Empieza por el primer encendido, sigue con los juegos verificados y termina con los ajustes de rendimiento y batería. Con esas tres guías ya puedes jugar con la consola bien configurada.' },
  { pregunta: '¿Cada cuándo se revisan las guías?', respuesta: 'De forma periódica. La fecha de la última revisión aparece arriba en cada guía y solo cambia cuando se vuelve a comprobar lo que afirma.' },
  { pregunta: '¿Qué significa «Antes de decidir, comprueba»?', respuesta: 'Es la lista de datos que pueden cambiar después de publicar la guía, como modelos a la venta, precios o versiones de SteamOS. Revísalos en la fuente oficial antes de pagar o modificar algo.' },
  { pregunta: '¿Por qué no publican precios?', respuesta: 'Porque cambian con el tipo de cambio, los impuestos de importación y las rebajas. Una cifra vieja confunde más de lo que ayuda; explicamos cómo calcular el costo total y dónde consultarlo.' },
  { pregunta: '¿Las guías sirven para la LCD y para la OLED?', respuesta: 'Sí. Las dos usan SteamOS y corren los mismos juegos. Cuando un ajuste depende de la pantalla, por ejemplo la frecuencia de 90 Hz de la OLED, la guía lo dice.' },
  { pregunta: '¿Necesito saber Linux para seguirlas?', respuesta: 'No. Casi todo se hace desde el menú de la consola. El modo escritorio solo aparece en temas concretos, como los mods manuales, y ahí cada paso está explicado.' },
  { pregunta: '¿Puedo leer las guías en otro formato?', respuesta: 'Sí. Cada guía tiene una versión en Markdown y todas salen también en el canal RSS del sitio, para leerlas en tu lector preferido o guardarlas.' },
];
