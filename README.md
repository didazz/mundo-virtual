# Mundo virtual

Un mundo 3D de estilo cómic con personajes que se mueven, se expresan y actúan, pensado para crear historias, documentales y vídeos. La idea completa y los pasos están en [docs/IDEA.md](docs/IDEA.md).

## Qué funciona ya

- **Ella y él**, con el mismo esqueleto. Los dos hacen exactamente lo mismo; solo cambia el aspecto. Llevas a uno y el otro le acompaña: pasea a su lado, conversa por turnos, baila al compás y mira las peleas.
- **Un parque fijo:** plaza con fuente, cuatro caminos, paseo circular, bancos, farolas, arboledas, un parterre, un café y una heladería.
- **Café:** se entra, se elige mesa y se sientan. El camarero toma nota, prepara el pedido y lo trae en la bandeja: café, zumo, refresco y hamburguesa con patatas. Se bebe, se muerde y se acaba de verdad.
- **Heladería:** cuatro sabores; se lo comen a lametones, quietos o paseando.
- **Andar y correr** hacia donde tocas, buscando el camino entre los obstáculos.
- **Movimientos:** saltar, volteretas, mortales, rueda, pino, golpes, patadas, bailar, pirueta y lanzar un beso.
- **Expresiones y mirada:** sonríe, ríe, guiña, se sorprende, se enfada… y mira a la cámara.
- **Pelea** contra un robot, con niveles de dificultad. Los cuerpos son sólidos y los golpes empujan.
- **Cámara de cine** que elige planos y recorridos según lo que pasa y rodea lo que estorba. No corta ni cambia de sentido de golpe: enlaza un plano con el siguiente.
- **Choques:** un motor común para cualquier lugar. El volumen de cada objeto sale de su propia malla, y de ahí se calculan los caminos, los pasos cortos en sitios estrechos, los brazos que esquivan y la distancia entre personas.

- **Voz y labios:** conversan con frases de verdad, cada uno con su voz. La boca sale del texto: redonda en la «o», cerrada en la «p». También dicen lo que tú escribas.

Todavía no hay guiones ni grabación de vídeo.

## Verlo

Abre `index.html` en el navegador (necesita internet para cargar three.js y las letras), o sírvelo en local:

```
npm run ver        # http://localhost:8080
```

| Control | Qué hace |
|---|---|
| Tocar el suelo | va hasta allí; si está lejos, corre |
| Mantener el dedo | te sigue |
| Tocar al otro personaje, o «Llevar a…» | pasas a llevarlo tú |
| Tocar el café, una mesa o la heladería | van allí a tomar algo; la carta sale abajo |
| Tocar el cielo | cambia de plano |
| Más | movimientos, lucha, compañero, colores y otras opciones |
| Más → Hablar | escribes una frase y la dice el personaje que llevas |
| Voz: sí / no | con sonido o solo con bocadillos |
| Dos dedos | mueves tú la cámara |
| Flechas o WASD, Mayús y Espacio | andar, correr y saltar |

## Añadir un lugar o un objeto

Se crea con `pieza([...])` y se coloca con `enLocal(...)`, o con `registra(objeto)` si va suelto. No hay que escribir colisiones: el motor (`src/10a-fisica.js`) las saca de la malla. `accesible(x, z)` dice si se puede llegar a un punto. La prueba `gimnasio` lo comprueba con una sala inventada.

## Voces

Las frases fijas están grabadas en `voces.js`, con los tiempos de cada vocal para que los labios vayan a la vez. Lo que escribes tú lo dice la voz en español del navegador; si no tiene, salen solo los labios y el bocadillo.

Las conversaciones están en `TEMAS` (`src/20b-voz.js`). Tras añadir una frase, hay que grabarla con `herramientas/voces.py`, que explica cómo al principio.

Créditos: las voces de ella, él y la heladera son `es_ES-sharvard-medium` de [Piper](https://huggingface.co/rhasspy/piper-voices), entrenada con el [Sharvard Corpus](https://datashare.ed.ac.uk/handle/10283/574) (CC BY 3.0); la del camarero es `es_ES-davefx-medium` (CC0). Si publicas un vídeo con ellas, cita la primera.

## Pruebas

```
npm install
npx playwright install chromium
npm run pruebas              # todas
npm run pruebas -- brazos    # solo una
```

## Archivos

- `src/`: el mundo por piezas (personajes, movimientos, pelea, parque, cámara…), en el orden de su número. **Se edita aquí.**
- `index.html`: el resultado de unirlas con `npm run montar`. Se abre tal cual, sin servidor.
- `voces.js`: las frases grabadas. Tiene que ir junto a `index.html`.
- `herramientas/`: lo que graba las voces.
- `pruebas/pruebas.mjs`: las comprobaciones automáticas. Las de movimiento se pasan con cada personaje.
- `docs/IDEA.md`: hacia dónde va el proyecto.
