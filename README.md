# 🐉 Slovenščina Quest

A pixel-art / hextech-styled game for learning **everyday Slovenian** in 15–25 minute daily sessions.
It runs completely offline in your browser. There is nothing to install, no server and no AI: all content
is in local data files.

## ▶ How to run

**Double-click `index.html`** (or `Start Slovenscina Quest.bat`). That's it.

- Best in **Microsoft Edge**, which has free Slovenian voices (Petra / Rok), so the 🔊 buttons read words aloud.
  Chrome and Firefox work too, but usually without a Slovenian voice.
- Progress is saved automatically in the browser (localStorage). Use **⚙ Nastavitve → Izvozi**
  to back it up or move it to another browser or computer.

## 🎮 Game modes

| Mode | What you do |
|---|---|
| ⚡ **Dnevni izziv** (Daily quest) | 20 mixed questions from every mode. +50 XP bonus once a day. |
| 📜 **Besede** (Words) | 28 topics, ~1,100 words (A1–B2): food, work, offices, slang … New words come as multiple choice, known words as typing, plus a "match the pairs" mini-game. |
| ⏳ **Časi** (Tenses) | Present / past / future in real sentences: *Včeraj ___ kavo.* (midva ♂, piti) → **sva pila**. 93 verbs, with the dual and reflexive verbs. Click any verb for its full table. |
| 🔮 **Skloni** (Cases) | All 6 cases, singular & plural, in everyday sentences: *Grem z ___.* → **mamo**. s/z, k/h and v/na are filled in automatically. Click any noun for all its forms. |
| 🔎 **Sklanjalnik** (Decliner) | Type **any** Slovenian noun (54,000+, or a form like *mizo* / *psa*) and see all its cases in singular, dual and plural. Then **⚔ Testiraj me** (every case once, typed), **▶ Vadi** (spaced repetition), or **★ Shrani** it to *Moje besede*: saved words get their own practice and join the Daily Quest. Works offline, no AI. |
| 💬 **Fraze** (Phrases) | ~180 everyday sentences (café, doctor, neighbours, office, texting slang …). Understand them, build them from word tiles, fill in the missing word. |
| 📖 **Slovnica** | **Vodnik po sklonih**: a step-by-step *Kateri sklon?* chooser (signal words, kje?/kam?, mama/brat chant, look-alike forms) and one page per case (when to use it, prepositions, the name trick, endings, common mistakes). Tap any case name or 📖 button in quizzes and tables to open it in a pop-up. Plus short grammar pages: cases, prepositions, tenses, dual, numbers, negation, aspect, spoken Slovenian. |

Each mode has **▶ Vadi** (smart practice) and **⚔ Preizkus** (a 20-question all-typing test, whenever you want to test yourself).

### How progress works (it never ends)
- Every word, verb+tense, noun+case and sentence is an item with a **mastery box (0–7)**, i.e. spaced repetition.
  Get it right and it moves up and comes back later (1, 2, 4, 8 … days). Get it wrong and it drops back down.
- Each round mixes **due items first**, then **a few new ones**, then your **weakest** items, so there's always something to play.
- The **🗺️ road to fluency** bar = average mastery of everything in your chosen levels.
  XP levels go on forever (Turist → Popotnik → … → Ljubljanski zmaj → …), with streaks 🔥 and achievements 🏆.
- **A1 / A2 / B1 / B2 chips** (on the home screen and in every menu) choose which content is in play.

### Controls
`Enter` = check / next · `1`–`4` = pick an answer · `Backspace` = remove the last tile · `Esc` = close a window ·
the **č š ž** buttons under the input field. Missing diacritics are accepted with a warning (*cas* → **čas**).

## ✏️ Adding or changing content

Everything you'll want to edit is in `data/`. Each file has a comment at the top that explains its format.

| To add … | Edit |
|---|---|
| words / a new topic | `data/vocab/*.js` → `SQ.addTopic({ id, icon, lvl, sl, en, words: [["slovensko","english","note?"], …] })` |
| verbs | `data/verbs.js` → `V("infinitive","english","1st-person present","past participle","A2",["sentence endings"])` |
| nouns for the cases mode | `data/nouns.js` (tags decide which sentences they appear in) |
| case sentences | `data/case_templates.js` |
| everyday sentences | `data/phrases.js` |
| the decliner's dictionary | generated: `node tools/build_lexicon.js path/to/sloleks_clarin_2.0-en.ud.tbl` (see the top of that script) |
| "which case when" guide | `data/case_guide.js` |
| grammar pages / dragon tips | `data/grammar_notes.js`, `data/tips.js` |

**A new file?** Add its path to `manifest.js` and refresh the browser.

**A new game mode?** Copy `js/modes/phrases.js`, call `SQ.registerMode({...})` with an `open()` menu
and a `build(n)` that returns question objects (formats documented at the top of `js/core/quiz.js`),
then list it in `manifest.js`. If it has `build`, it joins the Daily Quest mix automatically.

**Re-theme:** the look comes from two files: `css/style.css` (pixel base) and `css/arcane.css` (painted city, brass, neon graffiti). Change colours in their `:root` blocks, or remove the `arcane.css` line from `index.html` for the plain pixel theme.

## 📁 Structure
```
index.html            ← open this
manifest.js           ← list of data files & modes
css/style.css         ← pixel base style
css/arcane.css        ← theme: painted dusk city, brass corners, neon graffiti
fonts/                ← Press Start 2P + VT323 (SIL Open Font License), bundled for offline use
js/core/              ← engine: save/SRS, quiz player, grammar engine, sounds, effects, screens
js/modes/             ← one file per game mode
data/                 ← all learning content
data/lexicon/         ← 54k nouns with all forms (generated from Sloleks 2.0)
tools/                ← build script for the lexicon
```

## 📱 On your phone
The game is a PWA. Host the folder (e.g. GitHub Pages), open the link on the phone, then **Add to Home screen**. It then runs full-screen and offline.
After changing files, bump `VERSION` in `sw.js` so phones pick up the update.

## 📚 Data credits
The Sklanjalnik dictionary (`data/lexicon/nouns_lex.js`) is converted from **Sloleks 2.0**, the morphological lexicon of Slovene
(Jožef Stefan Institute et al., [hdl.handle.net/11356/1230](http://hdl.handle.net/11356/1230)), licensed
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). If you share the app, keep this credit, and share that file under the same licence.
