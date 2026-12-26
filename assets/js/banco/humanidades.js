/* Literatura, geografía, filosofía, arte y formación cívica. Reactivos originales de EstudiandoAndo. */
(function () {
  'use strict';
  const EA = window.EA;

  EA.banco('literatura', 'Literatura', [
    ['¿Qué género literario narra una historia breve, con pocos personajes y un solo conflicto?', 'Cuento|Novela|Epopeya|Ensayo|Tragedia', 'El cuento se distingue por su brevedad e intensidad.'],
    ['¿Qué género se escribe principalmente para ser representado?', 'Dramático|Lírico|Narrativo|Didáctico|Épico', 'Incluye tragedia, comedia y drama.'],
    ['¿Qué género expresa sobre todo sentimientos y emociones del autor?', 'Lírico|Dramático|Épico|Periodístico|Científico', 'El poema es su forma más común.'],
    ['¿Quién es el autor de «Don Quijote de la Mancha»?', 'Miguel de Cervantes Saavedra|Lope de Vega|Francisco de Quevedo|Calderón de la Barca|Luis de Góngora', 'La primera parte se publicó en 1605.'],
    ['¿Quién escribió «Cien años de soledad»?', 'Gabriel García Márquez|Mario Vargas Llosa|Julio Cortázar|Carlos Fuentes|Juan Rulfo', 'Se publicó en 1967.'],
    ['¿Quién es el autor de «Pedro Páramo»?', 'Juan Rulfo|Octavio Paz|Juan José Arreola|Carlos Fuentes|Mariano Azuela', 'Es una obra central de la narrativa mexicana.'],
    ['¿Quién escribió «El laberinto de la soledad»?', 'Octavio Paz|Alfonso Reyes|Samuel Ramos|José Vasconcelos|Rosario Castellanos', 'Es un ensayo sobre la identidad del mexicano.'],
    ['¿Qué novela de Mariano Azuela retrata la Revolución Mexicana?', 'Los de abajo|La sombra del caudillo|El llano en llamas|La muerte de Artemio Cruz|Balún Canán', 'Se publicó por entregas en 1915.'],
    ['¿Qué autora novohispana escribió «Primero sueño» y «Respuesta a sor Filotea»?', 'Sor Juana Inés de la Cruz|Rosario Castellanos|Elena Garro|Gabriela Mistral|Santa Teresa de Jesús', 'Es la figura mayor del barroco novohispano.'],
    ['¿Quién escribió la obra «Hamlet»?', 'William Shakespeare|Molière|Sófocles|Goethe|Henrik Ibsen', 'Es una de sus tragedias más conocidas.'],
    ['¿A qué autor griego se atribuyen la «Ilíada» y la «Odisea»?', 'Homero|Hesíodo|Virgilio|Esquilo|Platón', 'Son poemas épicos.'],
    ['¿Quién escribió la tragedia «Edipo rey»?', 'Sófocles|Eurípides|Aristófanes|Homero|Séneca', 'Pertenece al teatro griego clásico.'],
    ['¿Qué poeta escribió «Rimas y leyendas», representativo del Romanticismo español tardío?', 'Gustavo Adolfo Bécquer|Rubén Darío|Antonio Machado|Federico García Lorca|José Zorrilla', 'Sus temas son el amor, la naturaleza y la muerte.'],
    ['¿Qué autor nicaragüense encabezó el modernismo hispanoamericano con «Azul…»?', 'Rubén Darío|José Martí|Amado Nervo|Pablo Neruda|César Vallejo', 'El libro apareció en 1888.'],
    ['¿Quién escribió «Veinte poemas de amor y una canción desesperada»?', 'Pablo Neruda|Jaime Sabines|Mario Benedetti|Octavio Paz|Vicente Huidobro', 'Es una de las obras más leídas del poeta chileno.'],
    ['¿Qué corriente literaria del siglo XIX exalta los sentimientos, la libertad y la naturaleza?', 'Romanticismo|Neoclasicismo|Realismo|Naturalismo|Vanguardismo', 'Reaccionó contra la razón ilustrada.'],
    ['¿Qué corriente busca representar la sociedad con objetividad y detalle?', 'Realismo|Romanticismo|Surrealismo|Modernismo|Barroco', 'Surgió como respuesta al Romanticismo.'],
    ['En narrativa, el narrador que conoce todo, incluidos los pensamientos de los personajes, es…', 'omnisciente|testigo|protagonista|en segunda persona|cámara', 'Sabe más que los personajes.'],
    ['Un verso de once sílabas métricas se llama…', 'endecasílabo|octosílabo|alejandrino|heptasílabo|decasílabo', 'Es propio del soneto.'],
    ['¿Cuántos versos tiene un soneto?', '14|12|10|8|16', 'Dos cuartetos y dos tercetos.'],
    ['La rima en la que coinciden vocales y consonantes a partir de la última vocal acentuada es…', 'consonante|asonante|libre|interna|blanca', 'Ejemplo: «camino» y «destino».'],
    ['¿Qué figura consiste en repetir una o varias palabras al inicio de versos o frases?', 'Anáfora|Hipérbaton|Elipsis|Metonimia|Oxímoron', 'Refuerza el ritmo.'],
    ['¿Qué tipo de texto narrativo es extenso, en prosa y puede tener varias líneas argumentales?', 'Novela|Cuento|Fábula|Leyenda|Mito', 'Admite mayor complejidad que el cuento.'],
    ['¿Qué texto breve suele tener animales como personajes y una moraleja?', 'Fábula|Mito|Leyenda|Crónica|Epístola', 'Esopo es un autor clásico de fábulas.'],
    ['¿Quién escribió «El llano en llamas»?', 'Juan Rulfo|José Revueltas|Agustín Yáñez|Martín Luis Guzmán|Elena Poniatowska', 'Es su libro de cuentos.'],
    ['¿Qué autora mexicana escribió «Los recuerdos del porvenir»?', 'Elena Garro|Rosario Castellanos|Inés Arredondo|Amparo Dávila|Josefina Vicens', 'Se publicó en 1963.'],
    ['¿Qué obra de Franz Kafka inicia cuando Gregorio Samsa despierta convertido en un insecto?', 'La metamorfosis|El proceso|El castillo|La náusea|El extranjero', 'Es un clásico del siglo XX.'],
    ['El «boom latinoamericano» se asocia principalmente con la década de…', '1960|1810|1880|1920|2000', 'Autores como Cortázar, Fuentes, García Márquez y Vargas Llosa.']
  ]);

  EA.banco('geografia', 'Geografía', [
    ['¿Qué línea imaginaria divide la Tierra en hemisferios norte y sur?', 'El ecuador|El meridiano de Greenwich|El trópico de Cáncer|El círculo polar|La línea internacional de fecha', 'Tiene latitud 0°.'],
    ['La distancia angular de un punto respecto al ecuador se llama…', 'latitud|longitud|altitud|azimut|declinación magnética', 'Va de 0° a 90° norte o sur.'],
    ['La distancia angular respecto al meridiano de Greenwich es la…', 'longitud|latitud|altitud|profundidad|escala', 'Va de 0° a 180° este u oeste.'],
    ['¿Cuántos grados de longitud abarca teóricamente cada huso horario?', '15|10|24|30|1', '360° entre 24 horas.'],
    ['Si en el meridiano 90° O son las 05:00, ¿qué hora es en el meridiano 60° E (sin horarios de verano)?', '15:00|13:00|03:00|14:00|17:00', 'Hay 150° de diferencia, es decir, 10 horas más hacia el este.'],
    ['¿Qué capa de la Tierra está fragmentada en placas tectónicas?', 'La litosfera|El núcleo interno|La atmósfera|La hidrosfera|El núcleo externo', 'Incluye la corteza y la parte superior del manto.'],
    ['¿Qué ocurre principalmente en los límites convergentes de placas?', 'Subducción y formación de montañas|Solo se separa el fondo marino|No hay sismos|Desaparece la corteza sin efectos|Se forman glaciares', 'Las placas chocan.'],
    ['¿Qué país de estos pertenece al llamado Cinturón de Fuego del Pacífico?', 'Chile|Suiza|Egipto|Brasil|Polonia', 'Es una zona de alta actividad sísmica y volcánica.'],
    ['¿Entre qué placas se ubica el sur de México, donde hay frecuentes sismos por subducción?', 'La de Cocos y la Norteamericana|La Euroasiática y la Africana|La Antártica y la de Nazca|La Índica y la Arábiga|La del Pacífico y la Euroasiática', 'La placa de Cocos se introduce bajo la Norteamericana.'],
    ['¿Cuál es el río más largo que forma parte de la frontera entre México y Estados Unidos?', 'Bravo|Usumacinta|Colorado|Lerma|Balsas', 'También se conoce como río Grande.'],
    ['¿Qué sierra recorre el oriente de México?', 'Sierra Madre Oriental|Sierra Madre Occidental|Sierra Madre del Sur|Sierra de San Pedro Mártir|Sierra Nevada de California', 'Corre paralela al Golfo de México.'],
    ['¿Cuál es la montaña más alta de México?', 'Pico de Orizaba (Citlaltépetl)|Popocatépetl|Iztaccíhuatl|Nevado de Toluca|Cofre de Perote', 'Supera los 5 600 m.'],
    ['¿Cuántas entidades federativas tiene México?', '32|31|30|33|28', '31 estados y la Ciudad de México.'],
    ['¿Qué dos estados mexicanos tienen una alta proporción de población hablante de lenguas indígenas?', 'Oaxaca y Yucatán|Nuevo León y Coahuila|Sonora y Tamaulipas|Colima y Aguascalientes|Baja California y Jalisco', 'Junto con Chiapas, destacan en el censo.'],
    ['¿En qué región de México se concentra gran parte de la producción petrolera?', 'El Golfo de México|El Pacífico norte|La península de Baja California|El Altiplano central|La Sierra Madre Occidental', 'Destacan Campeche y Tabasco.'],
    ['¿Qué clima corresponde a la selva alta perennifolia?', 'Cálido húmedo con lluvias abundantes|Frío polar|Seco desértico|Templado con nieve todo el año|Mediterráneo seco', 'En México se presenta en el sureste.'],
    ['¿Cuál de estos es un recurso natural no renovable?', 'El petróleo|La energía solar|El viento|La madera de bosques manejados|El agua de lluvia', 'Su formación tarda millones de años.'],
    ['¿Cuál es un ejemplo de paisaje predominantemente natural?', 'Un volcán con bosque y un lago|Una presa hidroeléctrica|Un poblado|Un campo de cultivo|Un puerto industrial', 'No ha sido construido por el ser humano.'],
    ['El principal gas de efecto invernadero emitido por actividades humanas es el…', 'dióxido de carbono|argón|oxígeno|nitrógeno molecular|helio', 'Proviene sobre todo de quemar combustibles fósiles.'],
    ['¿Qué océano es el más extenso?', 'Pacífico|Atlántico|Índico|Ártico|Antártico', 'Cubre cerca de un tercio de la superficie terrestre.'],
    ['¿Cuál es el continente más poblado?', 'Asia|África|Europa|América|Oceanía', 'Ahí están India y China.'],
    ['¿Qué indicador combina salud, educación e ingreso?', 'Índice de Desarrollo Humano|Producto Interno Bruto|Inflación|Tasa de natalidad|Densidad de población', 'Lo publica el PNUD.'],
    ['La densidad de población es…', 'el número de habitantes por unidad de superficie|el total de nacimientos anuales|la cantidad de ciudades|el porcentaje de migrantes|la esperanza de vida', 'Se expresa en hab/km².'],
    ['¿Cuál es una causa frecuente de migración del campo a la ciudad?', 'La falta de empleo y apoyos para producir|El exceso de servicios rurales|El clima polar del campo mexicano|La prohibición de vivir en el campo|El aumento de tierras fértiles', 'La búsqueda de mejores condiciones de vida.'],
    ['¿Qué capa de la atmósfera contiene la mayor parte del ozono que filtra la radiación ultravioleta?', 'Estratosfera|Troposfera|Mesosfera|Termosfera|Exosfera', 'La capa de ozono está entre 15 y 35 km aproximadamente.'],
    ['¿Qué movimiento de la Tierra origina las estaciones, junto con la inclinación de su eje?', 'La traslación|La rotación|La precesión diaria|La nutación horaria|El movimiento de las mareas', 'La inclinación cambia el ángulo de los rayos solares a lo largo del año.'],
    ['¿Qué efecto produce la rotación terrestre?', 'La sucesión del día y la noche|Las estaciones del año|Las eras geológicas|La fase lunar|La deriva continental', 'Dura aproximadamente 24 horas.'],
    ['En un mapa con escala 1:50 000, 2 cm representan en la realidad…', '1 km|100 m|10 km|500 m|2 km', '2 × 50 000 = 100 000 cm = 1 km.']
  ]);

  EA.banco('filosofia', 'Filosofía', [
    ['¿Qué significa etimológicamente «filosofía»?', 'Amor a la sabiduría|Estudio de la vida|Arte de gobernar|Ciencia de los números|Conocimiento de la tierra', 'De «philo» (amor) y «sophia» (sabiduría).'],
    ['¿Qué disciplina filosófica estudia el conocimiento?', 'Epistemología (gnoseología)|Estética|Ética|Ontología|Política', 'Indaga el origen y la validez del saber.'],
    ['¿Qué rama estudia la moral?', 'Ética|Lógica|Estética|Metafísica|Epistemología', 'Reflexiona sobre el bien y la conducta.'],
    ['¿Qué rama estudia la belleza y el arte?', 'Estética|Axiología del poder|Lógica|Ontología|Teleología', 'Analiza la experiencia estética.'],
    ['¿Qué filósofo utilizó la mayéutica?', 'Sócrates|Aristóteles|Epicuro|Heráclito|Descartes', 'Preguntaba para que el interlocutor alumbrara ideas.'],
    ['¿Quién planteó la «alegoría de la caverna»?', 'Platón|Aristóteles|Kant|Nietzsche|Parménides', 'Aparece en «La República».'],
    ['¿Quién es considerado el padre de la lógica formal?', 'Aristóteles|Platón|Sócrates|Pitágoras|Tales', 'Sistematizó el silogismo.'],
    ['¿Quién dijo «Pienso, luego existo»?', 'René Descartes|John Locke|David Hume|Immanuel Kant|Francis Bacon', 'Es el punto de partida de su método.'],
    ['¿Qué corriente sostiene que el conocimiento procede principalmente de la experiencia?', 'Empirismo|Racionalismo|Idealismo|Escolástica|Estoicismo', 'Locke y Hume son representantes.'],
    ['El imperativo categórico es una idea central de…', 'Immanuel Kant|Karl Marx|Santo Tomás|John Stuart Mill|Jean-Paul Sartre', 'Obrar según máximas que puedan ser ley universal.'],
    ['«La existencia precede a la esencia» es una tesis del…', 'existencialismo|positivismo|escolasticismo|racionalismo|hedonismo', 'La formuló Sartre.'],
    ['¿Qué filósofo fundó el positivismo?', 'Auguste Comte|Friedrich Hegel|Søren Kierkegaard|Baruch Spinoza|Michel Foucault', 'Propuso la ley de los tres estados.'],
    ['¿Qué ética juzga las acciones por sus consecuencias, buscando el mayor bienestar?', 'El utilitarismo|El deontologismo kantiano|El estoicismo|El misticismo|El nominalismo', 'Bentham y Mill son representantes.'],
    ['Identifica el silogismo válido.', 'Todos los mamíferos respiran; la ballena es mamífero; por lo tanto, la ballena respira.|Algunos peces nadan; el delfín nada; por lo tanto, el delfín es pez.|Si llueve, el suelo se moja; el suelo está mojado; por lo tanto, llovió.|Los gatos tienen patas; la mesa tiene patas; la mesa es un gato.|Ningún ave es pez; el pingüino no es pez; el pingüino no es ave.', 'La conclusión se sigue necesariamente de las premisas.'],
    ['La falacia que ataca a la persona en lugar de su argumento se llama…', 'ad hominem|ad populum|ad verecundiam|ad ignorantiam|petición de principio', 'Desvía la discusión hacia quien habla.'],
    ['Argumentar que algo es cierto porque mucha gente lo cree es una falacia…', 'ad populum|ad baculum|ad hominem|de causa falsa|de equívoco', 'La popularidad no prueba la verdad.'],
    ['Si la proposición «p» es verdadera y «q» es falsa, ¿cuál es el valor de «p y q» (p ∧ q)?', 'Falso|Verdadero|Indeterminado|Depende del orden|Verdadero y falso', 'La conjunción solo es verdadera si ambas lo son.'],
    ['¿Qué estudia la ontología?', 'El ser y lo que existe|Las leyes del mercado|Los fósiles|La conducta animal|La gramática', 'Es parte central de la metafísica.']
  ]);

  EA.banco('arte', 'Contexto histórico y diseño', [
    ['¿Qué civilización creó los órdenes arquitectónicos dórico, jónico y corintio?', 'Griega|Egipcia|Maya|Gótica|Persa', 'Romanos y renacentistas los retomaron.'],
    ['¿Qué elemento es característico de la arquitectura gótica?', 'El arco apuntado y los grandes vitrales|Las pirámides escalonadas|Las cúpulas de concreto armado|Los muros cortina de acero|Los órdenes dóricos', 'Permite muros más altos y luminosos.'],
    ['¿Quién pintó la bóveda de la Capilla Sixtina?', 'Miguel Ángel|Leonardo da Vinci|Rafael|Botticelli|Donatello', 'La realizó entre 1508 y 1512.'],
    ['¿Qué artista mexicano pintó el mural «La epopeya del pueblo mexicano» en Palacio Nacional?', 'Diego Rivera|José Clemente Orozco|David Alfaro Siqueiros|Rufino Tamayo|Juan O’Gorman', 'Es una obra clave del muralismo.'],
    ['¿En qué estilo se construyó gran parte de los templos novohispanos de los siglos XVII y XVIII?', 'Barroco|Románico|Art déco|Brutalismo|Neolítico', 'Destaca el estilo churrigueresco.'],
    ['¿Qué arquitecto proyectó el Museo Nacional de Antropología de la Ciudad de México?', 'Pedro Ramírez Vázquez|Luis Barragán|Félix Candela|Teodoro González de León únicamente|Antoni Gaudí', 'Se inauguró en 1964.'],
    ['La escuela alemana que unió arte, artesanía e industria en el diseño fue la…', 'Bauhaus|Académie Julian|Escuela de Barbizon|Hermandad Prerrafaelita|Escuela de Fontainebleau', 'Funcionó de 1919 a 1933.'],
    ['¿Cuáles son los colores primarios en pigmento (modelo tradicional)?', 'Amarillo, azul y rojo|Verde, naranja y violeta|Negro, blanco y gris|Rosa, café y turquesa|Verde, rojo y blanco', 'Al mezclarlos se obtienen los secundarios.'],
    ['¿Qué color se obtiene al mezclar pigmentos azul y amarillo?', 'Verde|Naranja|Violeta|Café claro|Gris', 'Es un color secundario.'],
    ['En una planta arquitectónica a escala 1:100, 5 cm representan…', '5 m|50 cm|50 m|0.5 m|500 m', '5 × 100 = 500 cm.'],
    ['¿Qué vista muestra un objeto como si se observara desde arriba?', 'Planta|Alzado frontal|Corte longitudinal|Perfil|Isométrico', 'Es una proyección ortogonal horizontal.'],
    ['En la perspectiva cónica de un punto, las líneas paralelas en profundidad convergen en…', 'el punto de fuga|el plano de tierra|la línea de cota|el centro de la hoja siempre|el eje vertical', 'El punto de fuga está sobre la línea de horizonte.'],
    ['¿Para qué sirve una línea de cota en un dibujo técnico?', 'Indicar una medida|Representar una arista oculta|Señalar el eje de simetría|Sombrear una superficie|Indicar un corte', 'Se acompaña del valor numérico.'],
    ['¿Qué tipo de línea se usa normalmente para representar aristas ocultas?', 'Discontinua (de trazos)|Continua gruesa|Punteada con círculos|Ondulada|De doble trazo', 'Las visibles van con línea continua.'],
    ['¿Qué movimiento artístico encabezó Pablo Picasso junto con Georges Braque?', 'Cubismo|Impresionismo|Surrealismo|Fauvismo|Futurismo', 'Representa los objetos desde varios puntos de vista.'],
    ['¿Qué zona arqueológica tiene la Pirámide del Sol?', 'Teotihuacan|Chichén Itzá|Palenque|El Tajín|Monte Albán', 'Está en el Estado de México.']
  ]);

  EA.banco('civica', 'Formación cívica y entorno social', [
    ['¿Cuáles son los tres poderes en que se divide el Supremo Poder de la Federación?', 'Ejecutivo, Legislativo y Judicial|Federal, Estatal y Municipal|Civil, Militar y Religioso|Presidencial, Parlamentario y Electoral|Ejecutivo, Fiscal y Monetario', 'Así lo establece el artículo 49 constitucional.'],
    ['¿Cómo se integra el Congreso de la Unión?', 'Cámara de Diputados y Cámara de Senadores|Presidente y gabinete|Ministros de la Corte|Gobernadores y alcaldes|Consejeros electorales', 'Ejerce el poder legislativo.'],
    ['¿Cuántos años dura el cargo de Presidente de la República?', 'Seis, sin reelección|Cuatro, con reelección|Cinco, sin reelección|Seis, con una reelección|Tres', 'Artículo 83.'],
    ['¿Qué artículo constitucional reconoce el derecho a la educación?', 'Artículo 3|Artículo 27|Artículo 123|Artículo 4 únicamente|Artículo 130', 'La educación que imparte el Estado es laica y gratuita.'],
    ['¿Qué mecanismo permite proteger a una persona contra actos de autoridad que violen sus derechos?', 'El juicio de amparo|El voto|La licitación|El plebiscito|La concesión', 'Lo resuelven tribunales federales.'],
    ['¿Cuál es el nivel de gobierno más cercano a la población?', 'El municipio|La federación|El Senado|La Suprema Corte|La ONU', 'Presta servicios como alumbrado y limpia.'],
    ['¿Qué organismo público defiende los derechos humanos a nivel nacional?', 'La Comisión Nacional de los Derechos Humanos|El Banco de México|La Procuraduría Agraria|El Servicio de Administración Tributaria|El Instituto de Geografía', 'Emite recomendaciones.'],
    ['¿A qué edad se adquiere la ciudadanía mexicana para votar?', '18 años|16 años|21 años|17 años|20 años', 'Artículo 34, con modo honesto de vivir.'],
    ['¿Qué sector de la economía incluye la agricultura, la ganadería y la pesca?', 'Primario|Secundario|Terciario|Cuaternario|Financiero', 'Obtiene materias primas.'],
    ['¿Qué sector transforma materias primas en productos?', 'Secundario|Primario|Terciario|Público únicamente|Informal', 'Incluye industria y construcción.'],
    ['¿Qué institución emite la moneda y busca controlar la inflación en México?', 'Banco de México|Nacional Financiera|Secretaría de Economía|Bolsa Mexicana de Valores|Condusef', 'Es un banco central autónomo.'],
    ['El aumento generalizado y sostenido de los precios se llama…', 'inflación|deflación|devaluación|recesión|superávit', 'Reduce el poder adquisitivo.']
  ]);
})();
