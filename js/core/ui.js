/* UI helpers shared by all screens. */
(function () {
  const U = SQ.util;
  const UI = SQ.ui = { onKey: null };
  const app = () => document.getElementById('app');

  // Replace the whole screen. onKey (optional) receives keydown events while this screen is shown.
  UI.screen = (html, { onKey = null } = {}) => {
    const a = app();
    a.innerHTML = `<div class="screen enter">${html}</div>`;
    UI.onKey = onKey;
    window.scrollTo(0, 0);
    UI.animateBars(a);
    return a;
  };

  // Elements with data-act="name" call handlers[name](data-arg, element) on click
  UI.bind = (root, handlers) => {
    root.querySelectorAll('[data-act]').forEach(el => el.addEventListener('click', e => {
      const fn = handlers[el.dataset.act];
      if (fn) { e.stopPropagation(); SQ.audio.play('click'); fn(el.dataset.arg, el, e); }
    }));
  };

  UI.bar = (pct, cls = '', label = '') =>
    `<div class="bar ${cls}"><i data-w="${U.clamp(pct || 0, 0, 100).toFixed(1)}"></i>${label ? `<span class="lbl">${label}</span>` : ''}</div>`;
  UI.animateBars = root => requestAnimationFrame(() => requestAnimationFrame(() =>
    root.querySelectorAll('.bar > i[data-w]').forEach(i => { i.style.width = i.dataset.w + '%'; })));

  // 5 little squares showing how well an item is known
  UI.pips = mastery => {
    const n = Math.round(mastery * 5);
    return `<span class="pips5">${[0, 1, 2, 3, 4].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
  };

  UI.toast = (html, cls = '') => {
    const t = document.createElement('div');
    t.className = 'toast panel ' + cls;
    t.innerHTML = html;
    document.getElementById('toasts').appendChild(t);
    setTimeout(() => t.classList.add('out'), 3400);
    setTimeout(() => t.remove(), 3900);
  };

  UI.overlay = (html, cls = '') => {
    const o = document.createElement('div');
    o.className = 'overlay ' + cls;
    o.innerHTML = `<div class="panel ov-body enter">${html}<div class="row center mt"><button class="btn" data-x>Zapri ✕</button></div></div>`;
    document.body.appendChild(o);
    const close = () => { o.remove(); document.removeEventListener('keydown', esc, true); };
    const esc = e => { if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); close(); } };
    document.addEventListener('keydown', esc, true);
    o.addEventListener('click', e => { if (e.target === o || e.target.hasAttribute('data-x')) close(); });
    return o;
  };

  UI.levelChips = () => {
    const on = SQ.store.state.settings.levels;
    return `<div class="chips">${SQ.LEVELS.map(l => `<button class="chip ${on.includes(l) ? 'on' : ''}" data-act="lvl" data-arg="${l}">${l}</button>`).join('')}</div>`;
  };
  UI.toggleLevel = l => {
    const arr = SQ.store.state.settings.levels;
    const i = arr.indexOf(l);
    if (i >= 0) { if (arr.length > 1) arr.splice(i, 1); else UI.toast('Vsaj ena stopnja mora biti izbrana.<br><span class="dim">Keep at least one level on.</span>'); }
    else { arr.push(l); arr.sort(); }
    SQ.store.save();
  };
  // Generic multi-select chips stored in a settings array
  UI.toggleIn = (arr, v) => {
    const i = arr.indexOf(v);
    if (i >= 0) { if (arr.length > 1) arr.splice(i, 1); } else arr.push(v);
    SQ.store.save();
  };

  UI.header = (icon, title, sub) => `
    <div class="mhead">
      <button class="btn small ghost" data-act="back">◀</button>
      <div><div class="title glitch">${icon} ${title}</div><div class="dim">${sub || ''}</div></div>
    </div>`;

  UI.speakBtn = text => SQ.audio.canSpeak() ? `<button class="spk" data-say="${U.esc(text)}" title="Izgovori">🔊</button>` : '';

  /* Phones: wrap every table in a box that scrolls sideways, so wide tables never push the page
     off-screen. Watches the whole page, so tables added later (screens, overlays, feedback) are covered too. */
  UI.fitTables = root => root.querySelectorAll('table').forEach(t => {
    if (t.parentElement && t.parentElement.classList.contains('tscroll')) return;
    const w = document.createElement('div');
    w.className = 'tscroll';
    t.replaceWith(w);
    w.appendChild(t);
  });
  new MutationObserver(muts => {
    for (const m of muts) for (const n of m.addedNodes) {
      if (n.nodeType !== 1) continue;
      if (n.tagName === 'TABLE') UI.fitTables(n.parentElement || n); else if (n.querySelector('table')) UI.fitTables(n);
    }
  }).observe(document.body, { childList: true, subtree: true });

  // Global listeners
  document.addEventListener('keydown', e => { if (UI.onKey && !document.querySelector('.overlay')) UI.onKey(e); });
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-say]');
    if (s) { e.stopPropagation(); SQ.audio.say(s.dataset.say); }
  }, true);
})();
