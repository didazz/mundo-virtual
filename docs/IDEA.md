# La idea

Crear un mundo virtual con personajes que interactúan entre sí y ejecutan guiones y diálogos, para hacer historias, documentales y vídeos de YouTube. El avatar es la primera pieza, no el final.

## Piezas

Propuesta de partida; se irá ajustando.

| Pieza | Qué hace | Estado |
|---|---|---|
| Vida | hacen planes, conversan, recuerdan y deciden; tú diriges con intenciones, no con movimientos | hecho: 11 planes, autonomía y memoria |
| Guion | un texto con escenas, personajes, diálogos y acciones que el mundo interpreta | por hacer |
| Personajes | aspecto, voz, gestos y movimientos de cada uno | ella, él, camarero y heladera, cada uno con su voz; el robot, sin voz |
| Escenarios | lugares donde pasan las cosas | un parque fijo con café, heladería, cine y pista de baile |
| Dirección | cámara que elige planos, sigue a quien habla y obedece al guion | elige planos sola; falta lo demás |
| Diálogos | voz, labios sincronizados y subtítulos | hecho; dentro de claude.ai, Claude puede improvisarlos |
| Vídeo | grabar la escena en horizontal o en vertical | por hacer |

## Norma

Todos los personajes pueden hacer lo mismo. Uno nuevo aporta solo su aspecto (cuerpo, ropa, pelo, cara); los movimientos, los gestos, la mirada y los choques son comunes.

**Nada se hace para un caso concreto.** Una habilidad se escribe para una clase de cosas y se adapta a la que tenga delante a partir de sus datos (forma, tamaño, sitio). Añadir algo parecido tiene que ser rellenar una ficha, no escribir otro gesto. Al hacer algo nuevo, la prueba incluye un ejemplo inventado que el código no conoce.

| Sistema | ¿Vale para cualquiera? |
|---|---|
| Andar, chocar, esquivar | sí: sale de la malla de cada objeto |
| Movimientos, gestos, mirada, voz y labios | sí: para todos los personajes |
| Comer y beber | sí: sale de la forma de cada cosa; faltan los cubiertos |
| Sentarse | en cualquier silla o banco suelto; a la mesa, solo en las del café |
| Servir y vender | sirve cualquier cosa de la carta, pero camarero y heladera están atados a su local |
| Comer fuera de la mesa | solo lo que se lame |
| Usar objetos (coger, llevar, abrir, dar) | no: pendiente |

Los choques tampoco dependen del lugar: una habitación, un gimnasio o una casa nuevos funcionan sin escribir colisiones a mano.

## Ejemplo de guion

Solo orientativo; el formato está por decidir.

```
ESCENA parque, mañana

ANA entra por la izquierda y se para junto a la fuente.
ANA (sonríe): ¡Por fin has llegado!
ROBOT se gira hacia ANA.
ROBOT: Llevo aquí desde ayer.
CÁMARA primer plano de ANA
ANA (sorpresa): ¿Desde ayer?
```

## Pasos

1. ~~**Separar `index.html` en piezas**~~ (hecho: `src/`).
2. **Primera escena completa:** dos personajes, un diálogo de unos 30 segundos escrito en un guion y exportado a vídeo.
3. **Crecer:** más personajes, más escenarios y más acciones.
