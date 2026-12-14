/* MODE: Slovnica, the grammar book. Pages come from data/grammar_notes.js (SQ.addNotes). */
(function () {
  const UI = SQ.ui;

  function menu() {
    const root = UI.screen(`
      ${UI.header('📖', 'Slovnica', 'Grammar book · short, practical explanations')}
      <div class="grid">${SQ.data.notes.map(n => `<div class="card panel" data-act="note" data-arg="${n.id}">
        <div class="ic">${n.icon}</div><div class="mname">${n.title}</div><div class="dim">${n.en}</div></div>`).join('')}</div>`);
    UI.bind(root, { back: SQ.app.hub, note: id => openNote(id, menu) });
  }

  function openNote(id, back = menu) {
    const n = SQ.data.notes.find(x => x.id === id);
    if (!n) return menu();
    const root = UI.screen(`
      ${UI.header(n.icon, n.title, n.en)}
      <div class="panel note-body">${n.html}</div>
      <div class="row center"><button class="btn" data-act="back">◀ Nazaj</button></div>`);
    UI.bind(root, { back });
  }

  SQ.registerMode({
    id: 'grammar', icon: '📖', name: 'Slovnica', en: 'Grammar book', color: '#ffb35a', order: 6,
    desc: 'Skloni, časi, dvojina, s/z, ura …',
    open: menu, openNote
  });
})();
