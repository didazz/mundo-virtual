# Mundo virtual

Un mundo 3D de estilo cómic con personajes que se mueven, se expresan y actúan, pensado para crear historias, documentales y vídeos. La idea completa y los pasos están en [docs/IDEA.md](docs/IDEA.md).

## Qué funciona ya

- **Dos personajes** sobre el mismo esqueleto: ella y un robot.
- **Andar y correr** hacia donde tocas, rodeando los obstáculos.
- **Movimientos:** saltar, volteretas, mortales, rueda, pino, golpes, patadas, bailar y pirueta.
- **Expresiones y mirada:** sonríe, ríe, guiña, se sorprende, se enfada… y mira a la cámara.
- **Pelea** contra el robot, con niveles de dificultad.
- **Cámara de cine** que elige planos y recorridos según lo que pasa.
- **Choques:** los brazos no atraviesan el cuerpo, ni ella los árboles.

Todavía no hay guiones, diálogos, voz ni grabación de vídeo.

## Verlo

Abre `index.html` en el navegador (necesita internet para cargar three.js y las letras), o sírvelo en local:

```
npm run ver        # http://localhost:8080
```

| Control | Qué hace |
|---|---|
| Tocar el suelo | va hasta allí; si está lejos, corre |
| Mantener el dedo | te sigue |
| Tocar el cielo | cambia de plano |
| Dos dedos | mueves tú la cámara |
| Flechas o WASD, Mayús y Espacio | andar, correr y saltar |

## Pruebas

```
npm install
npx playwright install chromium
npm run pruebas              # todas
npm run pruebas -- brazos    # solo una
```

## Archivos

- `index.html`: el mundo entero, sin compilar. Modelado, esqueleto, movimientos, pelea, cámara y botones.
- `pruebas/pruebas.mjs`: las comprobaciones automáticas.
- `docs/IDEA.md`: hacia dónde va el proyecto.
