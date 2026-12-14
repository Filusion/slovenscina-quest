/* The quiz engine. Modes only build question objects; this file plays them.

   Question object:
   {
     kind:    'choice' | 'type' | 'build' | 'match'
     key:     SRS item key (graded automatically), optional
     tag:     small label above the question
     prompt:  main text (HTML)      sub: hint line under it (HTML)
     options + correct     (choice)   answers: [accepted strings] (type / build)
     tiles                 (build)    pairs: [{a, b, key}]         (match)
     display: the correct answer shown after a mistake
     explain: HTML shown after answering
     say:     Slovenian text to speak with the prompt     sayAfter: spoken in the feedback
     xp:      base XP for a correct answer
   }
*/
(function () {
  const U = SQ.util, S = SQ.store, UI = SQ.ui, A = SQ.audio, F = SQ.fx;
  const Q = SQ.quiz = {};
  const PRAISE = ['Bravo!', 'Odlično!', 'Super!', 'Točno tako!', 'Kul!', 'Car si!', 'Mojstrsko!', 'Lepo!', 'Tako je!', 'Carsko!'];
  const OOPS = ['Skoraj!', 'Ne čisto …', 'Ojoj!', 'Nič hudega!', 'Naslednjič bo!'];
  let run = null, q = null, answered = false;

  Q.start = cfg => {
    if (!cfg.questions || !cfg.questions.length) {
      UI.toast('Ni vprašanj za te nastavitve.<br><span class="dim">No questions here: turn on more levels or categories.</span>');
      return;
    }
    run = { cfg, i: 0, combo: 0, best: 0, ok: 0, xp: 0, res: [], mastered: 0, lvl0: S.levelInfo().lvl, dayXp0: S.day().xp };
    A.play('start');
    render();
  };

  function render() {
    q = run.cfg.questions[run.i];
    answered = false;
    q._t = Date.now();
    const root = UI.screen(`
      <div class="quiz">
        <div class="quiz-top">
          <button class="btn small ghost" data-act="quit" title="Končaj / quit">✕</button>
          <div class="qpips">${run.cfg.questions.map((_, k) => `<i class="${k < run.i ? (run.res[k] ? 'ok' : 'bad') : (k === run.i ? 'cur' : '')}"></i>`).join('')}</div>
          <div class="combo ${run.combo >= 3 ? 'hot' : ''}" id="combo">🔥x${run.combo}</div>
        </div>
        <div class="qcard panel k-${q.kind}">
          <div class="qtag">${q.tag || ''}</div>
          <div class="qprompt">${q.prompt}${q.say ? ' ' + UI.speakBtn(q.say) : ''}</div>
          ${q.sub ? `<div class="qsub">${q.sub}</div>` : ''}
          <div class="qbody" id="qbody"></div>
        </div>
        <div id="fb"></div>
      </div>`, { onKey });
    UI.bind(root, { quit: () => Q.finish(true) });
    const body = root.querySelector('#qbody');
    ({ choice: renderChoice, type: renderType, build: renderBuild, match: renderMatch })[q.kind](body);
    if (q.say && S.state.settings.autoSpeak) setTimeout(() => A.say(q.say), 250);
  }

  function onKey(e) {
    if (answered) { if (e.key === 'Enter') { e.preventDefault(); next(); } return; }
    if (q.kind === 'choice') {
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= q.options.length) choose(n - 1);
    } else if (q.kind === 'type' && e.key === 'Enter') { e.preventDefault(); checkType(); }
    else if (q.kind === 'build') {
      if (e.key === 'Enter') { e.preventDefault(); checkBuild(); }
      if (e.key === 'Backspace') { e.preventDefault(); Q._buildPop && Q._buildPop(); }
    }
  }

  /* ---------- choice ---------- */
  function renderChoice(body) {
    body.innerHTML = `<div class="opts">${q.options.map((o, i) =>
      `<button class="btn opt" data-i="${i}"><span class="k">${i + 1}</span>${U.esc(o)}</button>`).join('')}</div>`;
    body.querySelectorAll('.opt').forEach(b => { b.onclick = () => choose(+b.dataset.i); });
  }
  function choose(i) {
    if (answered) return;
    const btns = document.querySelectorAll('.opt');
    btns.forEach((b, k) => {
      b.disabled = true;
      if (k === q.correct) b.classList.add('right'); else if (k === i) b.classList.add('wrong');
    });
    answer(i === q.correct, { given: q.options[i], el: btns[i] });
  }

  /* ---------- type ---------- */
  function renderType(body) {
    body.innerHTML = `
      <input class="ans" id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${q.placeholder || 'vpiši odgovor …'}">
      <div class="dia">${['č', 'š', 'ž'].map(c => `<button class="key" data-c="${c}" tabindex="-1">${c}</button>`).join('')}</div>
      <div class="row center"><button class="btn ghost" id="idk">Ne vem</button><button class="btn primary" id="chk">Preveri ⏎</button></div>`;
    const inp = body.querySelector('#ans');
    setTimeout(() => inp.focus(), 60);
    body.querySelectorAll('.key').forEach(k => {
      k.onmousedown = e => {
        e.preventDefault();
        const s = inp.selectionStart, en = inp.selectionEnd;
        inp.value = inp.value.slice(0, s) + k.dataset.c + inp.value.slice(en);
        inp.selectionStart = inp.selectionEnd = s + 1;
        inp.focus();
      };
    });
    body.querySelector('#chk').onclick = checkType;
    body.querySelector('#idk').onclick = () => { if (!answered) { inp.disabled = true; answer(false, { given: '' }); } };
  }
  function checkType() {
    if (answered) return;
    const inp = document.getElementById('ans');
    if (!inp.value.trim()) { F.shake(inp); return; }
    const r = U.check(inp.value, q.answers);
    inp.disabled = true;
    inp.classList.add(r.ok ? 'right' : 'wrong');
    answer(r.ok, { given: inp.value, dia: r.ok && !r.exact, el: inp });
  }

  /* ---------- build (sentence from tiles) ---------- */
  function renderBuild(body) {
    const tiles = q.tiles.map(w => ({ w, used: false }));
    let line = [];
    body.innerHTML = `<div class="bline" id="bline"></div><div class="bank" id="bank"></div>
      <div class="row center"><button class="btn ghost" id="clr">↺ Počisti</button><button class="btn primary" id="chk">Preveri ⏎</button></div>`;
    const draw = () => {
      body.querySelector('#bline').innerHTML = line.length
        ? line.map((t, k) => `<button class="tile" data-k="${k}">${U.esc(t.w)}</button>`).join('')
        : '<span class="dim">klikni besede v pravem vrstnem redu …</span>';
      body.querySelector('#bank').innerHTML = tiles.map((t, k) =>
        `<button class="tile ${t.used ? 'used' : ''}" data-b="${k}" ${t.used ? 'disabled' : ''}>${U.esc(t.w)}</button>`).join('');
      body.querySelectorAll('[data-k]').forEach(b => { b.onclick = () => { if (answered) return; const t = line.splice(+b.dataset.k, 1)[0]; t.used = false; A.play('tick'); draw(); }; });
      body.querySelectorAll('[data-b]').forEach(b => { b.onclick = () => { if (answered) return; const t = tiles[+b.dataset.b]; t.used = true; line.push(t); A.play('tick'); draw(); }; });
    };
    draw();
    Q._buildLine = () => line;
    Q._buildPop = () => { if (answered) return; const t = line.pop(); if (t) { t.used = false; draw(); } };
    body.querySelector('#clr').onclick = () => { if (answered) return; line.forEach(t => { t.used = false; }); line = []; draw(); };
    body.querySelector('#chk').onclick = checkBuild;
  }
  function checkBuild() {
    if (answered) return;
    const line = Q._buildLine();
    if (!line.length) return;
    const given = line.map(t => t.w).join(' ');
    const ok = q.answers.some(a => U.norm(a) === U.norm(given));
    answer(ok, { given, el: document.getElementById('bline') });
  }

  /* ---------- match pairs ---------- */
  function renderMatch(body) {
    const L = U.shuffle(q.pairs.map((p, i) => ({ t: p.a, i })));
    const R = U.shuffle(q.pairs.map((p, i) => ({ t: p.b, i })));
    const miss = new Set();
    let sel = null, done = 0;
    const col = (arr, side) => `<div class="mcol">${arr.map(x => `<button class="tile m" data-side="${side}" data-i="${x.i}">${U.esc(x.t)}</button>`).join('')}</div>`;
    body.innerHTML = `<div class="match">${col(L, 'L')}${col(R, 'R')}</div>`;
    body.querySelectorAll('.m').forEach(b => {
      b.onclick = () => {
        if (answered || b.classList.contains('done')) return;
        if (!sel || sel.dataset.side === b.dataset.side) {
          if (sel) sel.classList.remove('sel');
          sel = b; b.classList.add('sel'); A.play('tick');
          if (b.dataset.side === 'L') A.say(q.pairs[+b.dataset.i].a);
          return;
        }
        if (sel.dataset.i === b.dataset.i) {
          [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); });
          F.burstEl(b, 12); A.play('match'); done++; sel = null;
          if (done === q.pairs.length) {
            q.pairs.forEach((p, i) => { if (p.key) grade(p.key, !miss.has(i)); });
            answer(miss.size <= 2, { el: body });
          }
        } else {
          miss.add(+sel.dataset.i); miss.add(+b.dataset.i);
          const pair = [sel, b];
          pair.forEach(x => { x.classList.remove('sel'); x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 450); });
          sel = null; A.play('wrong');
        }
      };
    });
  }

  /* ---------- grading & feedback ---------- */
  function grade(key, ok) {
    const r = S.grade(key, ok);
    if (r.mastered) run.mastered++;
  }

  function answer(ok, o = {}) {
    if (answered) return;
    answered = true;
    if (document.activeElement) document.activeElement.blur();
    run.res[run.i] = ok;
    if (q.key) grade(q.key, ok);

    const d = S.day(), st = S.state.stats;
    d.ans++; st.ans++;
    if (ok) { d.ok++; st.ok++; }
    d.ms += Math.min(Date.now() - q._t, 90000);

    let xp;
    if (ok) { run.combo++; run.ok++; xp = (q.xp || 10) + Math.min(run.combo, 10); }
    else { run.combo = 0; xp = 2; }
    run.best = Math.max(run.best, run.combo);
    st.bestCombo = Math.max(st.bestCombo, run.combo);
    S.addXP(xp); run.xp += xp;
    S.touchStreak();
    S.save();

    const comboEl = document.getElementById('combo');
    if (comboEl) { comboEl.textContent = '🔥x' + run.combo; comboEl.classList.toggle('hot', run.combo >= 3); }
    if (ok) {
      const milestone = run.combo > 0 && run.combo % 5 === 0;
      A.play(milestone ? 'combo' : 'correct');
      F.splat(o.el);
      F.burstEl(o.el, milestone ? 50 : 24);
      F.doodleEl(o.el, milestone ? 5 : 1);
      if (milestone) UI.toast(`🔥 <b>KOMBO x${run.combo}!</b>`, 'gold');
    } else {
      A.play('wrong'); F.glitch(document.querySelector('.qcard')); F.flash('bad');
    }

    const fb = document.getElementById('fb');
    const head = ok
      ? `<span class="good">✔ ${U.pick(PRAISE)}</span> <span class="xp">+${xp} XP</span>`
      : `<span class="badt">✘ ${U.pick(OOPS)}</span>`;
    let body = '';
    if (q.kind !== 'match' && (!ok || o.dia)) body += `<div class="corr">${ok ? '⚠ Pazi na strešice (č, š, ž):' : 'Pravilno:'} <b>${U.esc(q.display)}</b></div>`;
    if (!ok && o.given && q.kind !== 'choice') body += `<div class="given">Tvoj odgovor: <s>${U.esc(o.given)}</s></div>`;
    if (q.explain) body += `<div class="explain">${q.explain}</div>`;
    fb.innerHTML = `<div class="panel feedback ${ok ? 'fb-ok' : 'fb-bad'} enter">
        <div class="fb-head">${head}${q.sayAfter ? UI.speakBtn(q.sayAfter) : ''}</div>${body}
        <div class="row right"><button class="btn ${ok ? 'primary' : 'pink'}" id="nxt">Naprej ▶ <span class="dim small">Enter</span></button></div>
      </div>`;
    fb.querySelector('#nxt').onclick = next;
    if (q.sayAfter && S.state.settings.autoSpeak) A.say(q.sayAfter);
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function next() {
    run.i++;
    if (run.i >= run.cfg.questions.length) Q.finish(false); else render();
  }

  /* ---------- end of round ---------- */
  Q.finish = (quit = false) => {
    const r = run;
    if (!r) return;
    run = null; UI.onKey = null;
    const n = r.res.length;
    if (quit && n === 0) { (r.cfg.back || SQ.app.hub)(); return; }

    const st = S.state.stats;
    st.runs++;
    st.modes[r.cfg.mode] = (st.modes[r.cfg.mode] || 0) + 1;
    const perfect = !quit && r.ok === r.cfg.questions.length;
    let bonus = 0;
    const bonusTxt = [];
    if (perfect) { st.perfect++; bonus += 20; bonusTxt.push('brezhibno +20'); }
    if (r.cfg.daily && !quit) {
      const t = U.today();
      if (!S.state.dailyDone[t]) { S.state.dailyDone[t] = true; bonus += 50; bonusTxt.push('dnevni izziv +50'); }
    }
    if (bonus) S.addXP(bonus);
    S.save();

    const acc = n ? Math.round(r.ok / n * 100) : 0;
    const d = S.day(), goal = S.state.settings.dailyGoal;
    const root = UI.screen(`
      <div class="results panel gold">
        <div class="title big glitch">${quit ? 'KROG PREKINJEN' : 'KROG KONČAN!'}</div>
        <canvas class="dragon small" id="dragon"></canvas>
        <div class="score">${r.ok} / ${n}</div>
        <div class="stats4">
          <div><b>+${r.xp + bonus}</b><span>XP</span></div>
          <div><b>${acc}%</b><span>točnost</span></div>
          <div><b>${r.best}</b><span>najboljši kombo</span></div>
          <div><b>${r.mastered}</b><span>na novo osvojeno</span></div>
        </div>
        ${bonus ? `<div class="bonus">💎 Bonus: ${bonusTxt.join(' · ')} XP</div>` : ''}
        <div class="row between mt"><span>⏳ Današnji cilj</span><span>${d.xp} / ${goal} XP</span></div>
        ${UI.bar(d.xp / goal * 100, 'zaun')}
        <div class="row center mt">
          ${r.cfg.again ? '<button class="btn primary" data-act="again">↻ Še en krog <span class="dim small">Enter</span></button>' : ''}
          ${r.cfg.back ? '<button class="btn" data-act="back">◀ Nazaj</button>' : ''}
          <button class="btn gold" data-act="home">🏠 Domov</button>
        </div>
      </div>`, { onKey: e => { if (e.key === 'Enter' && r.cfg.again) { e.preventDefault(); r.cfg.again(); } } });
    UI.bind(root, { again: () => r.cfg.again(), back: () => r.cfg.back(), home: () => SQ.app.hub() });
    F.dragon(root.querySelector('#dragon'));
    if (!quit && acc >= 70) setTimeout(() => F.fireworks(), 200);

    let delay = 500;
    if (r.dayXp0 < goal && d.xp >= goal) { setTimeout(() => { UI.toast('🎉 <b>Dnevni cilj dosežen!</b><br><span class="dim">Daily goal reached!</span>', 'zaun'); A.play('achieve'); }, delay); delay += 700; }
    SQ.ach.check().forEach(a => {
      setTimeout(() => { UI.toast(`🏆 <b>${a.icon} ${a.sl}</b><br><span class="dim">${a.en}</span>`, 'gold'); A.play('achieve'); }, delay);
      delay += 900;
    });
    const L = S.levelInfo();
    if (L.lvl > r.lvl0) setTimeout(() => SQ.app.levelUp(L.lvl), 300);
  };
})();
