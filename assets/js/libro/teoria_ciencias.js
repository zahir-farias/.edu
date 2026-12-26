/* Capítulos de ciencias experimentales y de la salud. Texto original de EstudiandoAndo. */
(function () {
  'use strict';
  const EA = window.EA;
  EA.teoria = EA.teoria || {};
  const T = (clave, titulo, html) => { EA.teoria[clave] = { titulo, html }; };
  const F = EA.fig;
  const fig = (svg, pie) => '<div class="figura">' + svg + (pie ? '<p class="pie">' + pie + '</p>' : '') + '</div>';

  T('fisica', 'Física', `
<h3>Magnitudes y vectores</h3>
<p>Unidades del SI: metro, kilogramo, segundo, ampere, kelvin, mol, candela. Los <b>escalares</b> (masa, tiempo, temperatura) tienen solo magnitud; los <b>vectores</b> (fuerza, velocidad) también dirección y sentido.</p>
<h3>Cinemática</h3>
<table><thead><tr><th>Movimiento</th><th>Ecuaciones</th></tr></thead><tbody>
<tr><td>Rectilíneo uniforme</td><td>d = v·t</td></tr>
<tr><td>Uniformemente acelerado</td><td>v = v<sub>0</sub> + at; d = v<sub>0</sub>t + at<sup>2</sup>/2; v<sup>2</sup> = v<sub>0</sub><sup>2</sup> + 2ad</td></tr>
<tr><td>Caída libre y tiro vertical</td><td>a = g ≈ 9.8 m/s<sup>2</sup></td></tr>
<tr><td>Parabólico</td><td>horizontal: MRU; vertical: MRUA</td></tr>
</tbody></table>
<h3>Dinámica</h3>
<ul>
<li>1.ª ley (inercia): sin fuerza neta, el estado de movimiento no cambia.</li>
<li>2.ª ley: F = m·a. 3.ª ley: a toda acción corresponde una reacción igual y opuesta, sobre cuerpos distintos.</li>
<li>Peso P = mg. Fricción f = μN.</li>
</ul>
${fig(F.planoInclinado('30°', 'm'), 'En un plano inclinado el peso se descompone en mg·sen θ (paralela) y mg·cos θ (perpendicular).')}
<h3>Trabajo, energía y potencia</h3>
<p>W = F·d·cos θ; E<sub>c</sub> = mv<sup>2</sup>/2; E<sub>p</sub> = mgh; P = W/t. Sin fricción, E<sub>c</sub> + E<sub>p</sub> se conserva.</p>
<h3>Fluidos</h3>
<p>Densidad ρ = m/V; presión P = F/A; hidrostática P = ρgh. <b>Pascal:</b> la presión en un fluido encerrado se transmite por igual (prensa hidráulica F<sub>1</sub>/A<sub>1</sub> = F<sub>2</sub>/A<sub>2</sub>). <b>Arquímedes:</b> empuje igual al peso del fluido desalojado.</p>
<h3>Calor y termodinámica</h3>
<p>K = °C + 273.15; °F = 1.8 °C + 32. Q = m·c·ΔT. Transferencia por conducción, convección y radiación. Primera ley: ΔU = Q − W. Segunda ley: el calor fluye espontáneamente de lo caliente a lo frío.</p>
<h3>Electricidad y magnetismo</h3>
<p>Coulomb: F = k·q<sub>1</sub>q<sub>2</sub>/r<sup>2</sup>. Ohm: V = I·R; potencia P = V·I. En serie R<sub>T</sub> = R<sub>1</sub> + R<sub>2</sub>; en paralelo 1/R<sub>T</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub>.</p>
${fig(F.circuito('serie', ['4 Ω', '6 Ω'], '20 V'), 'Circuito en serie: la corriente es la misma en todos los resistores.')}
<p>Oersted: una corriente produce campo magnético. Faraday: un flujo magnético variable induce voltaje (base de generadores y transformadores).</p>
<h3>Ondas y óptica</h3>
<p>v = λ·f. El sonido es mecánico y no viaja en el vacío; la luz es electromagnética. Reflexión: ángulo de incidencia = ángulo de reflexión. Refracción: n<sub>1</sub> sen θ<sub>1</sub> = n<sub>2</sub> sen θ<sub>2</sub>.</p>`);

  T('quimica', 'Química', `
<h3>Materia</h3>
<p>Sustancias puras (elementos y compuestos) y mezclas (homogéneas y heterogéneas). Separación: filtración, decantación, destilación, evaporación, cristalización, cromatografía.</p>
<h3>Estructura atómica</h3>
<p>Protones (+) y neutrones en el núcleo; electrones (−) alrededor. Número atómico Z = protones; número de masa A = protones + neutrones. Los isótopos difieren en neutrones. Modelos: Dalton, Thomson, Rutherford, Bohr y cuántico.</p>
<h3>Tabla periódica</h3>
${fig(F.tablaPeriodica(), 'Grupos (columnas) y periodos (filas).')}
<p>Electronegatividad y energía de ionización aumentan hacia la derecha y hacia arriba; el radio atómico, al contrario. Grupo 1: alcalinos; 2: alcalinotérreos; 17: halógenos; 18: gases nobles.</p>
<h3>Enlaces</h3>
<ul><li><b>Iónico:</b> transferencia de electrones (metal + no metal).</li><li><b>Covalente:</b> electrones compartidos (no polar o polar).</li><li><b>Metálico:</b> electrones libres.</li></ul>
<h3>Nomenclatura y reacciones</h3>
<p>Óxidos, hidróxidos (bases), ácidos (hidrácidos y oxiácidos) y sales. Tipos de reacción: síntesis, descomposición, sustitución simple y doble, combustión, neutralización y óxido-reducción. Oxidación = pérdida de electrones; reducción = ganancia.</p>
<h3>Estequiometría y disoluciones</h3>
<p>1 mol = 6.022 × 10<sup>23</sup> partículas; n = m/M. Molaridad M = moles de soluto / litros de disolución. pH = −log[H<sup>+</sup>]; menor que 7 ácido, mayor que 7 básico.</p>
<div class="ejemplo"><b>Balanceo:</b> CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O.</div>
<h3>Gases y energía</h3>
<p>PV = nRT; Boyle: P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub> (T constante). Exotérmica libera calor; endotérmica lo absorbe. La velocidad de reacción aumenta con temperatura, concentración, superficie de contacto y catalizadores.</p>
<h3>Química orgánica</h3>
<table><thead><tr><th>Familia</th><th>Grupo</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Alcanos / alquenos / alquinos</td><td>C–C / C=C / C≡C</td><td>etano, eteno, etino</td></tr>
<tr><td>Alcohol</td><td>–OH</td><td>etanol</td></tr><tr><td>Aldehído / cetona</td><td>–CHO / C=O</td><td>etanal / propanona</td></tr>
<tr><td>Ácido carboxílico</td><td>–COOH</td><td>ácido acético</td></tr><tr><td>Éster / amina / amida</td><td>–COO– / –NH<sub>2</sub> / –CONH<sub>2</sub></td><td></td></tr>
</tbody></table>`);

  T('biologia', 'Biología', `
<h3>La célula</h3>
<p>Teoría celular: todo ser vivo está formado por células, que provienen de otras células. <b>Procariontes</b> sin núcleo; <b>eucariontes</b> con núcleo y organelos.</p>
${fig(F.celula(0), 'Célula eucarionte.')}
<table><thead><tr><th>Organelo</th><th>Función</th></tr></thead><tbody>
<tr><td>Núcleo</td><td>resguarda el ADN</td></tr><tr><td>Mitocondria</td><td>respiración celular, ATP</td></tr>
<tr><td>Cloroplasto</td><td>fotosíntesis</td></tr><tr><td>Ribosoma</td><td>síntesis de proteínas</td></tr>
<tr><td>Retículo endoplásmico</td><td>rugoso: proteínas; liso: lípidos</td></tr><tr><td>Golgi</td><td>modifica y empaca</td></tr><tr><td>Lisosoma</td><td>digestión intracelular</td></tr>
</tbody></table>
<h3>Metabolismo</h3>
<p>Fotosíntesis: 6 CO<sub>2</sub> + 6 H<sub>2</sub>O + luz → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub>. Respiración aerobia: glucólisis → ciclo de Krebs → cadena respiratoria. Sin oxígeno: fermentación láctica o alcohólica.</p>
<h3>Reproducción y genética</h3>
<p>Mitosis: dos células idénticas. Meiosis: cuatro haploides distintas. ADN (A–T, C–G), ARN (A–U). Dogma: ADN → ARN → proteína. Mendel: segregación y distribución independiente.</p>
${fig(F.punnett('Aa', 'Aa'), 'Cruza Aa × Aa: 25 % AA, 50 % Aa, 25 % aa.')}
<h3>Evolución y biodiversidad</h3>
<p>Lamarck (herencia de caracteres adquiridos), Darwin y Wallace (selección natural), teoría sintética (mutación, deriva, flujo génico). Cinco reinos: Monera, Protista, Fungi, Plantae, Animalia. México es un país megadiverso.</p>
<h3>Ecología</h3>
<p>Población → comunidad → ecosistema → bioma → biosfera. Factores bióticos y abióticos. La energía fluye de productores a consumidores y descomponedores; solo una fracción (alrededor de 10 %) pasa al nivel siguiente.</p>
${fig(F.piramide(['Productores', 'Herbívoros', 'Carnívoros', 'Rapaces']), 'Pirámide trófica.')}
<h3>Cuerpo humano</h3>
<ul>
<li>Digestivo: la absorción ocurre sobre todo en el intestino delgado.</li>
<li>Respiratorio: intercambio de gases en los alvéolos.</li>
<li>Circulatorio: arterias salen del corazón; venas regresan.</li>
<li>Excretor: la nefrona filtra la sangre.</li>
<li>Nervioso y endocrino: coordinan con impulsos y hormonas.</li>
</ul>`);

  T('salud', 'Ciencias de la salud', `
<h3>Salud y enfermedad</h3>
<p>La OMS define la salud como un estado de completo bienestar físico, mental y social. Las enfermedades pueden ser transmisibles (infecciosas) o no transmisibles (diabetes, hipertensión, cáncer).</p>
<h3>Niveles de prevención</h3>
<table><thead><tr><th>Nivel</th><th>Objetivo</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Primaria</td><td>evitar que aparezca</td><td>vacunas, higiene</td></tr>
<tr><td>Secundaria</td><td>detectar a tiempo</td><td>Papanicolaou, glucosa</td></tr>
<tr><td>Terciaria</td><td>reducir secuelas</td><td>rehabilitación</td></tr></tbody></table>
<h3>Signos vitales en adultos en reposo</h3>
<ul><li>Frecuencia cardiaca: 60–100 latidos/min.</li><li>Frecuencia respiratoria: 12–20 por min.</li><li>Temperatura: cerca de 36.5 °C.</li><li>Presión arterial: alrededor de 120/80 mmHg.</li></ul>
<h3>Nutrición y epidemiología</h3>
<p>Carbohidratos y proteínas aportan 4 kcal/g; grasas, 9. IMC = peso/estatura². Endemia: presencia habitual; epidemia: aumento inusual; pandemia: extensión mundial.</p>
<h3>Primeros auxilios</h3>
<p>Evalúa la seguridad del lugar, pide ayuda (911) y, si la persona no respira con normalidad, inicia compresiones en el centro del pecho (100–120 por minuto) siguiendo la capacitación que tengas.</p>`);
})();
