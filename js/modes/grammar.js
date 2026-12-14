/* MODE: Slovnica, the grammar book. Pages come from data/grammar_notes.js (SQ.addNotes)
   plus the case guide (data/case_guide.js), which is rendered here.
   Anywhere in the app, an element with data-note="<note id>" opens that page in a pop-up. */
(function () {
  const UI = SQ.ui, G = SQ.grammar;
  const CG = SQ.data.caseGuide;
  const CS = G.CASES;

  /* ---------------- case guide pages ---------------- */
  const caseNoteId = id => 'sklon-' + id;
  const chip = (id, label) => `<button class="chip cg-link" data-note="${id}">${label}</button>`;
  const caseChip = id => { const i = G.caseIndex(id), c = CS[i], g = CG.cases[i]; return `<button class="chip cg-link" data-note="${caseNoteId(id)}" style="--cc:${g.color}">${c.n}. ${c.sl}</button>`; };

  function renderCase(id) {
    const i = G.caseIndex(id), c = CS[i], g = CG.cases[i];
    const prev = CS[(i + 5) % 6], next = CS[(i + 1) % 6];
    return `
      <div class="cg" style="--cc:${g.color}">
        <div class="cg-q"><span class="cg-qsl">${c.q}</span> <span class="dim">${g.qEn}</span></div>
        <div class="cg-root">🧬 <b>${c.sl}</b> ← <b>${g.root}</b> <span class="dim">(${g.rootEn})</span></div>
        <p class="cg-core">${g.core}</p>

        <h3>✔ Kdaj? · when to use it</h3>
        <div class="cg-when">${g.when.map(([w, ex]) => `<div class="cg-row"><div class="cg-w">${w}</div><div class="cg-ex">${ex}</div></div>`).join('')}</div>

        ${g.preps ? `<h3>🧭 Predlogi · prepositions</h3>
        <div class="cg-preps">${g.preps}</div>
        <div class="cg-ex">${g.prepEx}</div>` : ''}

        <div class="cg-trick"><div class="cg-lbl">💡 TRIK</div>${g.trick}</div>

        <h3>🔍 Kako ga prepoznam? · the endings</h3>
        <p>${g.ends}</p>

        <h3>✗ Pogoste napake · common mistakes</h3>
        <div class="cg-mist">${g.mistakes.map(([bad, good, why]) => `<div class="cg-mrow"><s>${bad}</s> <b class="cg-arrow">→</b> <b class="cg-good">${good}</b> <span class="dim">${why}</span></div>`).join('')}</div>

        <div class="cg-nav">
          ${chip(caseNoteId(prev.id), '◀ ' + prev.n + '. ' + prev.sl)}
          ${chip('kateri-sklon', '🧭 Kateri sklon?')}
          ${chip(caseNoteId(next.id), next.n + '. ' + next.sl + ' ▶')}
        </div>
      </div>`;
  }

  function renderChooser() {
    const sig = [
      ['nom', 'no preposition · who/what does it · <i>to je …</i> · všeč mi je <em>kava</em>'],
      ['gen', '<b>ne / ni / brez</b> · <b>5+</b> · veliko, malo, koliko · <b>iz, od, do, z/s</b> (from) · blizu, zaradi · "of"'],
      ['dat', '<b>k / h</b> · proti · kljub · <b>dati, pomagati, reči, pisati</b> (komu?) · všeč, mraz, žal'],
      ['acc', 'direct object · <b>grem v / na</b> (kam?) · <b>za</b> (for) · čez · skozi · <b>po</b> (to get)'],
      ['loc', '<b>sem v / na</b> (kje?) · <b>o</b> (about) · <b>pri</b> · <b>po</b> (after, around)'],
      ['ins', '<b>z / s</b> (with) · <b>pred, za, nad, pod, med</b> (kje?) · by car / train']
    ];
    return `
      <div class="cg">
        <p>Don't just ask <i>kdo? kaj?</i>. Work through these questions <b>in order</b>. The first YES gives you the case.</p>
        <div class="cg-steps">${CG.steps.map(([ic, q, a, id], k) => `
          <div class="cg-step"${id ? ` style="--cc:${CG.cases[G.caseIndex(id)].color}"` : ''}>
            <div class="cg-snum">${k + 1}</div>
            <div class="cg-sbody">
              <div class="cg-sq">${ic} ${q}</div>
              <div class="cg-sa">→ ${id ? caseChip(id) + ' ' : ''}${a}</div>
            </div>
          </div>`).join('')}
        </div>
        <div class="hlbox"><b>Mestnik</b> only ever comes after a preposition (v, na, o, pri, po), and <b>orodnik</b> nearly always does. So without a preposition you only choose between 1, 2, 3 and 4.</div>

        <h3>📜 Signalne besede · cheat sheet</h3>
        <table class="gtable cg-sig">${sig.map(([id, s]) => `<tr><td>${caseChip(id)}</td><td>${s}</td></tr>`).join('')}</table>

        <h3>↔ Kje? ali kam? · prepositions with two cases</h3>
        <p>Same preposition, different case. <b>kje?</b> = no movement (sem, stojim, živim, čakam) · <b>kam?</b> = movement (grem, peljem, dam, postavim).</p>
        <table class="gtable"><tr><th>predlog</th><th>kje? (no movement)</th><th>kam? (movement)</th></tr>
          ${CG.twoWay.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>
        <p>And some prepositions change case with their <b>meaning</b>:</p>
        <table class="gtable"><tr><th>predlog</th><th colspan="2">meaning → case</th></tr>
          ${CG.meaning.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>
        <p><b>Od kod? · kje? · kam?</b> as a set:</p>
        <table class="gtable"><tr><th></th><th>od kod? (from)</th><th>kje? (at)</th><th>kam? (to)</th></tr>
          <tr><td>v-place</td><td><b>iz</b> šole</td><td><b>v</b> šoli</td><td><b>v</b> šolo</td></tr>
          <tr><td>na-place</td><td><b>s</b> pošte</td><td><b>na</b> pošti</td><td><b>na</b> pošto</td></tr>
          <tr><td>person</td><td><b>od</b> mame</td><td><b>pri</b> mami</td><td><b>k</b> mami</td></tr>
          <tr><td>case</td><td>rodilnik</td><td>mestnik</td><td>tožilnik / dajalnik</td></tr></table>

        <h3>🎵 Zapomni si · learn two nouns by heart</h3>
        <p>Say these aloud until they feel automatic. Every other noun follows the same pattern as one of them (feminine -a / masculine).</p>
        <table class="gtable cg-chant"><tr><th>sklon</th><th></th><th>ženski</th><th>moški</th></tr>
          ${CG.chant.map((r, k) => `<tr><td>${caseChip(CS[k].id)}</td><td class="dim">${r[0]}</td><td><em>${r[1]}</em> ${SQ.audio.canSpeak() ? `<button class="spk" data-say="${r[0]} ${r[1]}">🔊</button>` : ''}</td><td><em>${r[2]}</em> ${SQ.audio.canSpeak() ? `<button class="spk" data-say="${r[0]} ${r[2]}">🔊</button>` : ''}</td></tr>`).join('')}</table>

        <h3>👯 Dvojčki · same form, different case</h3>
        <p>Some forms look the same. The <b>preposition or verb</b> in front tells you which case it is.</p>
        <div class="cg-when">${CG.twins.map(([a, b]) => `<div class="cg-row"><div class="cg-w">${a}</div><div class="cg-ex">${b}</div></div>`).join('')}</div>

        <div class="cg-nav">${CS.map(c => caseChip(c.id)).join('')}</div>
      </div>`;
  }

  // register the guide pages (shown as their own section in the menu)
  SQ.addNotes([
    { id: 'kateri-sklon', icon: '🧭', title: 'Kateri sklon?', en: 'Which case? Step by step', group: 'cases', render: renderChooser },
    ...CS.map((c, i) => ({ id: caseNoteId(c.id), icon: `<span class="cg-badge" style="--cc:${CG.cases[i].color}">${c.n}</span>`, title: `${c.n}. ${c.sl}`, en: `${c.en} · ${CG.cases[i].nick}`, group: 'cases', render: () => renderCase(c.id) }))
  ]);

  const noteHtml = n => n.render ? n.render() : n.html;

  /* ---------------- screens ---------------- */
  function card(n) {
    return `<div class="card panel" data-act="note" data-arg="${n.id}"><div class="ic">${n.icon}</div><div class="mname">${n.title}</div><div class="dim">${n.en}</div></div>`;
  }
  function menu() {
    const guide = SQ.data.notes.filter(n => n.group === 'cases');
    const rest = SQ.data.notes.filter(n => n.group !== 'cases');
    const root = UI.screen(`
      ${UI.header('📖', 'Slovnica', 'Grammar book · short, practical explanations')}
      <div class="lvl-h">🔮 Vodnik po sklonih <span class="dim">· when to use which case</span></div>
      <div class="grid">${guide.map(card).join('')}</div>
      <div class="lvl-h">📚 Vse teme <span class="dim">· all topics</span></div>
      <div class="grid">${rest.map(card).join('')}</div>`);
    UI.bind(root, { back: SQ.app.hub, note: id => openNote(id, menu) });
  }

  function openNote(id, back = menu) {
    const n = SQ.data.notes.find(x => x.id === id);
    if (!n) return menu();
    const root = UI.screen(`
      ${UI.header(n.icon, n.title, n.en)}
      <div class="panel note-body">${noteHtml(n)}</div>
      <div class="row center"><button class="btn" data-act="back">◀ Nazaj</button></div>`);
    UI.bind(root, { back });
  }

  // Quick look in a pop-up, so you can read up on a case mid-quiz without losing your place
  function peek(id) {
    const n = SQ.data.notes.find(x => x.id === id);
    if (!n) return;
    const html = `<div class="row" style="gap:12px"><span class="peek-ic">${n.icon}</span><div><div class="title">${n.title}</div><div class="dim">${n.en}</div></div></div>
      <div class="note-body mt">${noteHtml(n)}</div>`;
    const open = document.querySelector('.overlay.note-ov');
    if (open) {
      const body = open.querySelector('.ov-body');
      body.querySelector('.peek').innerHTML = html;
      body.scrollTop = 0;
      return;
    }
    UI.overlay(`<div class="peek">${html}</div>`, 'note-ov');
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-note]');
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    SQ.audio.play('click');
    peek(t.dataset.note);
  });

  SQ.registerMode({
    id: 'grammar', icon: '📖', name: 'Slovnica', en: 'Grammar book', color: '#ffb35a', order: 6,
    desc: 'Kateri sklon? · skloni, časi, dvojina, s/z, ura …',
    open: menu, openNote, peek,
    caseTip: id => CG.cases[G.caseIndex(id)].tip,
    caseLink: id => `<button class="chip cg-link" data-note="${caseNoteId(id)}" style="--cc:${CG.cases[G.caseIndex(id)].color}">📖 Več: ${CS[G.caseIndex(id)].sl}</button>`,
    chooserLink: () => '<button class="chip cg-link" data-note="kateri-sklon">🧭 Kateri sklon?</button>'
  });
})();
