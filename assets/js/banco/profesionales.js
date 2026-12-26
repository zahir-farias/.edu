/* Módulos disciplinares: economía, derecho, administración, psicología, salud. */
(function () {
  'use strict';
  const EA = window.EA;

  EA.banco('economia', 'Economía', [
    ['¿Qué estudia la economía?', 'La asignación de recursos escasos para satisfacer necesidades|La estructura de la materia|Las normas jurídicas|La conducta individual clínica|La historia de las lenguas', 'La escasez es su punto de partida.'],
    ['El costo de oportunidad es…', 'el valor de la mejor alternativa a la que se renuncia|el precio de un producto en oferta|el impuesto pagado|la ganancia total|el costo de producción fijo', 'Toda elección implica renunciar a algo.'],
    ['Si el precio de un bien sube y lo demás permanece constante, la cantidad demandada generalmente…', 'disminuye|aumenta|no cambia nunca|se duplica|se vuelve infinita', 'Es la ley de la demanda.'],
    ['Si el precio de un bien sube, la cantidad ofrecida generalmente…', 'aumenta|disminuye|no existe|se anula|se mantiene siempre', 'Ley de la oferta.'],
    ['El punto en que la cantidad ofrecida es igual a la demandada se llama…', 'equilibrio de mercado|monopolio|déficit|arancel|inflación', 'Define el precio de equilibrio.'],
    ['Un mercado con un solo oferente es un…', 'monopolio|oligopolio|monopsonio|duopolio|mercado competitivo', 'El monopsonio es un solo comprador.'],
    ['¿Qué mide el Producto Interno Bruto?', 'El valor de los bienes y servicios finales producidos en un país en un periodo|La deuda del gobierno|El número de empresas|Las exportaciones únicamente|El ahorro familiar', 'Es un indicador de actividad económica.'],
    ['Un impuesto a las importaciones se llama…', 'arancel|subsidio|dividendo|interés|regalía', 'Encarece productos extranjeros.'],
    ['¿Qué política usa el gasto público y los impuestos?', 'Política fiscal|Política monetaria|Política cambiaria exclusiva|Política laboral|Política exterior', 'La aplica el gobierno.'],
    ['¿Qué autor es considerado padre de la economía clásica?', 'Adam Smith|John M. Keynes|Karl Marx|Milton Friedman|Thomas Piketty', 'Escribió «La riqueza de las naciones».'],
    ['Cuando el gobierno gasta más de lo que recauda tiene un…', 'déficit fiscal|superávit comercial|superávit fiscal|excedente del consumidor|arancel', 'Puede financiarse con deuda.'],
    ['La devaluación de la moneda nacional suele…', 'encarecer las importaciones|abaratar las importaciones|eliminar la inflación|aumentar el poder de compra externo|no tener efectos', 'Se necesitan más pesos por cada unidad extranjera.'],
    ['¿Qué son los bienes sustitutos?', 'Bienes que pueden reemplazarse entre sí|Bienes que se consumen juntos|Bienes gratuitos|Bienes de capital|Bienes públicos', 'Ejemplo: mantequilla y margarina.'],
    ['¿Cuáles son los factores de producción clásicos?', 'Tierra, trabajo y capital|Oferta, demanda y precio|Ingreso, gasto y ahorro|Consumo, inversión y deuda|Importación, exportación y arancel', 'Algunos añaden la organización empresarial.']
  ]);

  EA.banco('derecho', 'Derecho', [
    ['¿Cuál es la norma suprema del orden jurídico mexicano?', 'La Constitución y los tratados conforme a ella|El Código Civil|Los reglamentos municipales|La jurisprudencia de un juzgado local|Los decretos administrativos', 'Artículo 133 constitucional.'],
    ['¿Qué característica distingue a las normas jurídicas de las morales?', 'Su cumplimiento puede exigirse mediante la coacción del Estado|Son solo internas|No están escritas nunca|Carecen de sanción|Dependen de la conciencia', 'Son coercibles.'],
    ['El derecho penal regula…', 'los delitos y sus sanciones|los contratos de compraventa|el matrimonio|las sociedades mercantiles|los tratados de comercio', 'Es parte del derecho público.'],
    ['El derecho civil pertenece tradicionalmente al derecho…', 'privado|público|social|internacional público|procesal penal', 'Regula relaciones entre particulares.'],
    ['¿Qué rama protege las relaciones entre trabajadores y patrones?', 'Derecho laboral|Derecho fiscal|Derecho agrario|Derecho mercantil|Derecho aduanero', 'Se basa en el artículo 123.'],
    ['¿Cómo se llama la capacidad de toda persona de ser titular de derechos y obligaciones?', 'Capacidad de goce|Capacidad de ejercicio|Personalidad moral|Potestad|Domicilio', 'La de ejercicio se adquiere con la mayoría de edad.'],
    ['Una empresa legalmente constituida es una persona…', 'moral (jurídica)|física|incapaz|natural|ficticia sin derechos', 'Tiene derechos y obligaciones propios.'],
    ['¿Qué principio presume que una persona es inocente mientras no se pruebe lo contrario?', 'Presunción de inocencia|Cosa juzgada|Irretroactividad|Legalidad fiscal|Jerarquía', 'Es un derecho del debido proceso.'],
    ['A ninguna ley se le dará efecto retroactivo en perjuicio de persona alguna. Esto es el principio de…', 'irretroactividad|legalidad|amparo|soberanía|equidad', 'Artículo 14 constitucional.'],
    ['El criterio obligatorio que forman los tribunales al interpretar la ley se llama…', 'jurisprudencia|costumbre|doctrina|reglamento|iniciativa', 'Es fuente del derecho.'],
    ['¿Quién puede presentar iniciativas de ley federal, entre otros?', 'El Presidente y los legisladores|Solo la Suprema Corte|Los presidentes municipales|El Banco de México|Los notarios', 'Artículo 71.'],
    ['¿Qué poder interpreta y aplica las leyes en controversias?', 'Judicial|Ejecutivo|Legislativo|Electoral|Municipal', 'A través de juzgados y tribunales.']
  ]);

  EA.banco('administracion', 'Administración', [
    ['¿Cuáles son las etapas clásicas del proceso administrativo?', 'Planeación, organización, dirección y control|Compra, venta, cobro y pago|Diseño, producción, envío y queja|Ingreso, egreso, saldo y deuda|Análisis, síntesis, hipótesis y tesis', 'Fayol y sus seguidores las describieron.'],
    ['Fijar objetivos y decidir cómo alcanzarlos corresponde a la…', 'planeación|organización|dirección|integración de personal|auditoría', 'Es la primera etapa.'],
    ['Comparar los resultados con lo planeado y corregir desviaciones es…', 'control|planeación|reclutamiento|mercadotecnia|logística', 'Cierra el ciclo administrativo.'],
    ['¿Quién es considerado el padre de la administración científica?', 'Frederick W. Taylor|Henri Fayol|Max Weber|Peter Drucker|Elton Mayo', 'Estudió tiempos y movimientos.'],
    ['¿Qué representa un organigrama?', 'La estructura jerárquica y de áreas de una organización|El flujo de efectivo|El calendario anual|El inventario|La cartera de clientes', 'Muestra líneas de autoridad.'],
    ['El análisis FODA considera fortalezas, oportunidades, debilidades y…', 'amenazas|alianzas|ahorros|activos|auditorías', 'Fortalezas y debilidades son internas; las otras, externas.'],
    ['¿Cuál de estos es un activo de una empresa?', 'El inventario de mercancías|Una deuda con proveedores|Un préstamo bancario por pagar|Los impuestos por pagar|El sueldo pendiente de pago', 'El activo es lo que la empresa posee.'],
    ['La ecuación contable básica es…', 'Activo = Pasivo + Capital|Activo = Pasivo − Capital|Capital = Activo + Pasivo|Pasivo = Activo + Capital|Ingreso = Activo − Gasto', 'Es la base de la partida doble.'],
    ['¿Qué área se encarga del reclutamiento y la capacitación?', 'Recursos humanos|Finanzas|Producción|Compras|Ventas', 'Administra el talento.'],
    ['La mezcla de mercadotecnia clásica (4 P) incluye producto, precio, plaza y…', 'promoción|personal de seguridad|presupuesto|proveedor|patente', 'Propuesta por McCarthy.'],
    ['¿Qué teoría de la motivación ordena las necesidades en una pirámide?', 'La de Maslow|La de Herzberg|La de McGregor|La de Vroom|La de Taylor', 'De las fisiológicas a la autorrealización.'],
    ['El principio de unidad de mando indica que cada persona debe…', 'recibir órdenes de un solo jefe|tener varios jefes para cada tarea|no recibir órdenes|mandar a todos|cambiar de jefe cada día', 'Es uno de los 14 principios de Fayol.']
  ]);

  EA.banco('psicologia', 'Psicología', [
    ['¿Qué estudia la psicología?', 'La conducta y los procesos mentales|Las enfermedades infecciosas|La estructura social exclusivamente|Los astros|La composición química', 'Es ciencia de la conducta y la mente.'],
    ['¿Quién fundó el primer laboratorio de psicología experimental en 1879?', 'Wilhelm Wundt|Sigmund Freud|B. F. Skinner|Jean Piaget|Carl Rogers', 'En Leipzig, Alemania.'],
    ['El psicoanálisis fue fundado por…', 'Sigmund Freud|Iván Pávlov|Abraham Maslow|John Watson|Lev Vygotsky', 'Destaca los procesos inconscientes.'],
    ['El condicionamiento clásico se asocia con los experimentos de…', 'Iván Pávlov con perros|Skinner con palomas exclusivamente|Piaget con niños|Freud con sueños|Bandura con muñecos', 'Un estímulo neutro adquiere la capacidad de provocar una respuesta.'],
    ['El condicionamiento operante se basa en…', 'las consecuencias de la conducta (refuerzo y castigo)|los reflejos innatos|los sueños|la herencia únicamente|la introspección', 'Fue estudiado por Skinner.'],
    ['¿Qué autor propuso etapas del desarrollo cognitivo como la sensoriomotora y la de operaciones formales?', 'Jean Piaget|Erik Erikson|Sigmund Freud|Lawrence Kohlberg|Howard Gardner', 'Describió cuatro grandes etapas.'],
    ['La zona de desarrollo próximo es un concepto de…', 'Lev Vygotsky|Jean Piaget|B. F. Skinner|William James|Alfred Adler', 'Lo que se logra con ayuda de otros.'],
    ['La teoría de las inteligencias múltiples es de…', 'Howard Gardner|Charles Spearman|Alfred Binet|Daniel Goleman|Raymond Cattell', 'Propone varios tipos de inteligencia.'],
    ['¿Qué memoria retiene información por unos segundos mientras se usa?', 'Memoria de trabajo (corto plazo)|Memoria episódica de largo plazo|Memoria procedimental|Memoria semántica|Memoria genética', 'Tiene capacidad limitada.'],
    ['¿Qué corriente humanista destaca la terapia centrada en la persona?', 'La de Carl Rogers|El conductismo|El psicoanálisis clásico|El estructuralismo|La reflexología', 'Enfatiza la empatía y aceptación.'],
    ['La percepción se diferencia de la sensación porque…', 'interpreta y organiza la información sensorial|es solo la estimulación física|no involucra al cerebro|ocurre sin estímulos siempre|es un reflejo medular', 'La sensación es el registro del estímulo.'],
    ['¿Qué profesional puede recetar psicofármacos?', 'El psiquiatra|El psicólogo educativo|El pedagogo|El sociólogo|El trabajador social', 'Es médico especialista.']
  ]);

  EA.banco('salud', 'Ciencias de la salud', [
    ['¿Cuál es la temperatura corporal aproximada considerada normal en un adulto?', '36.5 °C|32 °C|39 °C|41 °C|34 °C', 'Varía ligeramente según la persona y la hora.'],
    ['¿Qué medida es la más efectiva y sencilla para prevenir muchas infecciones?', 'Lavarse las manos con agua y jabón|Tomar antibióticos preventivos|Evitar beber agua|Usar lentes oscuros|Dormir de día', 'Rompe la cadena de transmisión.'],
    ['La enfermedad con glucosa elevada en sangre por fallas en la insulina es…', 'diabetes mellitus|hipertensión|anemia|asma|gastritis', 'Puede ser tipo 1, tipo 2, entre otras.'],
    ['La presión arterial elevada de forma persistente se llama…', 'hipertensión|hipotensión|taquicardia|arritmia|isquemia', 'Es un factor de riesgo cardiovascular.'],
    ['¿Qué vitamina se produce en la piel con la exposición al sol?', 'Vitamina D|Vitamina C|Vitamina B12|Vitamina K|Vitamina A', 'Ayuda a absorber calcio.'],
    ['La deficiencia de hierro provoca con frecuencia…', 'anemia|escorbuto|raquitismo|bocio|pelagra', 'El hierro forma parte de la hemoglobina.'],
    ['¿Qué nutriente es la principal fuente de energía en la dieta?', 'Carbohidratos|Vitaminas|Minerales|Agua|Fibra insoluble', 'Aportan 4 kcal por gramo.'],
    ['En reanimación básica para adultos, las compresiones se aplican en…', 'el centro del pecho|el abdomen|el lado derecho del tórax|la espalda baja|el cuello', 'En la mitad inferior del esternón.'],
    ['¿Qué significa que una enfermedad sea «endémica»?', 'Que se presenta de forma habitual en una región|Que afecta a todo el mundo de golpe|Que no existe cura|Que solo afecta a animales|Que se originó en un laboratorio', 'La pandemia abarca varios continentes.'],
    ['El índice de masa corporal se calcula como…', 'peso (kg) / estatura² (m²)|estatura / peso|peso × estatura|peso / edad|estatura² / peso', 'Es una medida orientativa.'],
    ['¿Qué sistema defiende al organismo contra agentes patógenos?', 'El sistema inmunitario|El sistema digestivo|El sistema esquelético|El sistema urinario|El sistema tegumentario únicamente', 'Incluye leucocitos y anticuerpos.'],
    ['¿Qué vector transmite el dengue?', 'El mosquito Aedes aegypti|La mosca doméstica|La pulga del gato|La chinche besucona|La garrapata', 'Se controla eliminando agua estancada.']
  ]);
})();
