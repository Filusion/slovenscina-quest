/* ==========================================================================
   SENTENCE TEMPLATES for the cases mode.
   c   : case (nom, gen, dat, acc, loc, ins)      n: 'sg' or 'pl'
   sl  : sentence with ___ where the noun goes. Placeholders are filled automatically:
         {S}    → s / z  (s before p, t, k, c, č, f, h, s, š)
         {K}    → k / h  (h before k, g)
         {IN}   → v / na (taken from the noun's "pp")
         {FROM} → iz / s / z (v-places: iz, na-places: s/z)
   en  : English translation with ___
   tags: which nouns fit (see nouns.js)
   why : short explanation shown after answering
   ========================================================================== */
SQ.addCaseTemplates([
  // ---------- 1. imenovalnik ----------
  { c: "nom", n: "sg", sl: "To je ___.", en: "This is the ___.", tags: ["person", "animal", "thing", "food", "drink", "vehicle", "place", "event", "surface", "container"], why: "basic form after 'to je'" },
  { c: "nom", n: "sg", sl: "Kje je ___?", en: "Where is the ___?", tags: ["person", "animal", "thing", "vehicle", "building"], why: "the subject of the sentence" },
  { c: "nom", n: "pl", sl: "To so ___.", en: "These are ___.", tags: ["person", "animal", "thing", "food", "vehicle", "building"], why: "plural subject" },
  { c: "nom", n: "pl", sl: "Kje so ___?", en: "Where are the ___?", tags: ["person", "animal", "thing", "vehicle"], why: "plural subject" },

  // ---------- 2. rodilnik ----------
  { c: "gen", n: "sg", sl: "Nimam ___.", en: "I don't have the ___.", tags: ["thing", "food", "drink", "vehicle", "animal"], why: "negation (nimam, ni, ne vidim …) → rodilnik" },
  { c: "gen", n: "sg", sl: "Danes ni ___.", en: "There's no ___ today.", tags: ["person", "event"], why: "ni (there isn't) → rodilnik" },
  { c: "gen", n: "sg", sl: "Kozarec ___, prosim.", en: "A glass of ___, please.", tags: ["drink"], why: "quantity (kozarec, kilo, malo …) → rodilnik" },
  { c: "gen", n: "sg", sl: "Malo ___, prosim.", en: "A little ___, please.", tags: ["food", "drink"], why: "malo / veliko → rodilnik" },
  { c: "gen", n: "sg", sl: "Brez ___ ne grem nikamor.", en: "I don't go anywhere without the ___.", tags: ["thing", "person", "animal"], why: "brez + rodilnik" },
  { c: "gen", n: "sg", sl: "Prihajam {FROM} ___.", en: "I'm coming from the ___.", tags: ["place", "event"], why: "od kod? iz (v-places) / s, z (na-places) + rodilnik" },
  { c: "gen", n: "sg", sl: "Do ___ je deset minut.", en: "It's ten minutes to the ___.", tags: ["building", "town", "nature"], why: "do + rodilnik" },
  { c: "gen", n: "sg", sl: "Blizu ___ je dobra kavarna.", en: "There's a good café near the ___.", tags: ["building", "town"], why: "blizu + rodilnik" },
  { c: "gen", n: "sg", sl: "Zaradi ___ sem zamudil.", en: "I was late because of the ___.", tags: ["person", "event", "vehicle"], why: "zaradi + rodilnik" },
  { c: "gen", n: "pl", sl: "Nimam ___.", en: "I don't have any ___.", tags: ["thing", "animal"], why: "negation → rodilnik (množina)" },
  { c: "gen", n: "pl", sl: "Tukaj je veliko ___.", en: "There are a lot of ___ here.", tags: ["person", "thing", "animal", "building"], why: "veliko → rodilnik množine" },
  { c: "gen", n: "pl", sl: "Pet ___, prosim.", en: "Five ___, please.", tags: ["food", "drink", "thing"], why: "numbers from 5 up → rodilnik množine" },

  // ---------- 3. dajalnik ----------
  { c: "dat", n: "sg", sl: "Grem {K} ___.", en: "I'm going to see the ___.", tags: ["person"], why: "k / h + dajalnik (h before k and g: h kolegu)" },
  { c: "dat", n: "sg", sl: "Darilo bom kupil ___.", en: "I'll buy a present for the ___.", tags: ["person"], why: "komu? → dajalnik" },
  { c: "dat", n: "sg", sl: "Pomagam ___.", en: "I'm helping the ___.", tags: ["person"], why: "pomagati komu? → dajalnik" },
  { c: "dat", n: "sg", sl: "Kava je všeč ___.", en: "The ___ likes coffee.", tags: ["person"], why: "všeč komu? → dajalnik" },
  { c: "dat", n: "sg", sl: "Pišem sporočilo ___.", en: "I'm writing a message to the ___.", tags: ["person"], why: "komu? → dajalnik" },
  { c: "dat", n: "sg", sl: "Hrano dam ___.", en: "I give food to the ___.", tags: ["animal"], why: "komu? → dajalnik" },
  { c: "dat", n: "sg", sl: "Hodim proti ___.", en: "I'm walking towards the ___.", tags: ["building", "town", "nature"], why: "proti + dajalnik" },
  { c: "dat", n: "pl", sl: "Hrano dam ___.", en: "I give food to the ___.", tags: ["animal"], why: "komu? → dajalnik" },
  { c: "dat", n: "pl", sl: "Pomagam ___.", en: "I'm helping the ___.", tags: ["person"], why: "pomagati komu? → dajalnik" },
  { c: "dat", n: "pl", sl: "Grem {K} ___.", en: "I'm going to see the ___.", tags: ["person"], why: "k / h + dajalnik" },
  { c: "dat", n: "pl", sl: "Darilo bom kupil ___.", en: "I'll buy a present for the ___.", tags: ["person"], why: "komu? → dajalnik" },

  // ---------- 4. tožilnik ----------
  { c: "acc", n: "sg", sl: "Vidim ___.", en: "I see the ___.", tags: ["person", "animal", "thing", "vehicle", "building", "nature"], why: "direct object (koga? kaj?) → tožilnik" },
  { c: "acc", n: "sg", sl: "Kupim ___.", en: "I'll buy the ___.", tags: ["food", "drink", "thing", "vehicle"], why: "direct object → tožilnik" },
  { c: "acc", n: "sg", sl: "Prosim za ___.", en: "Can I have the ___, please?", tags: ["food", "drink"], why: "prositi za + tožilnik" },
  { c: "acc", n: "sg", sl: "Čakam na ___.", en: "I'm waiting for the ___.", tags: ["person", "vehicle"], why: "čakati na + tožilnik" },
  { c: "acc", n: "sg", sl: "Iščem ___.", en: "I'm looking for the ___.", tags: ["person", "thing", "animal", "building"], why: "direct object → tožilnik" },
  { c: "acc", n: "sg", sl: "Grem {IN} ___.", en: "I'm going to the ___.", tags: ["place", "event"], why: "kam? v / na + tožilnik (direction)" },
  { c: "acc", n: "sg", sl: "Rad imam ___.", en: "I love the ___.", tags: ["person", "animal", "food", "drink", "town", "nature"], why: "imeti rad koga? kaj? → tožilnik" },
  { c: "acc", n: "pl", sl: "Vidim ___.", en: "I see the ___.", tags: ["person", "animal", "thing", "vehicle", "building"], why: "direct object → tožilnik" },
  { c: "acc", n: "pl", sl: "Kupim ___.", en: "I'll buy the ___.", tags: ["food", "drink", "thing"], why: "direct object → tožilnik" },
  { c: "acc", n: "pl", sl: "Rad imam ___.", en: "I love ___.", tags: ["person", "animal", "food"], why: "imeti rad → tožilnik" },

  // ---------- 5. mestnik ----------
  { c: "loc", n: "sg", sl: "Sem {IN} ___.", en: "I'm at / in the ___.", tags: ["place", "event"], why: "kje? v / na + mestnik (location)" },
  { c: "loc", n: "sg", sl: "Govoriva o ___.", en: "We (two) are talking about the ___.", tags: ["person", "animal", "thing", "building", "town", "event", "food", "drink", "vehicle"], why: "o + mestnik" },
  { c: "loc", n: "sg", sl: "Danes sem pri ___.", en: "Today I'm at the ___'s place.", tags: ["person"], why: "pri + mestnik" },
  { c: "loc", n: "sg", sl: "Po ___ gremo na pijačo.", en: "After the ___ we're going for a drink.", tags: ["event"], why: "po (after) + mestnik" },
  { c: "loc", n: "sg", sl: "Telefon je na ___.", en: "The phone is on the ___.", tags: ["surface"], why: "na + mestnik (location)" },
  { c: "loc", n: "sg", sl: "Ključi so v ___.", en: "The keys are in the ___.", tags: ["container"], why: "v + mestnik (location)" },
  { c: "loc", n: "pl", sl: "Govoriva o ___.", en: "We (two) are talking about the ___.", tags: ["person", "animal", "thing", "building"], why: "o + mestnik" },
  { c: "loc", n: "pl", sl: "Pri ___ je vedno zabavno.", en: "It's always fun at the ___' place.", tags: ["person"], why: "pri + mestnik" },

  // ---------- 6. orodnik ----------
  { c: "ins", n: "sg", sl: "Grem {S} ___.", en: "I'm going with the ___.", tags: ["person", "animal"], why: "s / z + orodnik (s before p, t, k, c, č, f, h, s, š)" },
  { c: "ins", n: "sg", sl: "Pogovarjam se {S} ___.", en: "I'm talking with the ___.", tags: ["person"], why: "s / z + orodnik" },
  { c: "ins", n: "sg", sl: "Potujem {S} ___.", en: "I travel by ___.", tags: ["vehicle"], why: "means of transport: z / s + orodnik" },
  { c: "ins", n: "sg", sl: "Čaj {S} ___, prosim.", en: "Tea with ___, please.", tags: ["addon"], why: "s / z + orodnik" },
  { c: "ins", n: "sg", sl: "Pico {S} ___, prosim.", en: "A pizza with ___, please.", tags: ["filling"], why: "s / z + orodnik" },
  { c: "ins", n: "sg", sl: "Dobiva se pred ___.", en: "Let's meet in front of the ___.", tags: ["building"], why: "pred + orodnik (location)" },
  { c: "ins", n: "sg", sl: "Za ___ je parkirišče.", en: "There's a car park behind the ___.", tags: ["building"], why: "za (behind) + orodnik" },
  { c: "ins", n: "sg", sl: "Kaj je narobe {S} ___?", en: "What's wrong with the ___?", tags: ["thing", "vehicle"], why: "s / z + orodnik" },
  { c: "ins", n: "sg", sl: "Nad ___ so temni oblaki.", en: "There are dark clouds over the ___.", tags: ["town", "nature"], why: "nad + orodnik (location)" },
  { c: "ins", n: "sg", sl: "Mačka spi pod ___.", en: "The cat is sleeping under the ___.", tags: ["surface"], why: "pod + orodnik (location)" },
  { c: "ins", n: "pl", sl: "Grem {S} ___.", en: "I'm going with the ___.", tags: ["person", "animal"], why: "s / z + orodnik" },
  { c: "ins", n: "pl", sl: "Pogovarjam se {S} ___.", en: "I'm talking with the ___.", tags: ["person"], why: "s / z + orodnik" }
]);
