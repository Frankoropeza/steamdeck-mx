---
title: "Ajustes de rendimiento y batería para juegos en Steam Deck"
description: "Panel de rendimiento de Steam Deck juego por juego: límite de cuadros, frecuencia, TDP, escalado FSR y perfiles. Qué combinación alarga la batería."
categoria: jugar
orden: 5
pubDate: 2026-12-23
revisado: 2026-12-23
keywords: ["rendimiento Steam Deck", "batería Steam Deck juegos", "TDP Steam Deck", "FSR Steam Deck"]
fuentes:
  - titulo: "Especificaciones técnicas oficiales de Steam Deck"
    url: "https://www.steamdeck.com/es/tech"
  - titulo: "Preguntas frecuentes oficiales de Steam Deck"
    url: "https://www.steamdeck.com/es/faq"
verificar:
  - "Los nombres exactos de las opciones del panel de rendimiento pueden cambiar entre versiones de SteamOS; los conceptos se mantienen."
faqs:
  - pregunta: "¿Qué ajuste alarga más la batería?"
    respuesta: "El límite de cuadros por segundo. Bajar de 60 a 40 o 30 reduce el trabajo del chip y, con él, el consumo. Después, el límite de TDP. Bajar el brillo también ayuda, sobre todo en la pantalla OLED."
  - pregunta: "¿Es malo limitar el TDP?"
    respuesta: "No. Solo acota la potencia máxima que el chip puede pedir. En juegos ligeros no se nota; en exigentes puede bajar los cuadros. Es la herramienta para equilibrar batería y fluidez, y se puede guardar por juego."
  - pregunta: "¿FSR hace que los juegos se vean peor?"
    respuesta: "FSR reescala una imagen de menor resolución a la de la pantalla. En 7 pulgadas, el resultado suele ser difícil de distinguir del nativo y gana muchos cuadros. Se activa en el panel cuando el juego corre a una resolución inferior a 1280 × 800."
---

El panel de rendimiento es la herramienta más útil de la Steam Deck y la que menos gente abre. Con cuatro ajustes puedes convertir un juego que tartamudea y agota la batería en una partida estable de dos horas. Esta guía explica cada control y propone combinaciones.

## Dónde está

Durante un juego, pulsa el botón de acceso rápido (los tres puntos). En la pestaña con el icono de batería está el panel de rendimiento. Lo primero que conviene activar: **Perfil por juego**, para que lo que ajustes aquí se guarde solo para ese título.

## Los controles, de más a menos impacto

### Límite de cuadros por segundo

Fija el máximo de cuadros que el juego dibuja. Menos cuadros, menos consumo y menos calor. Valores prácticos:

- **60**: juegos ligeros, 2D, cartas. La batería aguanta bien.
- **40**: el punto dulce para acción y mundos abiertos. Se siente fluido y ahorra mucho frente a 60.
- **30**: juegos muy exigentes. Es estable, aunque menos suave.

En la OLED, la pantalla puede ir hasta 90 Hz. Con 45 cuadros a 90 Hz o 40 a 80 Hz, cada cuadro se muestra dos veces; la primera opción se ve un poco más fluida y la segunda gasta algo menos.

### Frecuencia de la pantalla

Ajusta la tasa de refresco. Lo ideal es que sea múltiplo del límite de cuadros: 60 Hz para 30 o 60 cuadros, 40 Hz para 40 en la LCD, y 80 Hz para 40 o 90 Hz para 45 en la OLED. Así cada cuadro se muestra el mismo tiempo y el movimiento se ve uniforme.

### Límite de TDP

Acota la potencia del chip, de 3 a 15 W. Un juego ligero corre igual con 6 W que con 15 W, pero consume la mitad. Baja el TDP hasta que los cuadros empiecen a caer, y súbelo un escalón.

### Escalado y FSR

Si bajas la resolución del juego por debajo de 1280 × 800, el panel ofrece filtros de escalado. **FSR** es el que mejor conserva la nitidez. Un juego pesado a 960 × 600 con FSR activado gana cuadros con una pérdida visual pequeña en 7 pulgadas.

### Reloj de GPU manual

Para casos puntuales en los que el juego no aprovecha bien la potencia automática. La mayoría de la gente no lo necesita; déjalo en automático salvo que estés midiendo.

## Superposición de rendimiento

El panel tiene niveles de superposición, del 0 al 4. El nivel 1 muestra solo los cuadros por segundo; el 4, consumo, temperatura y uso de CPU y GPU. Úsalo mientras ajustas y vuélvelo a 0 para jugar.

## Combinaciones sugeridas

| Tipo de juego | Cuadros | Pantalla | TDP | Escalado |
|---|---|---|---|---|
| 2D, cartas, indies | 60 | 60 Hz | 5 a 7 W | Nativo |
| Acción y RPG medianos | 40 | 80 Hz (OLED) / 40 Hz (LCD) | 8 a 10 W | Nativo |
| Mundo abierto exigente | 30 | 60 Hz | Automático | FSR si bajas resolución |
| Jugando conectada al cargador | Sin límite extra | Máxima | Automático | Nativo |

Son puntos de partida. Cada juego es distinto; activa la superposición, prueba cinco minutos y guarda el perfil.

## Dentro del juego también cuenta

El panel ayuda, pero las opciones gráficas del juego mandan: sombras, oclusión ambiental y distancia de dibujado son lo primero que bajar. Algunos títulos incluyen un perfil «Steam Deck» en sus opciones; es el mejor punto de partida cuando existe.

Si el problema no es el rendimiento sino los controles, la guía [Steam Input](/guias/steam-input-controles-en-juegos/) explica cómo reconfigurarlos por juego.
