/* Ampliación de humanidades, lengua y habilidades. Texto original. */
(function () {
  'use strict';
  const EA = window.EA;
  const M = (clave, html) => { EA.teoria[clave].html += html; };

  M('filosofia', `
<h3>Recorrido por épocas</h3>
<p><b>Presocráticos:</b> buscan el principio de todo (Tales: el agua; Heráclito: todo fluye). <b>Clásicos:</b> Sócrates (mayéutica, preguntar para que el otro descubra), Platón (Ideas, alegoría de la caverna), Aristóteles (lógica, causas, virtud como justo medio). <b>Helenismo:</b> estoicos (serenidad ante lo que no depende de uno), epicúreos (placer moderado). <b>Medieval:</b> Agustín y Tomás de Aquino (cinco vías). <b>Moderna:</b> Descartes (duda metódica, «pienso, luego existo»), empiristas (Locke, Hume), Hobbes, Rousseau, Kant (imperativo categórico: actúa como si tu regla pudiera ser ley para todos). <b>Contemporánea:</b> Hegel (dialéctica), Marx, Comte (positivismo), Mill (utilitarismo), Nietzsche, Sartre (la existencia precede a la esencia), Beauvoir. En México, Graciela Hierro impulsó la filosofía feminista.</p>
<h3>Corrientes en parejas</h3>
<p>Racionalismo (razón) frente a empirismo (experiencia). Materialismo (todo es materia) frente a idealismo (la idea o la mente es primaria). Ética del deber frente a ética de las consecuencias.</p>
<h3>Lógica</h3>
<p>Deductiva: si las premisas son verdaderas, la conclusión es necesaria. Inductiva: de casos a regla, probable. Tablas: «p y q» es verdadera solo si ambas lo son; «p o q» es falsa solo si ambas lo son; «si p entonces q» es falsa solo cuando p es verdadera y q falsa. Tautología: verdadera en todos los casos.</p>
<h3>Falacias comunes</h3>
<p><i>Ad hominem</i> (atacar a la persona), <i>ad populum</i> (porque muchos lo creen), <i>ad verecundiam</i> (autoridad fuera de su campo), falso dilema, generalización apresurada y petición de principio.</p>`);

  M('literatura', `
<h3>Géneros y subgéneros</h3>
<table><thead><tr><th>Género</th><th>Subgéneros</th></tr></thead><tbody>
<tr><td>Narrativo</td><td>epopeya, novela, cuento, fábula, mito, leyenda</td></tr>
<tr><td>Lírico</td><td>oda, elegía, soneto, romance</td></tr>
<tr><td>Dramático</td><td>tragedia, comedia, drama</td></tr>
<tr><td>Didáctico</td><td>ensayo</td></tr>
</tbody></table>
<p>El mito explica orígenes con seres sobrenaturales; la leyenda parte de un lugar o personaje con algo de historia.</p>
<h3>Recursos narrativos</h3>
<p>Narrador omnisciente, testigo o protagonista. <i>In medias res</i> (empezar a la mitad), analepsis (salto atrás), prolepsis (salto adelante).</p>
<h3>Obras que conviene ubicar</h3>
<table><thead><tr><th>Época</th><th>Autor y obra</th></tr></thead><tbody>
<tr><td>Clásica</td><td class="izq">Homero, <i>Ilíada</i> y <i>Odisea</i>; Sófocles, <i>Edipo rey</i></td></tr>
<tr><td>Medieval y Siglo de Oro</td><td class="izq"><i>Cantar de mio Cid</i>; <i>Lazarillo</i> (picaresca); Cervantes, <i>Quijote</i>; Calderón, <i>La vida es sueño</i>; Shakespeare, <i>Hamlet</i></td></tr>
<tr><td>Nueva España</td><td class="izq">Sor Juana, <i>Primero sueño</i>; Ruiz de Alarcón, <i>La verdad sospechosa</i></td></tr>
<tr><td>Siglo XIX</td><td class="izq">Bécquer, <i>Rimas y leyendas</i>; Darío (modernismo)</td></tr>
<tr><td>Siglo XX mexicano</td><td class="izq">Azuela, <i>Los de abajo</i>; López Velarde, <i>La suave patria</i>; Usigli, <i>El gesticulador</i>; Rulfo, <i>Pedro Páramo</i> y <i>El llano en llamas</i>; Paz, <i>El laberinto de la soledad</i>; Fuentes, <i>Aura</i>; Sabines; Garro, <i>Los recuerdos del porvenir</i>; Pacheco, <i>Las batallas en el desierto</i></td></tr>
<tr><td>Siglo XX en otros países</td><td class="izq">Kafka, <i>La metamorfosis</i>; Borges, <i>Ficciones</i>; Cortázar, <i>Rayuela</i>; García Márquez, <i>Cien años de soledad</i>; Neruda, <i>Veinte poemas de amor</i></td></tr>
</tbody></table>
<h3>Corrientes</h3>
<p>Renacimiento (equilibrio), Barroco (contraste y artificio), Neoclasicismo (razón y norma), Romanticismo (sentimiento y libertad), Realismo (sociedad con objetividad), Modernismo (musicalidad), Vanguardias (ruptura) y el <i>boom</i> latinoamericano de los años sesenta.</p>
<h3>Cómo medir un verso</h3>
<p>Cuenta sílabas uniendo vocales contiguas de palabras distintas (sinalefa). Si termina en aguda suma una; si en esdrújula resta una. Endecasílabo: 11. Soneto: 14 versos (dos cuartetos y dos tercetos).</p>`);

  M('arte', `
<h3>Arte universal en orden</h3>
<p>Egipto; Grecia (órdenes dórico, jónico y corintio); Roma (arco y bóveda); románico; gótico (arco apuntado, vitrales); Renacimiento (Leonardo, Miguel Ángel: <i>David</i> y Capilla Sixtina); Barroco; Neoclásico; Impresionismo (la luz del momento); Cubismo (Picasso y Braque); Surrealismo (sueños); Bauhaus (arte, artesanía e industria; «la forma sigue a la función»).</p>
<h3>México</h3>
<p>Teotihuacan (Pirámide del Sol), mayas (Kukulcán), Barroco novohispano, Manuel Tolsá (Palacio de Minería), muralismo (Rivera, Orozco, Siqueiros), Frida Kahlo, Luis Barragán (Pritzker 1980), Pedro Ramírez Vázquez (Museo de Antropología).</p>
<h3>Color y composición</h3>
<p>Primarios en pigmento del modelo tradicional: amarillo, azul y rojo; azul + amarillo = verde. Complementarios (opuestos en el círculo): rojo-verde, azul-naranja, amarillo-violeta. Regla de los tercios: coloca lo importante en las intersecciones.</p>
<h3>Representación</h3>
<p>Planta (desde arriba), alzado (de frente), corte. Isométrico: tres ejes a 120° sin fuga. Perspectiva cónica: las paralelas convergen en puntos de fuga. Líneas: continua (contorno visible), discontinua (oculta), trazo y punto (ejes de simetría), cota (medidas).</p>
<p><b>Escalas:</b> 2:1 amplía al doble; 1:100 reduce: 5 cm en el plano son 5 m. Sólidos de revolución: rectángulo → cilindro, triángulo rectángulo → cono, semicírculo → esfera.</p>`);

  M('lectura', `
<h3>Cómo responder cada tipo de pregunta</h3>
<p><b>Idea principal.</b> Di el tema (de qué habla) y luego lo que se afirma sobre él. Descarta opciones demasiado amplias o que solo describen un párrafo.</p>
<p><b>Inferencia.</b> Debe ser consecuencia necesaria de lo leído. Si necesitas suponer algo externo, no es.</p>
<p><b>Vocabulario en contexto.</b> Sustituye la palabra por cada opción y conserva la que mantiene el sentido de la frase.</p>
<p><b>Propósito y tono.</b> Informar, persuadir, narrar, instruir, criticar. Fíjate en los adjetivos y en los verbos que eligió el autor.</p>
<p><b>Referentes.</b> «Esto», «dicha situación», «lo anterior»: busca hacia atrás a qué se refieren.</p>
<h3>Ejemplo comentado</h3>
<p><i>«Las ciudades que plantan árboles en sus aceras reducen varios grados la temperatura de la calle. Sin embargo, el beneficio tarda años en notarse, por lo que pocos gobiernos le dan prioridad.»</i></p>
<ul><li>Idea principal: arbolar refresca las calles, pero su efecto lento le resta prioridad.</li><li>Inferencia válida: quien busca resultados inmediatos quizá no invierta en árboles.</li><li>Inferencia no válida: los gobiernos no quieren árboles.</li></ul>`);

  M('redaccion', `
<h3>Uso de letras que más se confunde</h3>
<ul><li><b>B</b>: -aba del pretérito, -bilidad (excepto movilidad, civilidad), antes de consonante.</li><li><b>V</b>: adjetivos en -ivo, -ave, -evo.</li><li><b>C/S/Z</b>: -ción si viene de -to/-do (atento → atención); -sión si viene de -so/-sor (expreso → expresión); -azo de golpe o aumentativo.</li><li><b>G/J</b>: -gen y -gia con g; pretéritos como dije, traje con j.</li><li><b>H</b>: hacer, haber, hallar; «a ver» (mirar) no es «haber».</li></ul>
<h3>Homófonos</h3>
<p><i>hay</i> (existe), <i>ahí</i> (lugar), <i>¡ay!</i> (dolor); <i>echo</i> (arrojo), <i>hecho</i> (realizado); <i>vaya</i> (ir), <i>valla</i> (cerca), <i>baya</i> (fruto); <i>sino</i> (contraposición), <i>si no</i> (condición).</p>
<h3>Errores de construcción</h3>
<p>Dequeísmo («pienso de que»), queísmo («me alegro que»), gerundio de posterioridad («cayó, rompiéndose después»), ambigüedad con «su», redundancia («subir arriba») y falta de concordancia con «la mayoría de».</p>
<h3>Ordenar un párrafo</h3>
<p>Busca la oración que presenta el tema (no empieza con conector ni pronombre), sigue los marcadores (primero, además, finalmente) y termina con la conclusión.</p>`);

  M('vocabulario', `
<h3>Palabras cultas frecuentes</h3>
<table><thead><tr><th>Palabra</th><th>Significado</th></tr></thead><tbody>
<tr><td>efímero</td><td>que dura poco</td></tr><tr><td>diáfano</td><td>transparente, claro</td></tr><tr><td>perspicaz</td><td>agudo para entender</td></tr>
<tr><td>lacónico</td><td>de pocas palabras</td></tr><tr><td>prolijo</td><td>extenso o detallado en exceso</td></tr><tr><td>vehemente</td><td>apasionado</td></tr>
<tr><td>paliar</td><td>atenuar</td></tr><tr><td>dilucidar</td><td>aclarar</td></tr><tr><td>acérrimo</td><td>muy firme</td></tr>
<tr><td>fortuito</td><td>casual</td></tr><tr><td>loable</td><td>digno de elogio</td></tr><tr><td>inminente</td><td>a punto de ocurrir</td></tr>
</tbody></table>
<h3>Cómo resolver una analogía</h3>
<p>Arma una oración con el primer par («el termómetro mide la temperatura») y prueba la misma oración con cada opción. Relaciones típicas: función, lugar de trabajo, parte y todo, causa y efecto, individuo y conjunto, antonimia.</p>`);

  M('ingles', `
<h3>Preposiciones de tiempo y lugar</h3>
<table><thead><tr><th></th><th>Tiempo</th><th>Lugar</th></tr></thead><tbody>
<tr><td>in</td><td>meses, años, partes del día</td><td>ciudades, países, interiores</td></tr>
<tr><td>on</td><td>días y fechas</td><td>superficies, calles</td></tr>
<tr><td>at</td><td>horas</td><td>puntos concretos (at school)</td></tr>
</tbody></table>
<h3>Comparativos</h3>
<p>Cortos: taller than, the tallest. Largos: more interesting than, the most interesting. Igualdad: as tall as. Irregulares: good-better-best, bad-worse-worst.</p>
<h3>Voz pasiva y estilo indirecto</h3>
<p>Pasiva: <i>to be</i> + participio (The bridge was built in 1990). Indirecto: el tiempo retrocede (“I am tired” → she said she was tired).</p>
<h3>Cuantificadores</h3>
<p>Contables: many, a few. Incontables: much, a little. Ambos: some, any, a lot of.</p>
<h3>Cómo leer en inglés</h3>
<p>Lee primero la pregunta, localiza nombres y cifras, usa los conectores (<i>however, because, therefore, although</i>) para seguir la idea y no te detengas por una palabra desconocida.</p>`);

  EA.teoria.blandas = { titulo: 'Habilidades blandas y toma de decisiones', html: `
<p>Son preguntas de situación: te describen un problema escolar, de equipo o personal y eliges la acción más conveniente. No se trata de la respuesta «más bonita», sino de la que resuelve el problema de forma responsable.</p>
<h3>Cinco filtros para elegir</h3>
<ol><li>¿Atiende la causa y no solo el síntoma?</li><li>¿Respeta a las personas?</li><li>¿Es honesta?</li><li>¿Actúa a tiempo?</li><li>¿Usa primero la vía directa antes de escalar?</li></ol>
<h3>Comunicación asertiva</h3>
<table><thead><tr><th>Estilo</th><th>Cómo suena</th></tr></thead><tbody>
<tr><td>Pasivo</td><td class="izq">«Da igual, hago lo que digan.»</td></tr>
<tr><td>Agresivo</td><td class="izq">«Tú siempre lo arruinas.»</td></tr>
<tr><td>Asertivo</td><td class="izq">«Cuando no llega tu parte, me atraso. ¿Puedes enviarla el jueves?»</td></tr>
</tbody></table>
<h3>Tomar una decisión</h3>
<p>Define el problema, reúne información, propón opciones, compáralas con los mismos criterios (costo, tiempo, efecto, riesgo), decide, actúa y revisa.</p>
<h3>Organización y metas</h3>
<p>Una meta útil es específica, medible y con plazo. Prioriza por urgencia e importancia y divide las tareas grandes.</p>
<h3>Manejo de conflictos</h3>
<p>Escucha, confirma lo que entendiste, separa a la persona del problema, busca intereses comunes y acuerda pasos concretos.</p>
<h3>Qué opciones suelen ser incorrectas</h3>
<p>Ignorar el problema, hacer trampa, culpar a otro, actuar a escondidas, reaccionar con enojo o pedir a alguien más que decida sin haber intentado nada.</p>` };
})();
