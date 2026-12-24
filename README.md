# Mundo virtual

Un mundo 3D de estilo cómic con personajes que se mueven, se expresan y actúan, pensado para crear historias, documentales y vídeos. La idea completa y los pasos están en [docs/IDEA.md](docs/IDEA.md).

## Qué funciona ya

- **Tienen vida propia.** Les dices qué hacer («id al cine y luego a bailar») y ellos ponen el camino, los gestos y la conversación. Si no les dices nada, deciden solos según lo que les apetece (hambre, cansancio, aburrimiento), sus gustos y lo que ya han hecho. Se proponen planes, no siempre están de acuerdo, a veces discuten y hacen las paces. Puedes intervenir en cualquier momento.
- **Ella y él**, con el mismo esqueleto. Los dos hacen exactamente lo mismo; solo cambia el aspecto. Llevas a uno y el otro le acompaña: pasea a su lado, conversa por turnos, baila al compás y mira las peleas.
- **Un parque fijo:** plaza con fuente, cuatro caminos, paseo circular, bancos, farolas, arboledas, un parterre, un café, una heladería, un cine al aire libre y una pista de baile. Te puedes sentar en cualquier banco.
- **Café:** se entra, se elige mesa y se sientan. El camarero toma nota, prepara el pedido, lo lleva en la bandeja con las dos manos, lo sirve plato a plato y luego recoge. Hay cinco bebidas y seis cosas de comer. Cada mordisco deja su hueco, caen migas, mastican, y la bebida baja con el vaso inclinado.
- **Heladería:** cucuruchos de cuatro sabores, polos y piruletas; los lamen de abajo arriba, se van gastando y al final se muerde lo que se pueda morder.
- **Saben comer cualquier cosa:** morder, picar, lamer y beber son habilidades sueltas que se adaptan a la forma de lo que tengan delante.
- **Cine:** tres películas cortas dibujadas por código; las comentan mientras las ven y al salir.
- **Baile:** el suelo se enciende y suena la música, al compás.
- **Primeros planos:** la cámara se acerca a quien come o bebe.
- **Mapa:** se ve dónde están, hacia dónde miran y qué hay en cada sitio; se señala un punto y van.
- **Andar y correr** hacia donde tocas, buscando el camino entre los obstáculos.
- **Movimientos:** saltar, volteretas, mortales, rueda, pino, golpes, patadas, bailar, pirueta y lanzar un beso.
- **Expresiones y mirada:** sonríe, ríe, guiña, se sorprende, se enfada… y mira a la cámara.
- **Pelea** entre ellos o contra un robot, con niveles de dificultad. Los cuerpos son sólidos y los golpes empujan.
- **Cámara de cine** que elige planos y recorridos según lo que pasa y rodea lo que estorba. No cambia de sentido de golpe: enlaza un plano con el siguiente, y solo corta dentro del cine.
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
| Botones amarillos | qué hacen: cine, bailar, café, helado, pelea, robot, pasear, sentarse, discutir, acrobacias |
| «Diles qué hacer…» | lo mismo con tus palabras, varias cosas seguidas si quieres |
| Mapa (círculo de abajo a la derecha) | se amplía; toca un sitio y elige ir andando o lo que se hace allí |
| Mando (círculo de abajo a la izquierda) | los llevas con el pulgar, con la cámara detrás; a fondo, corren |
| Cartel amarillo de arriba | qué está pasando; al tocarlo, la historia. ✕ para el plan |
| Más → Vida propia | si deciden ellos cuando no les dices nada |
| Más → Improvisar con Claude | solo dentro de claude.ai: escribe diálogos nuevos y entiende órdenes más libres |
| Tocar el suelo | va hasta allí; si está lejos, corre |
| Mantener el dedo | te sigue |
| Tocar al otro personaje, o «Llevar a…» | pasas a llevarlo tú |
| Tocar el café, una mesa o la heladería | van allí a tomar algo; la carta sale abajo |
| Tocar el cielo | cambia de plano |
| Más | movimientos sueltos, vistas, compañero, colores y otras opciones |
| Más → Hablar | escribes una frase y la dice el personaje que llevas |
| Voz: sí / no | con sonido o solo con bocadillos |
| Dos dedos | mueves tú la cámara |
| Flechas o WASD, Mayús y Espacio | andar, correr y saltar |

## Añadir un lugar o un objeto

Se crea con `pieza([...])` y se coloca con `enLocal(...)`, o con `registra(objeto)` si va suelto. No hay que escribir colisiones: el motor (`src/10a-fisica.js`) las saca de la malla. `accesible(x, z)` dice si se puede llegar a un punto. La prueba `gimnasio` lo comprueba con una sala inventada.

## Añadir algo de comer o de beber

Se añade una ficha a `CARTA` (`src/10b1-comida.js`) con su nombre, su forma y su color. No se escribe ningún gesto:

```js
manzana: {n: 'Manzana', un: 'una manzana', re: 'manzana', en: 'cafe', precio: '1,00',
  morder: {caja: [[-.7, -.1, -.7], [.7, 1.2, .7]], f: (x, y, z) => hypot(x, y - .52, z) - .5, color: (x, y, z, mordido) => mordido ? '#fff3dc' : '#d8392f'}}
```

De la forma salen los bocados, si se coge con una mano o con las dos, por dónde, y cuánto se abre la boca. De la ficha salen el botón de la carta, la pizarra, lo que dicen al pedirlo y que lo entiendan por escrito. Hay cuatro maneras: `morder`, `picar`, `lamer` y `beber`. La prueba `comidas` se come todo lo de la carta y dos cosas inventadas. Lo que dicen al pedir hay que grabarlo (ver «Voces»).

## Añadir un plan

En `PLANES` (`src/24c-vida.js`). Es un guion con pausas: `yield 2` espera dos segundos, `yield* anda(x, z)` van hasta allí, `yield* hablan('tema')` conversan. Se puede cortar en cualquier paso. Para que lo entienda por escrito, se añade a `ORDENES`; para que lo elijan solos, a `LIBRES`, `EFECTO` y `PROPONE`.

Improvisar con Claude pide permiso a quien mira y gasta de su límite de uso. Para no abusar, hace como mucho 15 peticiones seguidas sin que toques nada. Si no está o falla, siguen con lo escrito.

## Voces

Las frases fijas están grabadas en `voces.js`, con los tiempos de cada vocal para que los labios vayan a la vez. Lo que escribes tú lo dice la voz en español del navegador; si no tiene, salen solo los labios y el bocadillo.

Las conversaciones están en `TEMAS` (`src/20b-voz.js` y `src/20c-dialogos.js`). Tras añadir una frase, hay que grabarla con `herramientas/voces.py`, que explica cómo al principio.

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
