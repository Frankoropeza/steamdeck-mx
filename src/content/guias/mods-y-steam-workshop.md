---
title: "Mods en Steam Deck: Steam Workshop y mods manuales"
description: "Instalar mods en Steam Deck: Steam Workshop desde la consola y mods manuales en modo escritorio. Qué funciona, qué rompe partidas y cómo volver atrás."
categoria: juegos
orden: 4
pubDate: 2026-12-23
revisado: 2026-12-23
keywords: ["mods Steam Deck", "Steam Workshop Steam Deck", "instalar mods Steam Deck", "modo escritorio mods"]
fuentes:
  - titulo: "Comunidad de Steam (Workshop)"
    url: "https://steamcommunity.com/workshop/"
  - titulo: "Preguntas frecuentes oficiales de Steam Deck"
    url: "https://www.steamdeck.com/es/faq"
verificar:
  - "Que el juego siga soportando mods tras su última actualización: una actualización del juego puede desactivar mods hasta que sus autores los adapten."
  - "La compatibilidad de un mod con la versión de Proton que usa el juego; la página del mod suele indicarlo."
faqs:
  - pregunta: "¿Los mods anulan la garantía o rompen SteamOS?"
    respuesta: "No. Los mods viven en la carpeta del juego, no en el sistema. Lo peor que puede pasar es que el juego no arranque; se resuelve quitando el mod o verificando los archivos del juego desde sus propiedades."
  - pregunta: "¿Puedo usar mods en juegos multijugador?"
    respuesta: "Depende del juego. Muchos títulos en línea prohíben mods y pueden sancionar la cuenta. Úsalos solo donde el juego lo permita de forma explícita."
  - pregunta: "¿Los mods de Workshop se descargan en la Deck automáticamente?"
    respuesta: "Sí. Al suscribirte a un mod, Steam lo descarga en cualquier dispositivo donde tengas el juego instalado, incluida la consola."
---

Modificar juegos en Steam Deck es tan posible como en PC, porque la consola es una PC. Hay dos vías: Steam Workshop, integrada y sin complicaciones, y los mods manuales, que piden modo escritorio y algo más de cuidado.

## Vía 1: Steam Workshop

Es la integración oficial de mods de Steam. Si el juego la soporta, verás la pestaña Workshop en su página de la comunidad.

1. Desde la consola o desde el navegador, abre la página Workshop del juego.
2. Busca el mod y pulsa **Suscribirse**.
3. Steam lo descarga la próxima vez que abras el juego. Dentro del juego, los mods suscritos aparecen en su gestor de mods o se activan solos, según el título.

Ventajas: no tocas archivos, las actualizaciones del mod llegan solas y desuscribirte lo elimina. Es la vía recomendada para cualquier juego que la tenga.

## Vía 2: mods manuales (modo escritorio)

Para juegos sin Workshop o mods que solo existen fuera de Steam.

1. Entra al modo escritorio: botón Steam, Apagar, Cambiar a escritorio.
2. Descarga el mod con el navegador. Guárdalo en una carpeta propia, por ejemplo `Descargas/mods`.
3. Localiza la carpeta del juego. En SteamOS, los juegos de Steam viven bajo `~/.local/share/Steam/steamapps/common/` (o la ruta equivalente en la microSD). Desde el cliente de Steam en escritorio, las propiedades del juego tienen un acceso directo a la carpeta local.
4. Copia los archivos del mod donde indique su página. Haz antes una copia de la carpeta original que vayas a sobrescribir.
5. Vuelve al modo de juego y prueba.

Si el juego corre con Proton, algunos mods que inyectan código necesitan un paso adicional (variables de lanzamiento en las opciones del juego). La página del mod lo indica cuando aplica; si no lo dice, el mod no debería necesitarlo.

## Gestores de mods

Los gestores de mods para PC son programas de Windows o Linux. En modo escritorio pueden instalarse, pero cada uno tiene sus particularidades y mantenerlos funcionando en SteamOS lleva tiempo. Para una o dos modificaciones, la copia manual es más rápida y fácil de revertir.

## Cómo volver atrás

- **Workshop:** desuscríbete del mod. Si el juego sigue raro, verifica la integridad de los archivos del juego desde sus propiedades.
- **Manual:** restaura la copia que hiciste o verifica la integridad de los archivos: Steam vuelve a descargar lo que cambió.

## Precauciones

- Los mods pueden romper partidas guardadas. Respalda la carpeta de guardados antes de probar uno grande.
- Las actualizaciones del juego pueden desactivar mods. Si un juego deja de abrir tras actualizarse, lo primero es sospechar de ellos.
- En juegos en línea, respeta las reglas del juego. Un mod cosmético puede bastar para una sanción.

Para elegir juegos que acepten mods y además estén Verificados, la guía [Juegos verificados para empezar](/guias/juegos-verificados-para-empezar/) incluye varios con Workshop activo.
