/* ==========================================================================
   NOUNS for the "Skloni" (cases) mode.
   N(slovensko, english, gender m/f/n, [tags], level, {extras})

   Tags decide which sentence templates (case_templates.js) a noun can appear in:
     person, animal, food, drink, thing, vehicle, place, building, town, nature, event,
     surface (na mizi), container (v torbi), addon (čaj z ___), filling (pica s ___)
   Extras:
     anim   : masculine animate (accusative = genitive: vidim brata)
     stem   : changed stem (pes → psa: stem "ps"; natakar → natakarja: stem "natakarj")
     genPl  : irregular genitive plural (sestra → sester)
     sgO/plO: override single forms [nom, gen, dat, acc, loc, ins] (null = keep the generated one)
     pp     : "v" or "na" (v trgovini / na pošti), used for kje? kam? od kod?
     noPl   : no plural drills (mass nouns, cities)
     enPl   : English plural when it isn't just +s
   ========================================================================== */
(function () {
  const N = (sl, en, g, tags, lvl, x = {}) => Object.assign({ sl, en, g, tags, lvl }, x);
  SQ.addNouns([
    // ---- people ----
    N("mama", "mom", "f", ["person"], "A1"),
    N("oče", "father", "m", ["person"], "A1", { anim: true, stem: "očet", plO: ["očetje"] }),
    N("brat", "brother", "m", ["person"], "A1", { anim: true, plO: ["bratje"] }),
    N("sestra", "sister", "f", ["person"], "A1", { genPl: "sester" }),
    N("prijatelj", "friend", "m", ["person"], "A1", { anim: true }),
    N("prijateljica", "friend (f)", "f", ["person"], "A1"),
    N("sosed", "neighbour", "m", ["person"], "A1", { anim: true, plO: ["sosedje / sosedi"] }),
    N("soseda", "neighbour (f)", "f", ["person"], "A1"),
    N("babica", "grandma", "f", ["person"], "A1"),
    N("dedek", "grandpa", "m", ["person"], "A1", { anim: true, stem: "dedk" }),
    N("otrok", "child", "m", ["person"], "A1", { anim: true, plO: ["otroci", "otrok", null, null, "otrocih", null], enPl: "children" }),
    N("zdravnik", "doctor", "m", ["person"], "A2", { anim: true }),
    N("zdravnica", "doctor (f)", "f", ["person"], "A2"),
    N("učitelj", "teacher", "m", ["person"], "A2", { anim: true }),
    N("učiteljica", "teacher (f)", "f", ["person"], "A2"),
    N("šef", "boss", "m", ["person"], "A2", { anim: true }),
    N("sodelavec", "coworker", "m", ["person"], "A2", { anim: true, stem: "sodelavc" }),
    N("sodelavka", "coworker (f)", "f", ["person"], "A2"),
    N("natakar", "waiter", "m", ["person"], "A2", { anim: true, stem: "natakarj" }),
    N("fant", "boyfriend / boy", "m", ["person"], "A2", { anim: true, plO: ["fantje"] }),
    N("punca", "girlfriend / girl", "f", ["person"], "A2"),
    N("sin", "son", "m", ["person"], "A2", { anim: true, plO: ["sinovi", "sinov", "sinovom", "sinove", "sinovih", "sinovi"] }),
    N("hčerka", "daughter", "f", ["person"], "A2"),
    N("mož", "husband", "m", ["person"], "B1", { anim: true, plO: ["možje", "mož", "možem", "može", "možeh", "možmi"] }),
    N("žena", "wife", "f", ["person"], "A2"),
    N("teta", "aunt", "f", ["person"], "A2"),
    N("stric", "uncle", "m", ["person"], "A2", { anim: true }),

    // ---- animals ----
    N("pes", "dog", "m", ["animal"], "A1", { anim: true, stem: "ps" }),
    N("mačka", "cat", "f", ["animal"], "A1"),
    N("konj", "horse", "m", ["animal"], "A2", { anim: true, plO: [null, "konj"] }),
    N("ptič", "bird", "m", ["animal"], "A2", { anim: true }),
    N("krava", "cow", "f", ["animal"], "A2"),

    // ---- food & drink ----
    N("kava", "coffee", "f", ["drink"], "A1", { noPl: true }),
    N("čaj", "tea", "m", ["drink"], "A1", { noPl: true }),
    N("voda", "water", "f", ["drink"], "A1", { noPl: true }),
    N("mleko", "milk", "n", ["drink", "addon"], "A1", { noPl: true }),
    N("pivo", "beer", "n", ["drink"], "A1"),
    N("vino", "wine", "n", ["drink"], "A1"),
    N("sok", "juice", "m", ["drink"], "A1"),
    N("kruh", "bread", "m", ["food"], "A1", { noPl: true }),
    N("sir", "cheese", "m", ["food", "filling"], "A1", { noPl: true }),
    N("šunka", "ham", "f", ["food", "filling"], "A1", { noPl: true }),
    N("salama", "salami", "f", ["food", "filling"], "A2", { noPl: true }),
    N("sladkor", "sugar", "m", ["food", "addon"], "A1", { stem: "sladkorj", noPl: true }),
    N("med", "honey", "m", ["food", "addon"], "A2", { noPl: true }),
    N("limona", "lemon", "f", ["food", "addon"], "A2"),
    N("jabolko", "apple", "n", ["food"], "A1"),
    N("banana", "banana", "f", ["food"], "A1"),
    N("pica", "pizza", "f", ["food"], "A1"),
    N("juha", "soup", "f", ["food"], "A1", { noPl: true }),
    N("solata", "salad", "f", ["food"], "A1"),
    N("jajce", "egg", "n", ["food", "filling"], "A1"),
    N("meso", "meat", "n", ["food"], "A1", { noPl: true }),
    N("riž", "rice", "m", ["food"], "A2", { noPl: true }),
    N("torta", "cake", "f", ["food"], "A2"),
    N("sendvič", "sandwich", "m", ["food"], "A2"),
    N("krompir", "potato", "m", ["food"], "A2", { stem: "krompirj", noPl: true }),
    N("paradižnik", "tomato", "m", ["food", "filling"], "A2", { enPl: "tomatoes" }),
    N("čokolada", "chocolate", "f", ["food"], "A2"),

    // ---- things ----
    N("telefon", "phone", "m", ["thing"], "A1"),
    N("ključ", "key", "m", ["thing"], "A1"),
    N("denarnica", "wallet", "f", ["thing", "container"], "A1"),
    N("torba", "bag", "f", ["thing", "container"], "A1"),
    N("računalnik", "computer", "m", ["thing"], "A1"),
    N("knjiga", "book", "f", ["thing"], "A1"),
    N("miza", "table", "f", ["thing", "surface"], "A1"),
    N("stol", "chair", "m", ["thing", "surface"], "A1"),
    N("postelja", "bed", "f", ["thing", "surface"], "A1", { genPl: "postelj" }),
    N("polica", "shelf", "f", ["surface"], "A2", { enPl: "shelves" }),
    N("dežnik", "umbrella", "m", ["thing"], "A2"),
    N("denar", "money", "m", ["thing"], "A1", { stem: "denarj", noPl: true }),
    N("okno", "window", "n", ["thing"], "A2", { genPl: "oken" }),
    N("darilo", "present", "n", ["thing"], "A2"),
    N("račun", "bill", "m", ["thing"], "A2"),
    N("kozarec", "glass", "m", ["thing"], "A2", { stem: "kozarc", enPl: "glasses" }),
    N("zvezek", "notebook", "m", ["thing"], "A2", { stem: "zvezk" }),
    N("vrečka", "bag (plastic)", "f", ["thing", "container"], "A2"),
    N("žep", "pocket", "m", ["container"], "A2"),
    N("nahrbtnik", "backpack", "m", ["thing", "container"], "A2"),
    N("predal", "drawer", "m", ["container"], "B1"),

    // ---- vehicles ----
    N("avto", "car", "m", ["vehicle"], "A1"),
    N("avtobus", "bus", "m", ["vehicle"], "A1", { enPl: "buses" }),
    N("vlak", "train", "m", ["vehicle"], "A1"),
    N("kolo", "bike", "n", ["vehicle"], "A2", { stem: "koles" }),
    N("letalo", "plane", "n", ["vehicle"], "A2"),
    N("taksi", "taxi", "m", ["vehicle"], "A2", { stem: "taksij" }),
    N("motor", "motorbike", "m", ["vehicle"], "B1"),

    // ---- places ----
    N("hiša", "house", "f", ["place", "building"], "A1", { pp: "v" }),
    N("stanovanje", "apartment", "n", ["place"], "A1", { pp: "v" }),
    N("šola", "school", "f", ["place", "building", "event"], "A1", { pp: "v" }),
    N("trgovina", "shop", "f", ["place", "building"], "A1", { pp: "v" }),
    N("banka", "bank", "f", ["place", "building"], "A1", { pp: "v" }),
    N("pošta", "post office", "f", ["place", "building"], "A1", { pp: "na" }),
    N("lekarna", "pharmacy", "f", ["place", "building"], "A2", { pp: "v", enPl: "pharmacies" }),
    N("bolnišnica", "hospital", "f", ["place", "building"], "A2", { pp: "v" }),
    N("kino", "cinema", "m", ["place", "building"], "A1", { pp: "v" }),
    N("gledališče", "theatre", "n", ["place", "building"], "A2", { pp: "v" }),
    N("restavracija", "restaurant", "f", ["place", "building"], "A1", { pp: "v" }),
    N("kavarna", "café", "f", ["place", "building"], "A1", { pp: "v" }),
    N("park", "park", "m", ["place", "nature"], "A1", { pp: "v" }),
    N("morje", "sea", "n", ["place", "nature"], "A1", { pp: "na", genPl: "morij" }),
    N("hrib", "hill", "m", ["place", "nature"], "A2", { pp: "na" }),
    N("gora", "mountain", "f", ["place", "nature"], "A2", { pp: "na" }),
    N("plaža", "beach", "f", ["place", "nature"], "A2", { pp: "na", enPl: "beaches" }),
    N("postaja", "station", "f", ["place", "building"], "A2", { pp: "na" }),
    N("letališče", "airport", "n", ["place", "building"], "A2", { pp: "na" }),
    N("mesto", "city", "n", ["place", "town"], "A1", { pp: "v", enPl: "cities" }),
    N("vas", "village", "f", ["place", "town"], "A2", { pp: "v" }),
    N("center", "centre", "m", ["place", "town"], "A1", { pp: "v", stem: "centr" }),
    N("trg", "square", "m", ["place", "town"], "A2", { pp: "na" }),
    N("tržnica", "market", "f", ["place", "building"], "A2", { pp: "na" }),
    N("fakulteta", "faculty", "f", ["place", "building"], "B1", { pp: "na", enPl: "faculties" }),
    N("pisarna", "office", "f", ["place"], "A2", { pp: "v" }),
    N("kuhinja", "kitchen", "f", ["place"], "A1", { pp: "v" }),
    N("soba", "room", "f", ["place"], "A1", { pp: "v" }),
    N("vrt", "garden", "m", ["place"], "A2", { pp: "na" }),
    N("balkon", "balcony", "m", ["place"], "A2", { pp: "na", enPl: "balconies" }),
    N("ulica", "street", "f", ["place"], "A2", { pp: "na" }),
    N("Ljubljana", "Ljubljana", "f", ["place", "town"], "A1", { pp: "v", noPl: true }),
    N("Slovenija", "Slovenia", "f", ["place"], "A1", { pp: "v", noPl: true }),
    N("Maribor", "Maribor", "m", ["place", "town"], "A2", { pp: "v", noPl: true }),
    N("Koper", "Koper", "m", ["place", "town"], "A2", { pp: "v", stem: "Kopr", noPl: true }),
    N("Bled", "Bled", "m", ["place", "town", "nature"], "A2", { pp: "na", noPl: true }),

    // ---- events ----
    N("služba", "work (job)", "f", ["event", "place"], "A1", { pp: "v" }),
    N("kosilo", "lunch", "n", ["event"], "A1", { pp: "na" }),
    N("zajtrk", "breakfast", "m", ["event"], "A2", { pp: "na" }),
    N("večerja", "dinner", "f", ["event"], "A2", { pp: "na", genPl: "večerij" }),
    N("trening", "training", "m", ["event"], "A2", { pp: "na" }),
    N("koncert", "concert", "m", ["event"], "A2", { pp: "na" }),
    N("zabava", "party", "f", ["event"], "A2", { pp: "na", enPl: "parties" }),
    N("tekma", "match / game", "f", ["event"], "B1", { pp: "na", genPl: "tekem" }),
    N("sestanek", "meeting", "m", ["event"], "B1", { pp: "na", stem: "sestank" }),
    N("dopust", "holiday (leave)", "m", ["event"], "B1", { pp: "na" }),
    N("izlet", "trip", "m", ["event"], "B1", { pp: "na" }),
    N("predavanje", "lecture", "n", ["event"], "B1", { pp: "na" })
  ]);
})();
