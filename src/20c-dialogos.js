/* ---------- diálogos de cada plan ----------
 E: ella · L: él · A: quien propone · B: el otro (se graban con las dos voces) · tras «>» la cara de quien escucha
 Al principio, entre [ ], la cara y el gesto de quien habla: [enfado], [risa anima]… */
Object.assign(TEMAS,{
 'va.cine':[
  ['E:¿Tú prefieres sentarte delante o detrás?','L:Delante. Detrás me distraigo. >risa','E:Delante también te distraes.'],
  ['L:Espero que no me cuentes el final.','E:Si no la he visto. >sorpresa','L:Tú los finales los adivinas. >risa']],
 'peli.estrellas':[['E:Mira cuántas estrellas.','L:[sorpresa]Y cuánto fuego sale de ese cohete.'],['L:¿Tú subirías a un cohete?','E:Contigo de piloto, no. >risa']],
 'peli.monstruo':[['E:[sorpresa]No vayas hacia el lago, no vayas.','L:Siempre van hacia el lago.'],['L:[sorpresa]¿Qué ha sido eso?','E:Calla, que ya sale.']],
 'peli.amor':[['E:Llevan media película sin mojarse.','L:Es que cada uno trae su paraguas. >risa'],['L:Dile algo, hombre, dile algo.','E:No te oyen. >risa']],
 'tras.estrellas':[['L:El marciano saludaba igual que tú.','E:[risa]Qué gracioso. ¿Tú crees que hay alguien ahí arriba? >pensar','L:Seguro. Y también harán cola para el cine. >risa']],
 'tras.monstruo':[['E:Al final el monstruo solo quería un amigo.','L:Pues podía haber avisado antes de salir del agua. >risa','E:¿Has pasado miedo? >pensar','L:Yo no. Es que hacía fresco. >risa']],
 'tras.amor':[['E:Me ha gustado que no se dijeran nada.','L:Con el arcoíris ya estaba todo dicho. >sonrisa','E:Vaya, qué romántico te pones.','L:Es la película, luego se me pasa. >risa']],
 'va.baile':[
  ['E:Hoy te enseño yo un paso nuevo.','L:Miedo me da. >risa','E:Tú solo sígueme.'],
  ['L:Aviso: tengo dos pies izquierdos.','E:Pues hoy los ponemos a trabajar. >risa']],
 'tras.baile':[
  ['E:[risa]No lo has hecho nada mal.','L:Me he pisado yo solo dos veces.','E:Con mucho ritmo, eso sí. >risa'],
  ['L:[sonrisa]¿Has visto cómo se encendía el suelo?','E:Era por mí. >risa','L:Claro, claro.']],
 'va.cafe':[
  ['E:Llevo un rato oyendo un ruido.','L:Es mi barriga. >risa','E:Entonces vamos justo a tiempo.'],
  ['L:Hoy invito yo.','E:Eso dijiste la última vez. >pensar','L:Y la última vez también lo pensaba. >risa']],
 'tras.cafe':[['L:No puedo más.','E:Te has comido hasta la última patata. >risa','L:Me daba pena dejarla sola.'],['E:Ahora sí que soy persona.','L:Pues vamos a movernos un poco. >sonrisa']],
 'va.helado':[['E:¿De qué lo vas a pedir?','L:Lo decido al llegar, que si no, me arrepiento. >risa'],['L:El último en llegar paga.','E:Pues ve preparando la cartera. >risa']],
 reto:[
  ['E:Oye, he estado entrenando.','L:¿Ah, sí? ¿Y qué has aprendido? >pensar','E:Ven y te lo enseño.','L:[sonrisa]Cuando quieras, pero luego no llores. >risa'],
  ['L:A que no me tocas ni una vez.','E:[sonrisa]¿Quieres apostar algo?','L:Un helado.','E:Hecho. En guardia. >sorpresa']],
 'gana.E':[['E:[risa]¿Estás bien? Me he emocionado un poco.','L:Me he tirado yo, para que no te sintieras mal. >risa','E:Claro que sí. Anda, dame la mano.'],['L:Vale, retiro lo que he dicho.','E:[sonrisa]Me debes una. >sonrisa','L:Te debo dos, me temo. >risa']],
 'gana.L':[['L:¿Te has hecho daño?','E:Solo en el orgullo. >sonrisa','L:Pues ha estado muy igualado.','E:[sonrisa]La próxima vez te enteras. >risa'],['E:Esa patada no me la esperaba.','L:[risa]Ni yo, me ha salido sola. >risa']],
 'va.robot':[['E:Otra vez nos está mirando el robot.','L:Quiere jaleo, está clarísimo. >pensar','E:Pues lo va a tener.'],['L:Ahí viene. ¿Preparados?','E:Yo nací preparada. >risa']],
 'robot.gana':[['E:[risa anima]¡A la chatarra!','L:Ha caído como una lavadora. >risa'],['L:[risa]¿Has visto cómo ha caído?','E:Ese no vuelve en una semana. >sonrisa']],
 'robot.pierde':[['E:Vaya golpe. ¿Cómo estás?','L:Veo tres robots. ¿Cuál es el bueno? >risa'],['L:Este robot hace trampas.','E:Tiene los puños de hierro, literalmente. >risa']],
 discutir:[
  ['E:[enfado]¿Otra vez has perdido las llaves?','L:No las he perdido. No sé dónde están. >enfado','E:[enfado encoge]Eso es exactamente perderlas.','L:[enfado]Pues tú perdiste el paraguas y no dije nada. >sorpresa','E:[enfado]¡Lo dijiste durante tres días! >triste'],
  ['L:[enfado]Siempre elegimos lo que tú quieres.','E:[enfado]¿Siempre? El otro día elegiste tú. >enfado','L:[encoge]Elegí yo y al final cambiamos.','E:[enfado]Porque estaba cerrado. >enfado','L:[enfado]Podíamos haber esperado.'],
  ['E:[enfado]Te he esperado media hora.','L:Te dije que llegaba tarde. >enfado','E:[enfado encoge]Me lo dijiste cuando ya llegabas tarde.','L:[enfado]¡Pero te lo dije! >enfado']],
 paces:[
  ['L:[triste]Oye, que tienes razón.','E:Yo también me he pasado un poco. >sonrisa','L:¿Amigos?','E:[sonrisa]Siempre, tonto. >risa'],
  ['E:[triste]No me gusta que nos enfademos.','L:A mí tampoco. Ya ni me acuerdo de por qué era. >risa','E:[risa]Yo sí, pero te lo perdono. >sonrisa']],
 paseo:[
  ['E:Me gusta pasear sin rumbo.','L:Eso dices siempre que te pierdes. >risa','E:Perderse también es un plan.'],
  ['L:¿Te has fijado en que las farolas están siempre encendidas?','E:Será que aquí no se apaga nunca el día. >pensar','L:Pues a mí me vendría bien una siesta. >risa'],
  ['E:Si este parque fuera nuestro, ¿qué pondrías?','L:Un lago con barcas. ¿Y tú? >pensar','E:Un teatro. Para montar nuestras propias obras. >sonrisa','L:Tú ya montas bastante teatro. >risa']],
 banco:[
  ['L:Se está de maravilla aquí.','E:Podría pasarme la tarde mirando a la gente. >sonrisa','L:Si no pasa nadie.','E:Mejor, así no opinan. >risa'],
  ['E:¿Qué querías ser cuando eras pequeño?','L:Astronauta. O panadero. >sorpresa','E:No tienen mucho que ver.','L:En los dos madrugas. >risa'],
  ['L:¿Te arrepientes de algo?','E:De no haber aprendido a tocar la guitarra. >pensar','L:Aún estás a tiempo.','E:Mis vecinos no opinan lo mismo. >risa'],
  ['E:Prométeme una cosa.','L:Depende de la cosa. >pensar','E:Que dentro de diez años volveremos a este banco.','L:[sonrisa]Eso sí te lo prometo. >sonrisa']],
 acro:[['E:Mira esto, que me sale nuevo.','L:Aparto la fuente, por si acaso. >risa'],['L:¿A que no eres capaz de repetirlo?','E:Sujétame la cazadora. >sorpresa']],
 'tras.acro':[['L:[risa]Diez sobre diez.','E:¿Solo diez? >risa'],['E:[risa]Aterrizaje perfecto.','L:El suelo opina otra cosa. >risa']],
 // cosas que se acuerdan de haber hecho
 'mem.estrellas':[['L:Sigo pensando en el marciano de la película.','E:A mí se me ha quedado la música en la cabeza. >sonrisa']],
 'mem.monstruo':[['E:Desde la película ya no miro igual la fuente.','L:Ahí no cabe un monstruo. >risa','E:Uno pequeño, sí. >sorpresa']],
 'mem.amor':[['E:¿Tú crees que los de la película siguen juntos?','L:Seguro. Y con un solo paraguas. >sonrisa']],
 'mem.gana.E':[['L:Todavía me duele el golpe de antes.','E:Y a mí la risa. >risa']],
 'mem.gana.L':[['E:Lo de antes fue suerte.','L:Suerte y una patada estupenda. >risa']],
 'mem.robot':[['E:¿Volverá el robot?','L:Seguro que se está cambiando las pilas. >risa']],
 'mem.cafe':[['L:¿Volvemos luego a la cafetería?','E:Pero si acabamos de salir. >risa'],['L:Aún noto la hamburguesa.','E:Y yo te noto más lento. >risa']],
 'mem.baile':[['E:Tengo la canción metida en la cabeza.','L:Yo la tengo metida en las rodillas. >risa']],
 'mem.discutir':[['L:¿Seguro que ya no estás enfadada?','E:Un poquito. Se me pasa con un helado. >sonrisa']]});
// propuestas: cada plan, dicho por cualquiera de los dos
const PROPONE={cine:['¿Vamos al cine?','Me apetece ver una película.'],baile:['¿Bailamos?','Necesito mover el esqueleto.'],cafe:['Tengo un hambre que no veo.','¿Tomamos algo en la cafetería?'],helado:['Me muero por un helado.','¿Y si vamos a por un helado?'],robot:['Vamos a buscar al robot.','Me apetece un poco de acción.'],pelea:['¿Un combate amistoso?','A ver quién puede más.'],paseo:['¿Damos una vuelta?','Vamos a estirar las piernas.'],banco:['¿Nos sentamos un rato?','Necesito descansar un poco.'],acro:['Mira lo que sé hacer.','Me siento con energía.']};
const ACEPTA=['¡Vamos!','Me parece genial.','Venga, buena idea.','Justo lo estaba pensando.'],NIEGA=['Ahora no me apetece mucho.','Mejor luego, ¿vale?','Uf, prefiero otra cosa.'],CEDE=['Vale, primero lo tuyo.','Está bien, me has convencido.'];
const DICHOS={mitad:['¡Dale, dale!','¡Qué bien suena esto!'],bravo:['¡Bravo!','¡Toma ya!'],voy:['¡Allá vamos!','¡Marchando!']};
// una línea de guion, venga escrita aquí o de fuera
function renglon(l){if(typeof l!=='string')return l;const[,q,ca,txt,re]=l.match(/^(.):(?:\[([^\]]*)\])?(.*?)(?: >(\w+))?$/),c=(ca||'').split(' ');return{q,txt,re,ca:c.find(k=>EXP[k]),ge:c.find(k=>['anima','encoge','charla','beso'].includes(k))}}
