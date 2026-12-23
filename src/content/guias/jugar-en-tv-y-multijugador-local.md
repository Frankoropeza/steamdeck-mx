---
title: "Jugar en TV con Steam Deck y multijugador local"
description: "Conectar la Steam Deck a la televisión con dock o hub USB-C, qué resolución usar, emparejar varios controles y jugar a distancia con Remote Play Together."
categoria: jugar
orden: 7
pubDate: 2026-12-23
revisado: 2026-12-23
keywords: ["Steam Deck en TV", "dock Steam Deck", "multijugador local Steam Deck", "Remote Play Together"]
fuentes:
  - titulo: "Especificaciones técnicas oficiales de Steam Deck (puertos y salida de video)"
    url: "https://www.steamdeck.com/es/tech"
  - titulo: "Tienda de Steam"
    url: "https://store.steampowered.com/"
verificar:
  - "Que el hub o dock entregue carga por Power Delivery y video por DisplayPort Alt Mode; sin ambos, la televisión no recibe imagen o la consola se descarga jugando."
  - "Que el juego soporte Remote Play Together: lo indica su ficha en la tienda."
faqs:
  - pregunta: "¿La Steam Deck puede jugar a 4K en la televisión?"
    respuesta: "Puede enviar señal a una televisión 4K, pero renderizar juegos a esa resolución supera su potencia. Lo razonable es fijar la resolución del juego en 1080p o 720p y dejar que la televisión escale. Se ve bien y conserva los cuadros."
  - pregunta: "¿Cuántos controles puedo conectar?"
    respuesta: "Varios por Bluetooth y los que quepan por USB en el hub. En la práctica, cuatro controles para juegos de sofá funcionan sin problema; los propios mandos de la consola cuentan como uno más si está en el dock."
  - pregunta: "¿Necesito el dock oficial?"
    respuesta: "No. Cualquier hub USB-C con Power Delivery de 45 W y salida HDMI o DisplayPort funciona. El dock oficial está probado por Valve y recibe actualizaciones, pero no es obligatorio."
---

Una Steam Deck conectada a la televisión es una consola de sala barata y sin instalar nada: el mismo sistema, la misma biblioteca, los mismos guardados. Esta guía cubre el montaje y las dos formas de jugar acompañado.

## Lo que necesitas

- Un **dock o hub USB-C** que entregue carga (Power Delivery, 45 W o más) y salida de video (HDMI o DisplayPort por DisplayPort Alt Mode).
- Un cable HDMI a la televisión.
- El cargador de la consola conectado al hub.
- Uno o más **controles** Bluetooth o USB.

La guía [Accesorios para Steam Deck](/guias/accesorios-steam-deck/) detalla qué exigirle al hub.

## Montaje en cinco pasos

1. Conecta el cargador al hub y el hub a la televisión por HDMI.
2. Pon la consola en el dock o conecta el hub a su puerto USB-C.
3. La imagen pasa a la televisión de forma automática. Si no, apaga y enciende la pantalla de la consola con el botón de encendido.
4. Empareja el control desde Ajustes, Bluetooth, o conéctalo por USB al hub.
5. Abre el juego. En sus opciones gráficas, fija la resolución en 1080p (o 720p si es exigente).

## Resolución y rendimiento en la televisión

La pantalla de la consola es de 1280 × 800; una televisión pide 1920 × 1080 o más. Renderizar a más resolución cuesta cuadros. Dos caminos:

- **Resolución del juego a 1080p** y ajustes gráficos un escalón más bajos que en portátil. Para juegos ligeros y medianos.
- **Resolución del juego a 720p** y dejar que la televisión escale. Para juegos exigentes. Con FSR activado en el panel de rendimiento, la imagen aguanta bien.

Conectada al cargador, la consola puede usar toda su potencia: en el panel de rendimiento, quita los límites de TDP que tuvieras para batería.

## Multijugador local

Los juegos de sofá (peleas, deportes, fiestas, cooperativos) funcionan igual que en PC. Cada control emparejado se asigna a un jugador. Si la consola está en el dock, sus mandos integrados pueden ser el jugador uno, aunque suele ser más cómodo que todos usen control externo.

Steam Input permite una configuración distinta para cada control. Si un juego confunde los jugadores, revisa en la configuración de mando el orden de los controles.

## Remote Play Together: multijugador local a distancia

Muchos juegos de multijugador local permiten invitar a amigos por internet como si estuvieran en el sofá. Solo el anfitrión necesita tener el juego; los invitados juegan por streaming desde cualquier dispositivo con Steam, incluso otro Steam Deck o el móvil con Steam Link.

1. Abre el juego.
2. Desde la lista de amigos (botón Steam, Amigos), invita a Remote Play Together.
3. El invitado acepta y ve tu pantalla con su control activo.

La calidad depende de la conexión de ambos. Conecta la consola por Ethernet al hub si puedes; mejora la estabilidad.

## Consejos

- Con la consola en el dock durante horas, la temperatura sube más que en portátil porque el chip trabaja a plena potencia. Es normal que el ventilador se escuche.
- Al sacar la consola del dock, la pantalla vuelve a la interna. Si algún juego se queda en resolución de televisión, cámbiala desde sus opciones.
- Para jugar en la Deck a juegos que corren en tu PC de escritorio, la vía es otra: [Remote Play y partidas en la nube](/guias/remote-play-y-partidas-en-la-nube/).
