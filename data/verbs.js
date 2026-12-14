/* ==========================================================================
   VERBS for the "Časi" (tenses) mode.
   V(infinitive, english, present 1st sg, past participle masc., level, [sentence endings], {extras})

   The engine generates all forms by rule:
     present  : delam → delaš, dela, delava, delata, delamo, delate, delajo
     past     : sem/si/je/… + delal / delala / delalo / delali / delale
     future   : bom/boš/bo/… + participle
   Extras for irregular verbs:
     lf   : feminine participle when it isn't just +a   (šel → šla)
     pf   : the full present tense (9 forms: jaz, ti, on, midva, vidva, onadva, mi, vi, oni)
     p3   : 3rd person plural override (gredo)
     refl : reflexive verb, adds "se" (učiti se)
     fut1 : only for "biti" (future = bom, not "bom bil")
   The sentence endings ("o") follow the verb: "Včeraj ___ kavo." Make them fit all 3 tenses.
   ========================================================================== */
(function () {
  const V = (inf, en, pres, l, lvl, o, x = {}) => Object.assign({ inf, en, pres, l, lvl, o }, x);
  SQ.addVerbs([
    V("biti", "to be", "sem", "bil", "A1", ["doma", "v službi", "na morju", "v Ljubljani"], { pf: ["sem", "si", "je", "sva", "sta", "sta", "smo", "ste", "so"], fut1: true }),
    V("imeti", "to have", "imam", "imel", "A1", ["čas", "veliko dela", "sestanek", "goste"]),
    V("delati", "to work / do", "delam", "delal", "A1", ["doma", "v pisarni", "do petih"]),
    V("govoriti", "to speak", "govorim", "govoril", "A1", ["slovensko", "po telefonu", "z mamo"]),
    V("piti", "to drink", "pijem", "pil", "A1", ["kavo", "vodo", "čaj"]),
    V("jesti", "to eat", "jem", "jedel", "A1", ["kosilo", "pico", "sadje"], { lf: "jedla", pf: ["jem", "ješ", "je", "jeva", "jesta", "jesta", "jemo", "jeste", "jedo"] }),
    V("iti", "to go", "grem", "šel", "A1", ["v trgovino", "domov", "na sprehod"], { lf: "šla", p3: "gredo" }),
    V("priti", "to come", "pridem", "prišel", "A1", ["domov", "v službo", "na zabavo"], { lf: "prišla" }),
    V("živeti", "to live", "živim", "živel", "A1", ["v Ljubljani", "v stanovanju", "blizu centra"]),
    V("vedeti", "to know (a fact)", "vem", "vedel", "A1", ["odgovor", "vse"], { pf: ["vem", "veš", "ve", "veva", "vesta", "vesta", "vemo", "veste", "vedo"] }),
    V("znati", "to know how", "znam", "znal", "A1", ["plavati", "kuhati", "slovensko"]),
    V("hoteti", "to want", "hočem", "hotel", "A1", ["kavo", "domov"]),
    V("morati", "to have to", "moram", "moral", "A1", ["delati", "v trgovino", "zgodaj vstati"]),
    V("kupiti", "to buy", "kupim", "kupil", "A1", ["kruh", "nov telefon", "darilo"]),
    V("kuhati", "to cook", "kuham", "kuhal", "A1", ["večerjo", "juho", "kosilo"]),
    V("brati", "to read", "berem", "bral", "A1", ["knjigo", "novice", "sporočilo"]),
    V("pisati", "to write", "pišem", "pisal", "A1", ["sporočilo", "e-mail", "pismo"]),
    V("gledati", "to watch", "gledam", "gledal", "A1", ["film", "televizijo", "tekmo"]),
    V("poslušati", "to listen", "poslušam", "poslušal", "A1", ["glasbo", "podkast", "radio"]),
    V("spati", "to sleep", "spim", "spal", "A1", ["dolgo", "do desetih", "na kavču"]),
    V("igrati", "to play", "igram", "igral", "A1", ["nogomet", "igrice", "kitaro"]),
    V("plačati", "to pay", "plačam", "plačal", "A1", ["račun", "s kartico", "najemnino"]),
    V("čakati", "to wait", "čakam", "čakal", "A1", ["na avtobus", "prijatelja", "v vrsti"]),
    V("videti", "to see", "vidim", "videl", "A1", ["prijatelje", "film", "morje"]),
    V("razumeti", "to understand", "razumem", "razumel", "A1", ["vse", "navodila", "šalo"]),
    V("potrebovati", "to need", "potrebujem", "potreboval", "A1", ["pomoč", "nov telefon", "počitek"]),
    V("plavati", "to swim", "plavam", "plaval", "A1", ["v morju", "v bazenu"]),
    V("učiti", "to learn / study", "učim", "učil", "A1", ["slovenščino", "za izpit", "nove besede"], { refl: true }),

    V("želeti", "to wish / want", "želim", "želel", "A2", ["kavo", "nov avto"]),
    V("poznati", "to know (sb / sth)", "poznam", "poznal", "A2", ["soseda", "Ljubljano", "to pesem"]),
    V("vprašati", "to ask", "vprašam", "vprašal", "A2", ["natakarja", "soseda", "za pot"]),
    V("odgovoriti", "to answer", "odgovorim", "odgovoril", "A2", ["na sporočilo", "na vprašanje"]),
    V("potovati", "to travel", "potujem", "potoval", "A2", ["v Italijo", "z vlakom", "po Sloveniji"]),
    V("teči", "to run", "tečem", "tekel", "A2", ["ob reki", "v parku", "pet kilometrov"], { lf: "tekla" }),
    V("vstati", "to get up", "vstanem", "vstal", "A2", ["zgodaj", "ob sedmih"]),
    V("dobiti", "to get / receive", "dobim", "dobil", "A2", ["plačo", "paket", "darilo"]),
    V("dati", "to give", "dam", "dal", "A2", ["napitnino", "darilo"], { pf: ["dam", "daš", "da", "dava", "dasta", "dasta", "damo", "daste", "dajo"] }),
    V("vzeti", "to take", "vzamem", "vzel", "A2", ["dežnik", "taksi", "dopust"]),
    V("slišati", "to hear", "slišim", "slišal", "A2", ["novico", "glasbo", "hrup"]),
    V("misliti", "to think", "mislim", "mislil", "A2", ["na dopust", "nate"]),
    V("poklicati", "to call", "pokličem", "poklical", "A2", ["mamo", "zdravnika", "taksi"]),
    V("obiskati", "to visit", "obiščem", "obiskal", "A2", ["babico", "prijatelje", "Bled"]),
    V("sedeti", "to sit", "sedim", "sedel", "A2", ["v kavarni", "na terasi"]),
    V("stati", "to stand", "stojim", "stal", "A2", ["v vrsti", "na postaji"]),
    V("voziti", "to drive / ride", "vozim", "vozil", "A2", ["avto", "kolo", "v službo"]),
    V("pomagati", "to help", "pomagam", "pomagal", "A2", ["sosedu", "prijatelju", "mami"]),
    V("začeti", "to begin", "začnem", "začel", "A2", ["novo službo", "tečaj"]),
    V("končati", "to finish", "končam", "končal", "A2", ["projekt", "delo", "tečaj"]),
    V("odpreti", "to open", "odprem", "odprl", "A2", ["okno", "vrata", "trgovino"]),
    V("zapreti", "to close", "zaprem", "zaprl", "A2", ["vrata", "okno"]),
    V("pospraviti", "to tidy up", "pospravim", "pospravil", "A2", ["stanovanje", "sobo"]),
    V("oprati", "to wash (clothes)", "operem", "opral", "A2", ["perilo", "majico"]),
    V("srečati", "to meet (bump into)", "srečam", "srečal", "A2", ["soseda", "staro prijateljico"]),
    V("pozabiti", "to forget", "pozabim", "pozabil", "A2", ["ključe", "geslo"]),
    V("iskati", "to look for", "iščem", "iskal", "A2", ["ključe", "novo stanovanje", "službo"]),
    V("najti", "to find", "najdem", "našel", "A2", ["ključe", "dobro restavracijo"], { lf: "našla" }),
    V("nesti", "to carry", "nesem", "nesel", "A2", ["torbo", "vrečke"], { lf: "nesla" }),
    V("zajtrkovati", "to have breakfast", "zajtrkujem", "zajtrkoval", "A2", ["doma", "na hitro"]),
    V("kositi", "to have lunch", "kosim", "kosil", "A2", ["v menzi", "doma"]),
    V("večerjati", "to have dinner", "večerjam", "večerjal", "A2", ["z družino", "zunaj"]),
    V("nakupovati", "to go shopping", "nakupujem", "nakupoval", "A2", ["v centru", "na tržnici"]),
    V("hoditi", "to walk / go (regularly)", "hodim", "hodil", "A2", ["v službo peš", "v fitnes", "v hribe"]),
    V("naročiti", "to order", "naročim", "naročil", "A2", ["pico", "kavo", "taksi"]),
    V("poslati", "to send", "pošljem", "poslal", "A2", ["sporočilo", "paket"]),
    V("počivati", "to rest", "počivam", "počival", "A2", ["doma", "na kavču"]),
    V("študirati", "to study (at uni)", "študiram", "študiral", "A2", ["v Ljubljani", "ekonomijo"]),
    V("zamujati", "to be late", "zamujam", "zamujal", "A2", ["v službo", "na sestanek"]),

    V("prodati", "to sell", "prodam", "prodal", "B1", ["avto", "staro kolo"], { pf: ["prodam", "prodaš", "proda", "prodava", "prodasta", "prodasta", "prodamo", "prodaste", "prodajo"] }),
    V("reči", "to say", "rečem", "rekel", "B1", ["zdravo", "nekaj"], { lf: "rekla" }),
    V("povedati", "to tell", "povem", "povedal", "B1", ["zgodbo", "resnico"], { pf: ["povem", "poveš", "pove", "poveva", "povesta", "povesta", "povemo", "poveste", "povedo"] }),
    V("zaslužiti", "to earn", "zaslužim", "zaslužil", "B1", ["denar", "veliko"]),
    V("stanovati", "to reside", "stanujem", "stanoval", "B1", ["v Mariboru", "pri starših"]),
    V("spoznati", "to get to know", "spoznam", "spoznal", "B1", ["nove ljudi", "sosede"]),
    V("rezervirati", "to book", "rezerviram", "rezerviral", "B1", ["mizo", "sobo", "let"]),
    V("pripraviti", "to prepare", "pripravim", "pripravil", "B1", ["večerjo", "predstavitev"]),
    V("leteti", "to fly", "letim", "letel", "B1", ["v London", "z letalom"]),
    V("peti", "to sing", "pojem", "pel", "B1", ["pesem", "pod tušem"]),
    V("plesati", "to dance", "plešem", "plesal", "B1", ["salso", "na zabavi"]),
    V("upati", "to hope", "upam", "upal", "B1", ["na sonce", "na najboljše"]),
    V("trenirati", "to train", "treniram", "treniral", "B1", ["v fitnesu", "košarko"]),

    // reflexive verbs ("se")
    V("vrniti", "to come back", "vrnem", "vrnil", "B1", ["domov", "iz službe"], { refl: true }),
    V("zbuditi", "to wake up", "zbudim", "zbudil", "B1", ["zgodaj", "ob šestih"], { refl: true }),
    V("umiti", "to wash (oneself)", "umijem", "umil", "B1", ["zjutraj", "pred spanjem"], { refl: true }),
    V("obleči", "to get dressed", "oblečem", "oblekel", "B1", ["hitro", "toplo"], { refl: true, lf: "oblekla" }),
    V("tuširati", "to shower", "tuširam", "tuširal", "B1", ["zjutraj", "po treningu"], { refl: true }),
    V("zabavati", "to have fun", "zabavam", "zabaval", "B1", ["na zabavi", "s prijatelji"], { refl: true }),
    V("smejati", "to laugh", "smejem", "smejal", "B1", ["šali", "na glas"], { refl: true }),
    V("veseliti", "to look forward to", "veselim", "veselil", "B1", ["vikenda", "dopusta"], { refl: true }),
    V("dobiti", "to meet up", "dobim", "dobil", "B1", ["s prijatelji", "pred kinom"], { refl: true }),
    V("pogovarjati", "to chat / talk", "pogovarjam", "pogovarjal", "B1", ["s sosedom", "po telefonu"], { refl: true }),
    V("odločiti", "to decide", "odločim", "odločil", "B2", ["za novo službo", "hitro"], { refl: true }),
    V("navaditi", "to get used to", "navadim", "navadil", "B2", ["na novo mesto", "na mraz"], { refl: true }),
    V("ukvarjati", "to be into / engaged in", "ukvarjam", "ukvarjal", "B2", ["s športom", "z glasbo"], { refl: true })
  ]);
})();
