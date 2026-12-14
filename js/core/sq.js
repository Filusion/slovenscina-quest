/* Slovenščina Quest: global namespace, content registries and script loader. */
window.SQ = {
  version: '1.0.0',
  LEVELS: ['A1', 'A2', 'B1', 'B2'],

  // All content lives here, filled in by the files listed in manifest.js
  data: { topics: [], verbs: [], nouns: [], caseTemplates: [], phraseGroups: [], tips: [], notes: [] },
  modes: [],

  addTopic(t) { this.data.topics.push(t); },
  addVerbs(list) { this.data.verbs.push(...list); },
  addNouns(list) { this.data.nouns.push(...list); },
  addCaseTemplates(list) { this.data.caseTemplates.push(...list); },
  addPhraseGroup(g) { this.data.phraseGroups.push(g); },
  addTips(list) { this.data.tips.push(...list); },
  addNotes(list) { this.data.notes.push(...list); },

  /* A mode is an object: { id, icon, name, en, color, order, desc, open(), progress()?, build(n)? }
     - open()      shows the mode's menu
     - progress()  returns {sum, total}: sum of mastery (0..1 per item), total = item count
     - build(n)    returns n quiz questions (used by the Daily Quest mix) */
  registerMode(m) { this.modes.push(m); this.modes.sort((a, b) => (a.order || 99) - (b.order || 99)); },
  mode(id) { return this.modes.find(m => m.id === id); },

  // Is this item (anything with a .lvl) inside the levels the player picked?
  levelOk(x) { return SQ.store.state.settings.levels.includes((x && x.lvl) || 'A1'); },

  loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Ne morem naložiti / could not load: ' + src));
      document.body.appendChild(s);
    });
  },

  async boot() {
    try {
      const files = [...(SQ.manifest.data || []), ...(SQ.manifest.modes || [])];
      for (const src of files) await this.loadScript(src);
      SQ.app.start();
    } catch (e) {
      console.error(e);
      document.getElementById('app').innerHTML = `<div class="panel error">⚠ ${e.message}</div>`;
    }
  }
};
