/* ==========================================================================
   MANIFEST: every data file and game mode the app loads.
   To add content: create a new .js file (copy an existing one as a template)
   and add its path to the right list below. Then refresh the browser.
   ========================================================================== */
SQ.manifest = {
  data: [
    // Vocabulary topics (SQ.addTopic)
    'data/vocab/a1.js',
    'data/vocab/a2.js',
    'data/vocab/b1_b2.js',
    // Verbs for the tenses mode (SQ.addVerbs)
    'data/verbs.js',
    // Nouns + sentence templates for the cases mode (SQ.addNouns / SQ.addCaseTemplates)
    'data/nouns.js',
    'data/case_templates.js',
    // "When to use which case" guide, rendered in the grammar book (js/modes/grammar.js)
    'data/case_guide.js',
    // Everyday sentences (SQ.addPhraseGroup)
    'data/phrases.js',
    // Grammar book pages (SQ.addNotes) and the dragon's tips (SQ.addTips)
    'data/grammar_notes.js',
    'data/tips.js'
  ],
  modes: [
    'js/modes/daily.js',
    'js/modes/vocab.js',
    'js/modes/tenses.js',
    'js/modes/cases.js',
    'js/modes/decliner.js', // any noun -> all cases (loads data/lexicon/nouns_lex.js on demand)
    'js/modes/phrases.js',
    'js/modes/grammar.js'
  ]
};
