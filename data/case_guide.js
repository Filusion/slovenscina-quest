/* ==========================================================================
   CASE GUIDE: the "when do I use which case?" pages in the grammar book
   (one page per case + the "Kateri sklon?" chooser). Rendered by js/modes/grammar.js.
   Plain HTML allowed: <b>, <em> (highlighted word), <i>.
   Per case:
     root/rootEn : what the Slovenian name comes from (a memory hook)
     tip         : one line shown in quiz feedback
     core        : what the case is for, in one or two sentences
     when        : [ [situation, examples], ... ]
     preps       : prepositions that take this case
     ends        : how to recognise it (endings)
     trick       : the main memory trick
     mistakes    : [ [wrong, right, why], ... ]
   ========================================================================== */
SQ.data.caseGuide = {
  cases: [
    {
      id: 'nom', color: '#3be8ff', nick: 'The naming case',
      root: 'ime', rootEn: 'name',
      qEn: 'who? what? (does it, or is it)',
      tip: '<b>Imenovalnik</b> comes from <i>ime</i> (name): the dictionary form, the one who <b>does</b> the action or the thing the sentence is <b>about</b>.',
      core: 'The <b>dictionary form</b>. It is the person or thing that <b>does</b> the action, or what the sentence is <b>about</b>.',
      when: [
        ['<b>Subject</b>: who or what does it', '<em>Mama</em> kuha. <em>Avtobus</em> zamuja. <em>Otroci</em> se igrajo.'],
        ['After <b>to je / to so</b>, and <b>X je Y</b>', 'To je <em>moj brat</em>. Ana je <em>zdravnica</em>.'],
        ['<b>Names</b> and <b>calling someone</b>', 'Ime mi je <em>Ana</em>. <em>Marko</em>, pridi!'],
        ['The thing you <b>like</b> or that <b>hurts</b>. In Slovenian it is the subject!', 'Všeč mi je <em>kava</em>. Boli me <em>glava</em>.']
      ],
      preps: '',
      ends: 'This is the form you find in the dictionary. Plural: m. <b>-i</b> (brati), f. <b>-e</b> (mame), n. <b>-a</b> (mesta).',
      trick: 'If the noun <b>does</b> something or <b>is</b> something, it is imenovalnik. The verb agrees with it: <em>kava</em> <b>je</b> · <em>kave</em> <b>so</b>.<br>"I like coffee" in Slovenian is really "<b>coffee</b> is pleasing to me": <em>kava</em> mi je všeč.',
      mistakes: [
        ['Všeč mi je kavo.', 'Všeč mi je kava.', 'the thing you like is the subject'],
        ['Ime mi je Ano.', 'Ime mi je Ana.', 'your name is the subject']
      ]
    },
    {
      id: 'gen', color: '#f3c35a', nick: 'The "none · how much · of" case',
      root: 'roditi', rootEn: 'to give birth: where things come from, what they belong to',
      qEn: 'of whom? of what? and who or what is NOT there',
      tip: '<b>Rodilnik</b> = <b>NO · HOW MUCH · OF</b>: ne / ni / brez, numbers 5+, veliko / malo / koliko, and iz / od / do.',
      core: 'It has three big jobs: <b>NOTHING</b> (negation, something missing), <b>HOW MUCH</b> (quantities) and <b>OF / FROM</b> (belonging, origin).',
      when: [
        ['<b>Negation</b>: the object of a verb with <b>ne</b> changes from tožilnik to rodilnik', 'Imam <b>kavo</b> → Nimam <em>kave</em>. Vidim <b>avto</b> → Ne vidim <em>avta</em>.'],
        ['<b>"There is no …"</b> = <b>ni</b> + rodilnik', 'Ni <em>mleka</em>. Danes ni <em>Ane</em>. Ni <em>časa</em>.'],
        ['<b>Quantities</b>: veliko, malo, koliko, dovolj, preveč, nekaj · liter, kilogram, kos, skodelica', 'veliko <em>ljudi</em> · malo <em>časa</em> · liter <em>mleka</em> · skodelica <em>kave</em>'],
        ['<b>Numbers 5 and up</b> → rodilnik množine', 'pet <em>evrov</em> · deset <em>minut</em> · dvajset <em>let</em>'],
        ['<b>Belonging ("of")</b>, after the noun', 'avto <em>mojega brata</em> · center <em>mesta</em> · konec <em>filma</em>'],
        ['<b>Dates</b>', 'prvega <em>maja</em> · petnajstega <em>avgusta</em>'],
        ['Some verbs: <b>bati se, spomniti se, veseliti se, učiti se, udeležiti se</b>', 'Bojim se <em>psa</em>. Veselim se <em>vikenda</em>. Učim se <em>slovenščine</em>.']
      ],
      preps: 'brez · do · iz · od · z/s (off, down from) · blizu · zraven · poleg · mimo · okoli · sredi · zaradi · namesto',
      prepEx: 'brez <em>sladkorja</em> · do <em>centra</em> · iz <em>Ljubljane</em> · s <em>pošte</em> · od <em>mame</em> · blizu <em>postaje</em> · zaradi <em>dežja</em>',
      ends: 'Singular: f. -a → <b>-e</b> (mame), m. and n. → <b>-a</b> (brata, mesta). Plural: m. <b>-ov / -ev</b> (bratov), f. and n. often have <b>no ending</b> (pet kav, pet piv).',
      trick: 'Think "<b>NO · HOW MUCH · OF</b>". When you see <b>ne / ni / brez</b>, a <b>number 5+</b> or <b>veliko / malo / koliko</b>, use rodilnik.<br><b>Od kod?</b> (where from?) is always rodilnik: <b>iz</b> šole · <b>s</b> pošte · <b>od</b> mame.',
      mistakes: [
        ['Nimam čas.', 'Nimam časa.', 'negation changes the object to rodilnik'],
        ['pet kave', 'pet kav', '5+ takes rodilnik množine'],
        ['Ni mleko.', 'Ni mleka.', '"there is no …" takes rodilnik']
      ]
    },
    {
      id: 'dat', color: '#7dff6a', nick: 'The receiver case',
      root: 'dati', rootEn: 'to give: the one who receives',
      qEn: 'to whom? to what?',
      tip: '<b>Dajalnik</b> comes from <i>dati</i> (to give): the <b>receiver</b> ("to whom?"). Going <b>to a person</b> = k / h + dajalnik.',
      core: 'The <b>receiver</b>: the person who gets something, is told something, gets help or feels something.',
      when: [
        ['Giving, telling, showing: <b>dati, podariti, poslati, reči, povedati, pokazati, pisati, kupiti</b> (komu?)', 'Dam <em>mami</em> rože. Povej <em>bratu</em>! Napisal sem <em>šefu</em>.'],
        ['Helping and trusting: <b>pomagati, verjeti, zaupati, svetovati, odgovoriti, čestitati</b>', 'Pomagam <em>sosedu</em>. Verjamem <em>prijateljici</em>.'],
        ['How someone feels: <b>všeč, mraz, vroče, žal, slabo, dolgčas</b> + je', 'Film je všeč <em>Ani</em>. <em>Otroku</em> je mraz.'],
        ['Going <b>to a person</b>: <b>k / h</b> + dajalnik', 'Grem <em>k zdravniku</em>. Grem <em>h kolegu</em>. Pridi k nam!'],
        ['<b>proti</b> (towards, against), <b>kljub</b> (despite), <b>nasproti</b> (opposite)', 'proti <em>morju</em> · kljub <em>dežju</em>']
      ],
      preps: 'k/h · proti · kljub · nasproti',
      prepEx: 'k <em>mami</em> · h <em>kolegu</em> · proti <em>centru</em> · kljub <em>dežju</em>',
      ends: 'Singular: m. and n. <b>-u</b> (bratu, mestu), f. <b>-i</b> (mami). Plural: <b>-om / -em</b> (bratom, mestom), f. <b>-am</b> (mamam).',
      trick: 'Ask "<b>to whom?</b>" If the action goes <b>to a person</b>, it is dajalnik.<br>To a <b>place</b> = v / na + tožilnik, to a <b>person</b> = k / h + dajalnik: grem <b>v trgovino</b> · grem <b>k mami</b>.',
      mistakes: [
        ['Grem k mama.', 'Grem k mami.', 'k / h always takes dajalnik'],
        ['Dam mama darilo.', 'Dam mami darilo.', 'dati komu? → dajalnik'],
        ['Pomagam soseda.', 'Pomagam sosedu.', 'pomagati komu? → dajalnik']
      ]
    },
    {
      id: 'acc', color: '#ff4fd8', nick: 'The target case',
      root: 'tožiti', rootEn: 'to accuse: the target the action hits',
      qEn: 'whom? what? (do you see / have / want) and kam? (where to?)',
      tip: '<b>Tožilnik</b> = the <b>target</b>: what you see / have / want, plus <b>kam?</b> (movement) with v / na.',
      core: 'The <b>direct object</b>: what the action is done to. Also the <b>direction</b> (kam?) after v / na and other prepositions.',
      when: [
        ['<b>Direct object</b>: imeti, videti, kupiti, piti, jesti, rabiti, potrebovati, poznati, imeti rad, čakati, obiskati …', 'Pijem <em>kavo</em>. Vidim <em>brata</em>. Rabim <em>pomoč</em>.'],
        ['<b>Direction</b> (kam?) with <b>v / na</b>', 'Grem <em>v trgovino</em>. Gremo <em>na morje</em>.'],
        ['<b>za</b> = for', 'Hvala <em>za pomoč</em>. Darilo <em>za mamo</em>. <em>Za eno uro</em>.'],
        ['<b>čez</b> (across, in [time]), <b>skozi</b> (through)', 'čez <em>cesto</em> · čez <em>en teden</em> · skozi <em>okno</em>'],
        ['<b>po</b> = to go and get', 'Grem <em>po kruh</em>. Pridem po tebe.'],
        ['<b>How long / how often</b>, with no preposition', 'Ves <em>dan</em> delam. Vsak <em>teden</em> grem na trening.'],
        ['<b>Moving</b> under / behind / in front of … (kam?)', 'Pes gre <em>pod stol</em>. Postavi avto <em>pred blok</em>.']
      ],
      preps: 'v · na (kam?) · za (for) · čez · skozi · po (to get) · pred / za / nad / pod / med (with movement)',
      prepEx: 'v <em>šolo</em> · na <em>morje</em> · za <em>mamo</em> · čez <em>most</em> · po <em>kruh</em>',
      ends: 'f. -a → <b>-o</b> (kavo). Masc. <b>alive</b> → <b>-a</b> (brata, psa), masc. <b>thing</b> = no change (avto, stol). Neuter never changes (mesto). Plural: m. and f. <b>-e</b> (brate, mame), n. <b>-a</b>.',
      trick: 'Put the verb in the question: "<b>Kaj</b> piješ? <em>Kavo</em>." · "<b>Koga</b> vidiš? <em>Brata</em>."<br><b>Alive or not?</b> A masculine person or animal looks like rodilnik (vidim <b>brata</b>), a masculine thing looks like imenovalnik (vidim <b>avto</b>).<br>Then add <b>ne</b> and it switches to rodilnik: ne vidim <b>avta</b>.',
      mistakes: [
        ['Vidim prijatelj.', 'Vidim prijatelja.', 'a living masculine noun takes -a'],
        ['Grem v službi.', 'Grem v službo.', 'grem = movement → kam? → tožilnik'],
        ['Imam kava.', 'Imam kavo.', 'direct object → tožilnik']
      ]
    },
    {
      id: 'loc', color: '#ffb35a', nick: 'The place case',
      root: 'mesto', rootEn: 'place: where something is',
      qEn: 'about whom/what? at whose place? where? (kje?)',
      tip: '<b>Mestnik</b> comes from <i>mesto</i> (place): ALWAYS after <b>v · na · o · pri · po</b>. Use it for <b>kje?</b> (no movement), not kam?',
      core: 'It is <b>always</b> used with a preposition. Mostly for <b>where something IS</b> (kje?) and <b>what we talk about</b> (o).',
      when: [
        ['<b>Location (kje?)</b> with <b>v / na</b>: biti, živeti, delati, stati, sedeti …', 'Sem <em>v službi</em>. Smo <em>na morju</em>. Živim <em>v Ljubljani</em>.'],
        ['<b>o</b> = about', 'Govoriva <em>o filmu</em>. Knjiga <em>o Sloveniji</em>.'],
        ['<b>pri</b> = at someone\'s place, by, at', 'Sem <em>pri mami</em>. <em>Pri zdravniku</em>. Miza <em>pri oknu</em>.'],
        ['<b>po</b> = after, around, by (phone, mail)', '<em>po službi</em> · hodim <em>po mestu</em> · <em>po telefonu</em>']
      ],
      preps: 'v · na (kje?) · o · pri · po',
      prepEx: 'v <em>hiši</em> · na <em>pošti</em> · o <em>filmu</em> · pri <em>mami</em> · po <em>kosilu</em>',
      ends: 'Singular: m. and n. <b>-u</b> (v hotelu, v mestu), f. <b>-i</b> (v hiši). Plural: <b>-ih</b> (v hotelih), f. <b>-ah</b> (v hišah). The singular looks just like dajalnik. Only the preposition tells them apart.',
      trick: 'Mestnik never stands alone. It ALWAYS comes after one of 5 little words: <b>v · na · o · pri · po</b>. Say them as one word: "<b>vnaopripo</b>". No preposition means it is NOT mestnik.<br><b>kje?</b> (no movement: sem, živim, delam) → mestnik · <b>kam?</b> (movement: grem, peljem) → tožilnik.',
      mistakes: [
        ['Sem v trgovino.', 'Sem v trgovini.', 'sem = no movement → kje? → mestnik'],
        ['Govoriva o film.', 'Govoriva o filmu.', 'o + mestnik'],
        ['Sem pri zdravnik.', 'Sem pri zdravniku.', 'pri + mestnik']
      ]
    },
    {
      id: 'ins', color: '#a98bff', nick: 'The "with" case',
      root: 'orodje', rootEn: 'tool: with what?',
      qEn: 'with whom? with what? (by what?)',
      tip: '<b>Orodnik</b> comes from <i>orodje</i> (tool): <b>with</b> whom or what (z / s), and <b>position</b>: pred · za · nad · pod · med.',
      core: 'Company and tools: <b>with</b> someone or something. Also <b>position</b>: in front of, behind, above, under, between.',
      when: [
        ['<b>z / s = with</b> (together)', 'Grem <em>z mamo</em>. Kava <em>z mlekom</em>. Pica <em>s sirom</em>.'],
        ['<b>Tool or transport</b>: with what? by what?', 'Pišem <em>s svinčnikom</em>. Grem <em>z avtom</em> / <em>z vlakom</em>.'],
        ['<b>Position (kje?)</b>: pred, za, nad, pod, med', 'Čakam <em>pred kinom</em>. Pes spi <em>pod stolom</em>. Parkirišče je <em>za hišo</em>.'],
        ['<b>Time</b>: pred = ago / before, med = during', '<em>pred enim tednom</em> · <em>pred kosilom</em> · <em>med tednom</em>']
      ],
      preps: 'z/s · pred · za · nad · pod · med (kje?)',
      prepEx: 'z <em>bratom</em> · s <em>kolesom</em> · pred <em>hišo</em> · pod <em>mostom</em> · med <em>prijatelji</em>',
      ends: 'Singular: m. and n. <b>-om / -em</b> (z bratom, s ključem), f. <b>-o</b> (z mamo, same as tožilnik!), f. ending in a consonant <b>-jo</b> (s stvarjo). Plural: <b>-i</b> (z brati), f. <b>-ami</b> (z mamami).',
      trick: '<i>Orodje</i> = tool, so think <b>WITH</b>: s čim? z orodjem!<br>The 5 position words <b>pred · za · nad · pod · med</b>: <b>standing still</b> (kje?) → orodnik: pes je <b>pod stolom</b> · <b>moving there</b> (kam?) → tožilnik: pes gre <b>pod stol</b>.',
      mistakes: [
        ['Grem z mama.', 'Grem z mamo.', 'z / s = with → orodnik'],
        ['Kava z mleko.', 'Kava z mlekom.', 'z / s = with → orodnik'],
        ['Pes je pod stol.', 'Pes je pod stolom.', 'je = no movement → orodnik']
      ]
    }
  ],

  // "Kateri sklon?" step by step: ask these in order
  steps: [
    ['🧭', 'Is there a <b>preposition</b> in front of the noun?', 'The <b>preposition decides</b>. Look it up in the cheat sheet below. For the two-way ones, ask <b>kje?</b> (no movement) or <b>kam?</b> (movement).', null],
    ['👤', 'No preposition. Does the noun <b>do</b> the action, or is the sentence <b>about</b> it (also after <i>to je</i>)?', '<em>Mama</em> kuha. To je <em>Marko</em>. Všeč mi je <em>kava</em>.', 'nom'],
    ['🎯', 'Is it what the verb is <b>done to</b> (what do you see, have, buy …)?', 'Pijem <em>kavo</em>. Vidim <em>brata</em>. <b>But</b> if the verb has <b>ne</b> → rodilnik: Ne pijem <em>kave</em>.', 'acc'],
    ['🎁', 'Does it <b>receive</b> something, get help, or <b>feel</b> something? (to whom?)', 'Dam <em>mami</em> darilo. Pomagam <em>sosedu</em>. <em>Ani</em> je mraz.', 'dat'],
    ['📦', 'Is there a <b>number 5+</b>, <b>veliko / malo / koliko</b>, or does it mean "<b>of</b>"?', 'pet <em>evrov</em> · veliko <em>ljudi</em> · center <em>mesta</em>', 'gen']
  ],

  // Prepositions that take two different cases
  twoWay: [
    ['v · na', 'mestnik: <em>v šoli</em> · <em>na morju</em>', 'tožilnik: <em>v šolo</em> · <em>na morje</em>'],
    ['pred · za · nad · pod · med', 'orodnik: <em>pred blokom</em> · <em>pod stolom</em>', 'tožilnik: <em>pred blok</em> · <em>pod stol</em>']
  ],
  // Prepositions whose case depends on the MEANING
  meaning: [
    ['z / s', 'with → orodnik: <em>z mamo</em>', 'off, from → rodilnik: <em>s police</em> · <em>z morja</em>'],
    ['po', 'after, around → mestnik: <em>po službi</em> · <em>po mestu</em>', 'to go and get → tožilnik: <em>po kruh</em>'],
    ['za', 'behind (kje?) → orodnik: <em>za blokom</em>', 'for → tožilnik: <em>za mamo</em> · <em>za eno uro</em>']
  ],

  // Two nouns through all 6 cases: learn these by heart and every other noun follows a pattern
  chant: [
    ['To je', 'mama', 'brat'],
    ['brez', 'mame', 'brata'],
    ['k', 'mami', 'bratu'],
    ['Vidim', 'mamo', 'brata'],
    ['o', 'mami', 'bratu'],
    ['z', 'mamo', 'bratom']
  ],

  // Forms that look the same, so don't panic
  twins: [
    ['dajalnik = mestnik (singular)', 'k <em>mami</em> · o <em>mami</em> · k <em>bratu</em> · o <em>bratu</em>'],
    ['tožilnik = orodnik (feminine -a, singular)', 'vidim <em>mamo</em> · z <em>mamo</em>'],
    ['tožilnik = rodilnik (living masculine)', 'vidim <em>brata</em> · brez <em>brata</em>'],
    ['tožilnik = imenovalnik (things, neuter)', 'to je <em>avto</em> · vidim <em>avto</em> · <em>mesto</em> / vidim <em>mesto</em>']
  ]
};
