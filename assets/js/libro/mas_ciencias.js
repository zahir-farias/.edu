/* Ampliación de ciencias: explicación por tema y ejemplos resueltos. Texto original. */
(function () {
  'use strict';
  const EA = window.EA;
  const M = (clave, html) => { EA.teoria[clave].html += html; };

  M('fisica', `
<h3>Cómo resolver un problema de física</h3>
<ol><li>Dibuja la situación.</li><li>Anota datos con unidades y lo que te piden.</li><li>Convierte al Sistema Internacional (m, kg, s).</li><li>Elige la ecuación que une datos e incógnita.</li><li>Sustituye y revisa que el resultado sea creíble.</li></ol>
<h3>Escalares y vectores</h3>
<p>Un escalar queda definido con un número y su unidad (masa, tiempo, temperatura, energía). Un vector además tiene dirección y sentido (velocidad, aceleración, fuerza, desplazamiento). Distancia es lo recorrido; desplazamiento, la flecha del inicio al final.</p>
<h3>Movimiento</h3>
<p><b>MRU:</b> velocidad constante, d = vt. <b>MRUA:</b> v = v₀ + at, d = v₀t + at²/2, v² = v₀² + 2ad. En caída libre a = g ≈ 9.8 m/s². En el punto más alto de un tiro vertical la velocidad es cero, pero la aceleración sigue siendo g hacia abajo. Sin aire, todos los cuerpos caen igual sin importar su masa.</p>
<p><b>Ejemplo.</b> Un auto va de 0 a 20 m/s en 5 s: a = 4 m/s² y recorre 4·25/2 = <b>50 m</b>. En una gráfica v-t, la pendiente es la aceleración y el área, la distancia.</p>
<h3>Las tres leyes de Newton</h3>
<p>Primera (inercia): sin fuerza neta, el estado de movimiento no cambia. Segunda: F = ma. Tercera: las fuerzas actúan en pares iguales y opuestos sobre cuerpos distintos, por eso no se anulan. El peso es P = mg; la masa no cambia en la Luna, el peso sí.</p>
<h3>Energía, impulso y máquinas</h3>
<p>Trabajo W = F·d; potencia = W/t; energía cinética mv²/2; potencial mgh. La energía total se conserva. Impulso F·t = cambio de cantidad de movimiento (mv). En una palanca, F₁·d₁ = F₂·d₂.</p>
<h3>Fluidos</h3>
<p>Densidad = masa/volumen. Presión = fuerza/área. En un líquido P = ρgh. Pascal: la presión aplicada se transmite íntegra (prensa hidráulica, F₁/A₁ = F₂/A₂). Arquímedes: el empuje es igual al peso del fluido desalojado. Una jeringa tapada muestra la presión atmosférica: al soltar el émbolo, el aire de fuera lo regresa.</p>
<h3>Calor</h3>
<p>Temperatura mide agitación; calor es energía que pasa del cuerpo caliente al frío. K = °C + 273.15 y °F = 9°C/5 + 32. Q = mcΔT. Conducción (contacto), convección (movimiento del fluido), radiación (no necesita medio: así llega el calor del Sol).</p>
<h3>Electricidad y magnetismo</h3>
<p>Cargas iguales se repelen; distintas se atraen. Ohm: V = IR. Potencia P = VI. En serie, Rₜ = R₁ + R₂ y la corriente es la misma; en paralelo, 1/Rₜ = 1/R₁ + 1/R₂ y el voltaje es el mismo. El amperímetro se conecta en serie; el voltímetro, en paralelo. Oersted mostró que una corriente crea un campo magnético; Faraday, que un campo magnético variable induce corriente (generador).</p>
<h3>Ondas y óptica</h3>
<p>v = λf. El sonido es mecánico y no viaja en el vacío; la frecuencia determina el tono y la amplitud la intensidad. La luz es electromagnética; en el espectro, los rayos gamma tienen la mayor frecuencia y las ondas de radio la menor. Refracción es el cambio de dirección al cambiar de medio por el cambio de rapidez. El espejo cóncavo concentra la luz; el convexo abre el campo de visión.</p>`);

  M('quimica', `
<h3>Clasificar la materia</h3>
<p>Elemento (un solo tipo de átomo), compuesto (átomos distintos unidos en proporción fija), mezcla homogénea (una fase: agua con sal) y heterogénea (se distinguen partes: agua con arena). Se separan por filtración (sólido insoluble), evaporación o cristalización (sólido disuelto), destilación (puntos de ebullición distintos), decantación (densidades) e imantación.</p>
<p>Cambios de estado: fusión, solidificación, vaporización, condensación, sublimación (sólido a gas) y deposición.</p>
<h3>Leer un átomo</h3>
<p>Número atómico Z = protones (define el elemento). Número de masa A = protones + neutrones. En un átomo neutro, electrones = protones. Isótopos: mismo Z, distinto A. Un catión perdió electrones; un anión los ganó.</p>
<p><b>Ejemplo:</b> ³⁵₁₇Cl⁻ tiene 17 protones, 18 neutrones y 18 electrones.</p>
<p>Modelos: Dalton (esfera indivisible), Thomson (electrones incrustados), Rutherford (núcleo), Bohr (niveles de energía). Al bajar de un nivel a otro el electrón emite luz; al subir, absorbe.</p>
<h3>Tendencias periódicas</h3>
<p>Electronegatividad y energía de ionización aumentan hacia la derecha y hacia arriba; el radio atómico, al contrario. Grupo 1 alcalinos, 2 alcalinotérreos, 17 halógenos, 18 gases nobles.</p>
<h3>Enlaces</h3>
<p>Iónico (metal + no metal, se transfieren electrones), covalente no polar (reparto parejo, O₂), covalente polar (reparto desigual, H₂O) y metálico (electrones libres; explica la conductividad).</p>
<h3>Nomenclatura rápida</h3>
<table><thead><tr><th>Familia</th><th>Fórmula</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Óxido</td><td>elemento + O</td><td>CaO</td></tr><tr><td>Hidróxido</td><td>metal + OH</td><td>NaOH</td></tr>
<tr><td>Hidrácido</td><td>H + no metal</td><td>HCl</td></tr><tr><td>Oxiácido</td><td>H + no metal + O</td><td>H₂SO₄</td></tr>
<tr><td>Sal</td><td>metal + no metal</td><td>NaCl</td></tr>
</tbody></table>
<h3>Reacciones y balanceo</h3>
<p>Síntesis, descomposición, sustitución simple y doble, neutralización (ácido + base → sal + agua), combustión y redox. Balancea por tanteo dejando H y O al final. Un catalizador acelera sin consumirse. Exotérmica libera calor; endotérmica lo absorbe. Oxidación es perder electrones; reducción, ganarlos.</p>
<h3>Cálculos con moles</h3>
<p>1 mol = 6.022 × 10²³ partículas. Moles = masa / masa molar. Molaridad = moles de soluto / litros de disolución. Composición porcentual = masa del elemento / masa molar × 100.</p>
<p><b>Ejemplo:</b> 36 g de agua (18 g/mol) son 2 mol. Según 2H₂ + O₂ → 2H₂O, se necesitaron 2 mol de H₂ y 1 de O₂.</p>
<h3>Ácidos y bases</h3>
<p>pH &lt; 7 ácido, 7 neutro, &gt; 7 básico. Cada unidad es un factor de 10 en la concentración de H⁺. pH = −log[H⁺] y pH + pOH = 14 a 25 °C.</p>
<h3>Química orgánica</h3>
<table><thead><tr><th>Grupo</th><th>Seña</th></tr></thead><tbody>
<tr><td>Alcano / alqueno / alquino</td><td class="izq">enlaces simple / doble / triple; alcanos CₙH₂ₙ₊₂</td></tr>
<tr><td>Alcohol</td><td class="izq">–OH</td></tr><tr><td>Aldehído / cetona</td><td class="izq">C=O en el extremo / en medio</td></tr>
<tr><td>Ácido carboxílico</td><td class="izq">–COOH</td></tr><tr><td>Éster</td><td class="izq">ácido + alcohol</td></tr><tr><td>Amina</td><td class="izq">–NH₂</td></tr>
</tbody></table>
<h3>Química y ambiente</h3>
<p>La combustión incompleta produce monóxido de carbono; los óxidos de azufre y nitrógeno causan lluvia ácida; el CO₂ y el metano intensifican el efecto invernadero.</p>`);

  M('biologia', `
<h3>Procariota y eucariota</h3>
<p>La procariota (bacterias y arqueas) no tiene núcleo delimitado ni organelos con membrana. La eucariota sí. La célula vegetal tiene pared de celulosa, cloroplastos y vacuola grande.</p>
<table><thead><tr><th>Organelo</th><th>Función</th></tr></thead><tbody>
<tr><td>Núcleo</td><td class="izq">guarda el ADN</td></tr><tr><td>Ribosoma</td><td class="izq">fabrica proteínas</td></tr>
<tr><td>Mitocondria</td><td class="izq">respiración aerobia y ATP</td></tr><tr><td>Cloroplasto</td><td class="izq">fotosíntesis</td></tr>
<tr><td>Retículo endoplásmico</td><td class="izq">síntesis y transporte</td></tr><tr><td>Golgi</td><td class="izq">modifica y empaca</td></tr>
<tr><td>Lisosoma</td><td class="izq">digestión celular</td></tr><tr><td>Membrana</td><td class="izq">regula lo que entra y sale</td></tr>
</tbody></table>
<h3>Transporte</h3>
<p>Difusión y ósmosis (agua a través de membrana) van a favor del gradiente y no gastan energía. El transporte activo va en contra y usa ATP. Una célula en medio hipertónico pierde agua; en hipotónico, la gana.</p>
<h3>Energía</h3>
<p>Fotosíntesis: CO₂ + H₂O + luz → glucosa + O₂. Respiración aerobia: glucosa + O₂ → CO₂ + H₂O + ATP. Sin oxígeno hay fermentación: láctica en el músculo, alcohólica en levaduras (etanol y CO₂).</p>
<h3>Biomoléculas y ADN</h3>
<p>Carbohidratos (energía), lípidos (reserva y membranas), proteínas (de aminoácidos) y ácidos nucleicos. En el ADN A se une con T y C con G; el ARN usa uracilo en lugar de timina. Transcripción: ADN → ARN. Traducción: ARN → proteína.</p>
<h3>División celular y herencia</h3>
<p>Mitosis: dos células idénticas (crecer y reparar). Meiosis: cuatro haploides distintas (gametos). Mendel: un alelo dominante enmascara al recesivo. Cruza Aa × Aa: genotipos 1 AA : 2 Aa : 1 aa; fenotipos 3 : 1. Genotipo es la combinación de alelos; fenotipo, lo que se observa.</p>
<h3>Evolución y clasificación</h3>
<p>Lamarck propuso la herencia de caracteres adquiridos (hoy descartada); Darwin y Wallace, la selección natural. Fósiles, órganos homólogos y ADN son evidencias. Cinco reinos: Monera, Protista, Fungi, Plantae y Animalia. Los hongos digieren fuera y absorben.</p>
<h3>Ecología</h3>
<p>Individuo, población, comunidad, ecosistema, biosfera. Productores → consumidores → descomponedores; solo cerca del 10 % de la energía pasa al siguiente nivel. Mutualismo (ambos ganan), comensalismo (uno gana, al otro le da igual), parasitismo (uno gana a costa del otro). Las bacterias fijadoras hacen disponible el nitrógeno.</p>
<h3>Plantas y cuerpo humano</h3>
<p>El xilema sube agua y minerales; el floema reparte azúcares. El ovario de la flor contiene los óvulos. En el ser humano, los nutrientes se absorben sobre todo en el intestino delgado; el intercambio de gases ocurre en los alvéolos; los glóbulos rojos llevan oxígeno; la insulina baja la glucosa; el cerebelo coordina el equilibrio; el riñón filtra la sangre.</p>`);

  M('salud', `
<h3>Historia natural de la enfermedad</h3>
<p>Periodo prepatogénico (antes de enfermar: agente, huésped y ambiente, la tríada ecológica) y patogénico (desde que inicia el daño hasta curación, secuela o muerte). La cadena de infección tiene agente, reservorio, puerta de salida, transmisión, puerta de entrada y huésped susceptible; romper un eslabón previene.</p>
<h3>Los tres niveles de prevención</h3>
<p><b>Primaria</b> evita que ocurra (vacunas, lavado de manos, educación). <b>Secundaria</b> detecta a tiempo (Papanicolaou, mastografía, glucosa). <b>Terciaria</b> limita secuelas y rehabilita.</p>
<h3>Signo y síntoma</h3>
<p>El signo lo observa o mide otra persona (fiebre, presión); el síntoma lo refiere el paciente (dolor, náusea).</p>
<h3>Planos y términos anatómicos</h3>
<p>Sagital (divide en derecha e izquierda), coronal o frontal (anterior y posterior) y transversal (superior e inferior). Medial es hacia la línea media y lateral, hacia fuera; proximal cerca del origen del miembro y distal lejos.</p>
<h3>Nutrición y enfermedades frecuentes</h3>
<p>Los carbohidratos son la principal fuente de energía; las proteínas forman tejidos; calcio y vitamina D cuidan los huesos; el hierro previene la anemia (se detecta con biometría hemática). IMC = peso/estatura². Diabetes, hipertensión y obesidad son crónicas no transmisibles. Los antibióticos actúan contra bacterias, no contra virus, y su mal uso crea resistencia.</p>
<h3>Epidemiología</h3>
<p>Estudia distribución y causas de enfermedades en poblaciones. Endemia: presencia habitual en una zona. Epidemia: aumento inusual. Pandemia: epidemia extendida por varios continentes. El dengue se transmite por el mosquito <i>Aedes aegypti</i>.</p>
<h3>Primeros auxilios</h3>
<p>Comprueba que la escena sea segura y llama al 911. En reanimación de adultos: compresiones en el centro del pecho, de 5 a 6 cm de profundidad, a 100–120 por minuto. En quemadura leve: agua corriente fresca varios minutos; no apliques pasta ni mantequilla. En diarrea, vida suero oral.</p>`);
})();
