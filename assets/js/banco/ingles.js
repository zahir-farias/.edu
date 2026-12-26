/* Inglés: gramática, vocabulario y lectura. Reactivos originales de EstudiandoAndo. */
(function () {
  'use strict';
  const EA = window.EA;
  const s = 'Choose the correct option: ';

  EA.banco('ingles', 'Inglés', [
    [s + 'She ___ to school every day.', 'walks|walk|walking|is walk|walked tomorrow', 'Third person singular takes -s in the present simple.'],
    [s + 'They ___ soccer right now.', 'are playing|play|plays|played|is playing', 'Present continuous for actions happening now.'],
    [s + 'I ___ my homework yesterday.', 'did|do|does|done|doing', 'Past simple of «do».'],
    [s + 'We have lived here ___ 2015.', 'since|for|during|from to|until', '«Since» marks the starting point.'],
    [s + 'He has studied English ___ three years.', 'for|since|ago|at|in the', '«For» marks duration.'],
    [s + 'If it rains tomorrow, we ___ at home.', 'will stay|stayed|would stay|stay yesterday|are stayed', 'First conditional: present + will.'],
    [s + 'If I had more time, I ___ another language.', 'would learn|will learn|learned|learn|am learning', 'Second conditional: past + would.'],
    [s + 'There aren’t ___ eggs in the fridge.', 'any|some|much|a|an', '«Any» is used in negative sentences with plural nouns.'],
    [s + 'How ___ water do you drink a day?', 'much|many|few|long|often', '«Water» is uncountable.'],
    [s + 'This test is ___ than the last one.', 'easier|more easy|easiest|the easy|as easy', 'Comparative of short adjectives: -er.'],
    [s + 'Mount Everest is ___ mountain in the world.', 'the highest|higher|the most high|high|more high', 'Superlative: the + -est.'],
    [s + 'You ___ wear a helmet when riding a motorcycle.', 'must|might to|can to|would rather not|used', 'Obligation.'],
    [s + 'The book ___ by millions of people last year.', 'was read|is reading|read|has reading|was reading by', 'Passive voice in the past.'],
    [s + 'She enjoys ___ novels.', 'reading|to read|read|reads|to reading', '«Enjoy» is followed by a gerund.'],
    [s + 'I want ___ a doctor.', 'to be|being|be|am|been', '«Want» is followed by the infinitive.'],
    [s + 'When I arrived, they ___ dinner.', 'were having|are having|have|will have|has had', 'Past continuous interrupted by past simple.'],
    [s + '___ you ever visited Veracruz?', 'Have|Did|Do|Are|Were', 'Present perfect question.'],
    [s + 'My sister is interested ___ science.', 'in|on|at|for|with', '«Interested in».'],
    [s + 'The class starts ___ 8 o’clock.', 'at|in|on|by to|of', '«At» for clock times.'],
    [s + 'Neither Ana ___ Luis came to the party.', 'nor|or|and|but|neither', '«Neither… nor».'],
    ['What is the opposite of «expensive»?', 'cheap|large|heavy|quick|difficult', '«Cheap» means low in price.'],
    ['What does «library» mean?', 'biblioteca|librería|libro|papelería|archivo médico', '«Bookstore» is «librería».'],
    ['What does «actually» mean?', 'en realidad|actualmente|actuar|hábilmente|de inmediato', 'It is a false cognate.'],
    ['Choose the synonym of «rapid».', 'fast|slow|weak|late|narrow', '«Rapid» and «fast» are synonyms.'],
    ['«Please turn off your cell phone.» What should you do?', 'Apagar tu teléfono|Encender tu teléfono|Contestar tu teléfono|Cargar tu teléfono|Vender tu teléfono', '«Turn off» means to switch off.'],
    [s + 'The students ___ the results next week.', 'are going to get|got|have got yesterday|getting|gets', 'Future with «going to».'],
    [s + 'This is the house ___ I was born.', 'where|who|which|whose|what', 'Relative adverb of place.'],
    [s + 'He speaks English very ___.', 'well|good|goodly|best of|nicest', 'Adverb of «good».'],
    [s + 'I’m tired; I ___ go to bed early tonight.', 'think I will|am think|thinking I|will to|would to', 'A spontaneous decision with «will».'],
    [s + 'There is ___ university in my city.', 'a|an|some|any|many', '«University» starts with a consonant sound /j/.']
  ]);

  const L = (id, titulo, texto, rows) => EA.lectura('lectura_en', id, titulo, texto, rows);

  L('volunteer', 'A Saturday volunteer',
    'Daniela is nineteen and studies biology. Every Saturday morning she volunteers at a small botanical garden near her house. At first, she only watered plants, but now she guides groups of children and explains how bees help flowers reproduce. Last month the garden needed money to repair its greenhouse, so Daniela and other volunteers organized a plant sale. They collected more than they expected and also invited new people to help.', [
      ['What does Daniela study?', 'Biology|Chemistry|History|Law|Music', 'The first sentence says she studies biology.'],
      ['What did she do at first?', 'She watered plants|She guided children|She sold plants|She repaired the greenhouse|She raised bees', 'At first she only watered plants.'],
      ['Why did the volunteers organize a sale?', 'To repair the greenhouse|To buy bees|To pay Daniela|To close the garden|To study biology', 'The garden needed money for the greenhouse.'],
      ['How much money did they collect?', 'More than they expected|Less than they needed|Nothing|Exactly one thousand pesos|The text says they lost money', 'They collected more than expected.'],
      ['The word «guides» is closest in meaning to…', 'leads|follows|waters|sells|repairs', 'To guide is to lead.']
    ]);

  L('library', 'The night library',
    'Some cities have started to keep a few public libraries open until midnight. The idea is simple: many people work or study during the day and have no quiet place at night. Librarians report that students use the space the most, but there are also adults learning to use computers and parents reading with their children. Keeping the doors open costs more, yet supporters argue that a safe, free and quiet room is worth the expense.', [
      ['What is the text mainly about?', 'Libraries that stay open late|A new computer company|The history of books|A school for librarians|Traffic at night', 'It describes libraries open until midnight.'],
      ['Who uses the space the most?', 'Students|Parents|Adults learning computers|Police officers|Tourists', 'Librarians report that students use it most.'],
      ['What is a disadvantage mentioned?', 'It costs more|It is noisy|It is unsafe|Nobody goes|Books are lost', 'Keeping doors open costs more.'],
      ['Supporters believe the expense is…', 'worth it|useless|illegal|too small to count|temporary', '«Worth the expense».'],
      ['The word «quiet» means…', 'silent and calm|crowded|expensive|bright|distant', 'Quiet means without noise.']
    ]);
})();
