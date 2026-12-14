/* Main screens: hub, profile, settings, level-up. */
(function () {
  const U = SQ.util, S = SQ.store, UI = SQ.ui, A = SQ.audio, F = SQ.fx;
  const app = SQ.app = {};

  app.start = () => {
    S.load(); A.init(); F.init();
    app.hub();
  };

  function nextTip() {
    const tips = SQ.data.tips;
    if (!tips.length) return null;
    S.state.tipIdx = (S.state.tipIdx + 1) % tips.length;
    return tips[S.state.tipIdx];
  }

  /* ---------------- HUB ---------------- */
  app.hub = () => {
    const st = S.state, L = S.levelInfo(), T = S.title(L.lvl), d = S.day(), goal = st.settings.dailyGoal;
    const modes = SQ.modes;
    const prog = modes.map(m => (m.progress ? m.progress() : null));
    let sum = 0, tot = 0;
    prog.forEach(p => { if (p) { sum += p.sum; tot += p.total; } });
    const journey = tot ? sum / tot * 100 : 0;
    const tip = SQ.data.tips[S.state.tipIdx % Math.max(1, SQ.data.tips.length)] || ['Živjo!', 'Hi!'];
    const dailyDone = st.dailyDone[U.today()];

    const root = UI.screen(`
      <header class="hub-head">
        <div class="logo">
          <svg class="sdoodles" viewBox="0 0 520 120" preserveAspectRatio="none">
            <path style="color:#2ee6ff" stroke="currentColor" d="M470 20 L476 34 L491 34 L479 43 L484 58 L470 49 L456 58 L461 43 L449 34 L464 34 Z"/>
            <path style="color:#8cff4a" stroke="currentColor" d="M8 104 Q40 92 70 106 T130 104"/>
            <path style="color:#ff3fb4" stroke="currentColor" d="M440 90 L500 96 M488 84 L502 96 L486 106"/>
          </svg>
          <div class="title glitch xl">SLOVENŠČINA</div>
          <div class="title sub">✦ Q U E S T ✦</div>
        </div>
        <div class="hud panel gold">
          <div class="row between"><b class="lvl">LVL ${L.lvl}</b><span class="rank">${T.sl}</span></div>
          ${UI.bar(L.into / L.need * 100, 'gold', `${L.into} / ${L.need} XP`)}
          <div class="row between small"><span>🔥 ${S.streakNow()} ${S.streakNow() === 1 ? 'dan' : 'dni'} zapored</span><span>💎 ${st.xp} XP</span></div>
        </div>
      </header>

      <section class="hero">
        <span class="tag">GREMO!</span>
        <canvas class="dragon" id="dragon" data-act="tip" title="Klikni me!"></canvas>
        <div class="bubble panel" data-act="tip" id="bubble">
          <div class="tip-sl">${U.esc(tip[0])}</div><div class="dim">${U.esc(tip[1])}</div>
        </div>
      </section>

      <section class="panel hex">
        <div class="row between"><b>⏳ Današnji cilj <span class="dim">· daily goal</span></b><span>${d.xp} / ${goal} XP · ${Math.round(d.ms / 60000)} min</span></div>
        ${UI.bar(d.xp / goal * 100, 'zaun', d.xp >= goal ? '✔ DOSEŽENO!' : '')}
        <div class="row between mt"><b>🗺️ Pot do tekočnosti <span class="dim">· road to fluency</span></b><span>${journey.toFixed(1)}%</span></div>
        ${UI.bar(journey, 'pink')}
        <div class="row between mt wrap"><span class="dim">Stopnje · levels in play:</span>${UI.levelChips()}</div>
      </section>

      <div class="grid modes">
        ${modes.map((m, k) => {
          const p = prog[k];
          const pct = p && p.total ? p.sum / p.total * 100 : 0;
          let extra = '';
          if (m.id === 'daily') extra = `<div class="badge ${dailyDone ? 'done' : 'glow'}">${dailyDone ? '✔ opravljeno danes' : '💎 +50 XP bonus čaka'}</div>`;
          return `<div class="card panel" data-act="mode" data-arg="${m.id}" style="--accent:${m.color || '#3be8ff'}">
            <div class="ic">${m.icon}</div>
            <div class="mname">${m.name}</div>
            <div class="dim">${m.en}</div>
            ${p ? UI.bar(pct, '', `${pct.toFixed(0)}% · ${p.total} enot`) : ''}
            ${extra}
            <div class="desc">${m.desc || ''}</div>
          </div>`;
        }).join('')}
      </div>

      <div class="row center mt">
        <button class="btn" data-act="profile">🏆 Profil &amp; dosežki</button>
        <button class="btn" data-act="settings">⚙ Nastavitve</button>
      </div>
      <div class="foot dim">Enter = potrdi · 1-4 = izbira · Esc = zapri &nbsp;|&nbsp; v${SQ.version}</div>
    `);

    UI.bind(root, {
      mode: id => SQ.mode(id).open(),
      lvl: l => { UI.toggleLevel(l); app.hub(); },
      profile: app.profile,
      settings: app.settings,
      tip: () => {
        const t = nextTip(); if (!t) return;
        S.save();
        const b = document.getElementById('bubble');
        b.innerHTML = `<div class="tip-sl">${U.esc(t[0])}</div><div class="dim">${U.esc(t[1])}</div>`;
        b.classList.remove('enter'); void b.offsetWidth; b.classList.add('enter');
        A.say(t[0]);
        F.burstEl(document.getElementById('dragon'), 10);
      }
    });
    F.dragon(root.querySelector('#dragon'));
  };

  /* ---------------- PROFILE ---------------- */
  app.profile = () => {
    const st = S.state, L = S.levelInfo(), T = S.title(L.lvl);
    const items = Object.values(st.items);
    const acc = st.stats.ans ? Math.round(st.stats.ok / st.stats.ans * 100) : 0;
    const days = [];
    for (let i = 13; i >= 0; i--) { const k = U.daysBack(i); days.push([k, (st.days[k] || {}).xp || 0]); }
    const maxXp = Math.max(st.settings.dailyGoal, ...days.map(x => x[1]));
    const totalMin = Math.round(Object.values(st.days).reduce((a, d) => a + (d.ms || 0), 0) / 60000);

    const root = UI.screen(`
      ${UI.header('🏆', 'Profil', 'Your stats & achievements')}
      <div class="panel gold">
        <div class="row between wrap"><div><span class="title">LVL ${L.lvl}</span> <span class="rank">${T.sl}</span> <span class="dim">(${T.en})</span></div><div>💎 ${st.xp} XP</div></div>
        ${UI.bar(L.into / L.need * 100, 'gold', `${L.into} / ${L.need} XP do naslednje stopnje`)}
        <div class="stats4 mt">
          <div><b>${S.streakNow()}</b><span>🔥 niz (rekord ${st.streak.best})</span></div>
          <div><b>${st.stats.ans}</b><span>odgovorov · ${acc}% točnih</span></div>
          <div><b>${S.masteredCount()}</b><span>osvojenih / ${items.length} videnih</span></div>
          <div><b>${totalMin}</b><span>minut učenja · ${st.stats.runs} krogov</span></div>
        </div>
      </div>
      <div class="panel hex">
        <b>📈 Zadnjih 14 dni (XP)</b>
        <div class="chart">${days.map(([k, x]) => `<div class="col" title="${k}: ${x} XP"><i style="height:${Math.max(2, x / maxXp * 100)}%" class="${x >= st.settings.dailyGoal ? 'goal' : ''}"></i><span>${k.slice(8)}</span></div>`).join('')}</div>
      </div>
      <div class="panel">
        <b>🏆 Dosežki (${Object.keys(st.ach).length}/${SQ.ach.list.length})</b>
        <div class="achs">${SQ.ach.list.map(a => `<div class="ach ${st.ach[a.id] ? 'got' : ''}"><div class="ai">${a.icon}</div><div><b>${a.sl}</b><div class="dim">${a.en}</div></div></div>`).join('')}</div>
      </div>`);
    UI.bind(root, { back: app.hub });
  };

  /* ---------------- SETTINGS ---------------- */
  app.settings = () => {
    const s = S.state.settings;
    const tog = (key, label, sub) => `<div class="setrow"><div><b>${label}</b><div class="dim">${sub}</div></div><button class="chip ${s[key] ? 'on' : ''}" data-act="tog" data-arg="${key}">${s[key] ? 'VKLOP' : 'IZKLOP'}</button></div>`;
    const choice = (key, label, sub, vals, fmt = v => v) => `<div class="setrow"><div><b>${label}</b><div class="dim">${sub}</div></div><div class="chips">${vals.map(v => `<button class="chip ${s[key] === v ? 'on' : ''}" data-act="set" data-arg="${key}|${v}">${fmt(v)}</button>`).join('')}</div></div>`;
    const voice = A.voice ? `✔ ${U.esc(A.voice.name)}` : '✘ Ni slovenskega glasu. Odpri v brskalniku <b>Microsoft Edge</b> (ima slovenska glasova Petra/Rok) ali dodaj slovenščino v Windows → Settings → Time & language → Speech.';
    const root = UI.screen(`
      ${UI.header('⚙', 'Nastavitve', 'Settings')}
      <div class="panel">
        ${tog('sound', '🔊 Zvočni učinki', 'Sound effects')}
        ${tog('tts', '🗣 Izgovorjava', 'Pronunciation (text-to-speech): ' + voice)}
        ${tog('autoSpeak', '🔁 Samodejno izgovori', 'Speak Slovenian automatically')}
        ${choice('ttsRate', '🐢 Hitrost govora', 'Speech speed', [0.7, 0.9, 1], v => v === 1 ? 'normalno' : v === 0.9 ? 'malo počasi' : 'počasi')}
        ${tog('dual', '👥 Dvojina', 'Include the dual (midva, vidva, onadva) in tense drills')}
        ${tog('caseHints', '🏷 Namigi za sklone', 'Show the case name as a hint in case drills')}
        ${choice('runLength', '🎯 Dolžina kroga', 'Questions per round', [8, 12, 16, 20])}
        ${choice('dailyGoal', '⏳ Dnevni cilj', 'Daily XP goal (150 XP ≈ 15 min)', [100, 150, 250, 400], v => v + ' XP')}
      </div>
      <div class="panel">
        <b>💾 Shranjevanje</b>
        <div class="dim">Progress is saved automatically in this browser. Export a backup to move it to another browser or computer.</div>
        <div class="row mt wrap">
          <button class="btn" data-act="export">⬇ Izvozi (export)</button>
          <label class="btn">⬆ Uvozi (import)<input type="file" id="imp" accept=".json,application/json" hidden></label>
          <button class="btn pink" data-act="reset">✖ Ponastavi vse (reset)</button>
        </div>
      </div>`);
    UI.bind(root, {
      back: app.hub,
      tog: k => { s[k] = !s[k]; S.save(); app.settings(); },
      set: kv => { const [k, v] = kv.split('|'); s[k] = Number(v); S.save(); app.settings(); },
      export: () => {
        const blob = new Blob([S.exportJSON()], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `slovenscina-quest-save-${U.today()}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      },
      reset: () => {
        if (confirm('Res izbrišem ves napredek? / Really delete ALL progress?') && confirm('Prepričan? To se ne da razveljaviti. / Sure? This cannot be undone.')) {
          S.reset(); UI.toast('Napredek ponastavljen.'); app.hub();
        }
      }
    });
    root.querySelector('#imp').onchange = e => {
      const file = e.target.files[0]; if (!file) return;
      file.text().then(t => { try { S.importJSON(t); UI.toast('✔ Uvoženo!'); app.hub(); } catch (err) { UI.toast('✘ ' + U.esc(err.message)); } });
    };
  };

  /* ---------------- LEVEL UP ---------------- */
  app.levelUp = lvl => {
    const T = S.title(lvl);
    A.play('levelup'); F.fireworks();
    UI.overlay(`
      <div class="lvlup">
        <div class="rays"></div>
        <div class="title glitch xl">NOVA STOPNJA!</div>
        <div class="biglvl">${lvl}</div>
        <div class="rank">${T.sl}</div>
        <div class="dim">${T.en}</div>
      </div>`, 'lvl-ov');
  };
})();
