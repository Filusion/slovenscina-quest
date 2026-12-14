/* Visual effects: a pixel-art city at dusk (brass towers above, toxic glowing fog below),
   chimney smoke, shimmer particles, spark bursts, neon graffiti doodles, paint splats, glitch hits. */
(function () {
  const F = SQ.fx = {};
  const COLS = ['#2ee6ff', '#ff3fb4', '#e8c477', '#b44cff', '#8cff4a'];
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PX = 4; // size of one "pixel" in the background city
  let bg, fx, b, f, W = 0, H = 0;
  let city = null, cctx = null, windows = [], chimneys = [];
  const parts = [], sparks = [], smoke = [];

  /* ---------- the city (drawn once at low resolution, then scaled up = crisp pixels) ---------- */
  function buildCity() {
    const w = Math.ceil(W / PX), h = Math.ceil(H / PX);
    city = document.createElement('canvas');
    city.width = w; city.height = h;
    cctx = city.getContext('2d');
    windows = []; chimneys = [];
    const layers = [
      { top: 0.52, spread: 0.2, body: '#22183d', edge: '#3a2a5e', win: ['#2ee6ff', '#6fb8d6'], dens: 0.03, near: false },
      { top: 0.66, spread: 0.18, body: '#140f26', edge: '#5b4520', win: ['#e8c477', '#e8c477', '#ffb35a', '#ff3fb4'], dens: 0.055, near: true }
    ];
    for (const L of layers) {
      let x = -2;
      while (x < w) {
        const bw = 5 + (Math.random() * 14 | 0);
        const bh = Math.round(h * (1 - L.top - Math.random() * L.spread));
        const y = h - bh;
        cctx.fillStyle = L.body;
        cctx.fillRect(x, y, bw, bh);
        // brass trim on the roof line of near buildings
        cctx.fillStyle = L.edge;
        cctx.fillRect(x, y, bw, 1);
        const roof = Math.random();
        const cx = x + (bw >> 1);
        cctx.fillStyle = L.body;
        if (roof < 0.2) { // dome
          const r = Math.max(2, bw >> 1) - 1;
          for (let k = 0; k <= r; k++) { const half = Math.round(Math.sqrt(r * r - k * k)); cctx.fillRect(cx - half, y - k, half * 2 + 1, 1); }
          if (L.near) { cctx.fillStyle = L.edge; cctx.fillRect(cx, y - r - 3, 1, 3); }
        } else if (roof < 0.38) { // spire
          for (let k = 0; k < bw; k += 2) cctx.fillRect(x + (k >> 1), y - (k >> 1), Math.max(1, bw - k), 1);
          cctx.fillRect(cx, y - (bw >> 1) - 5, 1, 5);
        } else if (roof < 0.55) { // stepped art-deco top
          cctx.fillRect(x + 1, y - 3, bw - 2, 3);
          cctx.fillRect(x + 3, y - 6, Math.max(1, bw - 6), 3);
          if (L.near) { cctx.fillStyle = L.edge; cctx.fillRect(x + 1, y - 3, bw - 2, 1); }
        } else if (roof < 0.7 && L.near) { // chimney
          const chx = x + 1 + (Math.random() * (bw - 3) | 0);
          cctx.fillRect(chx, y - 5, 2, 5);
          chimneys.push({ x: (chx + 1) * PX, y: (y - 5) * PX });
        } else if (roof < 0.78 && L.near && bw > 8) { // clock tower
          cctx.fillRect(cx - 2, y - 7, 5, 7);
          cctx.fillStyle = '#e8c477';
          cctx.fillRect(cx - 1, y - 5, 3, 3);
          cctx.fillStyle = L.body; cctx.fillRect(cx, y - 4, 1, 1);
        }
        // windows
        for (let wy = y + 2; wy < h - 1; wy += 3) {
          for (let wx = x + 1; wx < x + bw - 1; wx += 2) {
            if (Math.random() < L.dens) {
              const col = L.win[Math.random() * L.win.length | 0];
              cctx.fillStyle = col; cctx.fillRect(wx, wy, 1, 1);
              if (L.near) windows.push({ x: wx, y: wy, col, body: L.body });
            }
          }
        }
        x += bw + (Math.random() < 0.3 ? 1 : 0);
      }
    }
  }

  function resize() {
    W = innerWidth; H = innerHeight;
    for (const c of [bg, fx]) { c.width = W; c.height = H; }
    b.imageSmoothingEnabled = false;
    buildCity();
  }

  function newPart(anywhere) {
    return {
      x: Math.random() * W, y: anywhere ? Math.random() * H : H + 10,
      s: [2, 2, 3, 4, 4, 6][Math.random() * 6 | 0],
      vy: -(0.12 + Math.random() * 0.4), vx: (Math.random() - 0.5) * 0.2,
      c: COLS[Math.random() * COLS.length | 0], ph: Math.random() * 6.28
    };
  }

  function loop(t = 0) {
    b.clearRect(0, 0, W, H);
    // city + flickering windows
    if (city) {
      if (windows.length && Math.random() < 0.08) {
        const w = windows[Math.random() * windows.length | 0];
        w.on = !(w.on === undefined ? true : w.on);
        cctx.fillStyle = w.on ? w.col : w.body;
        cctx.fillRect(w.x, w.y, 1, 1);
      }
      b.drawImage(city, 0, 0, city.width * PX, city.height * PX);
    }
    // chimney smoke
    if (!reduce && chimneys.length && Math.random() < 0.25) {
      const c = chimneys[Math.random() * chimneys.length | 0];
      smoke.push({ x: c.x, y: c.y, r: 6, a: 0.22, vx: 0.15 + Math.random() * 0.2, vy: -0.35 - Math.random() * 0.3 });
    }
    for (let i = smoke.length - 1; i >= 0; i--) {
      const s = smoke[i];
      s.x += s.vx; s.y += s.vy; s.r += 0.12; s.a -= 0.0012;
      if (s.a <= 0) { smoke.splice(i, 1); continue; }
      b.globalAlpha = s.a; b.fillStyle = '#4a3a66';
      const r = Math.round(s.r / PX) * PX;
      b.fillRect(Math.round(s.x / PX) * PX - r, Math.round(s.y / PX) * PX - r, r * 2, r * 2);
    }
    b.globalAlpha = 1;
    // toxic undercity fog, waving at the bottom
    for (let k = 0; k < 3; k++) {
      const fx0 = W * (0.2 + 0.3 * k) + Math.sin(t / (3000 + k * 900) + k) * W * 0.12;
      const g = b.createRadialGradient(fx0, H, 0, fx0, H, H * 0.45);
      g.addColorStop(0, k === 1 ? 'rgba(180,76,255,0.16)' : 'rgba(140,255,74,0.14)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      b.fillStyle = g; b.fillRect(0, H * 0.4, W, H * 0.6);
    }
    // shimmer particles
    for (const p of parts) {
      p.y += p.vy; p.x += p.vx + Math.sin(t / 2000 + p.ph) * 0.15;
      if (p.y < -10) Object.assign(p, newPart(false));
      b.globalAlpha = 0.25 + 0.4 * (0.5 + 0.5 * Math.sin(t / 450 + p.ph));
      b.fillStyle = p.c;
      b.fillRect(p.x | 0, p.y | 0, p.s, p.s);
    }
    b.globalAlpha = 1;
    // sparks (overlay canvas)
    f.clearRect(0, 0, W, H);
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.13; s.vx *= 0.985; s.life--;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      f.globalAlpha = Math.min(1, s.life / 25);
      f.fillStyle = s.c;
      f.fillRect(s.x | 0, s.y | 0, s.s, s.s);
    }
    f.globalAlpha = 1;
    requestAnimationFrame(loop);
  }

  F.init = () => {
    bg = document.getElementById('bg'); fx = document.getElementById('fx');
    b = bg.getContext('2d'); f = fx.getContext('2d');
    resize(); addEventListener('resize', resize);
    const n = reduce ? 12 : Math.min(70, Math.round(W * H / 18000));
    for (let i = 0; i < n; i++) parts.push(newPart(true));
    requestAnimationFrame(loop);
  };

  F.burst = (x, y, n = 24, cols = COLS) => {
    if (reduce) n = Math.min(n, 8);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 5;
      sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2.5, s: Math.random() < 0.3 ? 6 : 4, c: cols[Math.random() * cols.length | 0], life: 40 + Math.random() * 30 });
    }
  };
  F.burstEl = (el, n, cols) => { if (!el) return; const r = el.getBoundingClientRect(); F.burst(r.left + r.width / 2, r.top + r.height / 2, n, cols); };
  F.fireworks = () => {
    for (let k = 0; k < 7; k++) setTimeout(() => {
      const x = W * (0.15 + Math.random() * 0.7), y = H * (0.2 + Math.random() * 0.4);
      F.burst(x, y, 40);
      if (k % 2 === 0) F.doodle(x, y);
    }, k * 220);
  };
  F.shake = el => { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };
  F.glitch = el => { if (!el) return; el.classList.remove('glitchhit'); void el.offsetWidth; el.classList.add('glitchhit'); };
  F.flash = type => {
    const d = document.createElement('div');
    d.className = 'flash ' + type;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 450);
  };

  /* ---------- neon graffiti doodles (draw themselves, then fade) ---------- */
  const SVGNS = 'http://www.w3.org/2000/svg';
  F.DOODLES = [
    'M25 4 L31 19 L47 19 L34 29 L39 45 L25 35 L11 45 L16 29 L3 19 L19 19 Z', // star
    'M4 30 Q14 8 24 30 T44 30',                                       // squiggle
    'M4 26 L40 26 M28 14 L42 26 L28 38',                               // arrow
    'M25 6 C40 6 46 20 42 32 C38 44 14 46 8 34 C2 22 10 8 27 9',       // circle scribble
    'M4 40 L4 14 L16 26 L25 8 L34 26 L46 14 L46 40 Z',                 // crown
    'M25 44 C10 32 2 22 10 12 C16 5 24 10 25 16 C26 10 34 5 40 12 C48 22 40 32 25 44 Z', // heart
    'M10 6 L10 30 M10 40 L10 44 M26 6 L26 30 M26 40 L26 44 M40 6 L40 30 M40 40 L40 44' // !!!
  ];
  F.doodle = (x, y, color) => {
    if (reduce) return;
    const col = color || ['#ff3fb4', '#2ee6ff', '#8cff4a', '#e8c477'][Math.random() * 4 | 0];
    const size = 40 + Math.random() * 34;
    const svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 50 50');
    svg.setAttribute('class', 'doodle');
    svg.style.cssText = `left:${x - size / 2 + (Math.random() - 0.5) * 120}px;top:${y - size / 2 + (Math.random() - 0.5) * 70}px;width:${size}px;height:${size}px;transform:rotate(${(Math.random() - 0.5) * 50}deg);color:${col}`;
    const p = document.createElementNS(SVGNS, 'path');
    p.setAttribute('d', F.DOODLES[Math.random() * F.DOODLES.length | 0]);
    svg.appendChild(p);
    document.body.appendChild(svg);
    const len = p.getTotalLength ? p.getTotalLength() : 200;
    p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
    requestAnimationFrame(() => { p.style.strokeDashoffset = 0; });
    setTimeout(() => svg.classList.add('out'), 1100);
    setTimeout(() => svg.remove(), 1700);
  };
  F.doodleEl = (el, n = 2, color) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    for (let i = 0; i < n; i++) setTimeout(() => F.doodle(r.left + r.width / 2, r.top + r.height / 2, color), i * 120);
  };

  /* ---------- paint splat ---------- */
  F.splat = (el, color) => {
    if (!el || reduce) return;
    const r = el.getBoundingClientRect();
    const col = color || (Math.random() < 0.5 ? '#ff3fb4' : '#2ee6ff');
    const pts = [];
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, d = 18 + Math.random() * 14 + (i % 3 === 0 ? 10 : 0);
      pts.push(`${50 + Math.cos(a) * d},${50 + Math.sin(a) * d}`);
    }
    const drops = Array.from({ length: 6 }, () => {
      const a = Math.random() * Math.PI * 2, d = 38 + Math.random() * 10;
      return `<circle cx="${50 + Math.cos(a) * d}" cy="${50 + Math.sin(a) * d}" r="${1.5 + Math.random() * 3}"/>`;
    }).join('');
    const svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('class', 'splat');
    const size = Math.max(90, Math.min(r.height * 1.6, 180));
    svg.style.cssText = `left:${r.left + r.width / 2 - size / 2}px;top:${r.top + r.height / 2 - size / 2}px;width:${size}px;height:${size}px;color:${col}`;
    svg.innerHTML = `<polygon points="${pts.join(' ')}"/>${drops}`;
    document.body.appendChild(svg);
    setTimeout(() => svg.remove(), 900);
  };

  /* ---------- pixel sprites ---------- */
  F.sprite = (canvas, rows, pal) => {
    const c = canvas.getContext('2d');
    canvas.width = rows[0].length; canvas.height = rows.length;
    c.clearRect(0, 0, canvas.width, canvas.height);
    rows.forEach((r, y) => [...r].forEach((ch, x) => { if (pal[ch]) { c.fillStyle = pal[ch]; c.fillRect(x, y, 1, 1); } }));
  };
  F.PAL = { K: '#10162e', H: '#e8c477', G: '#3fbf6a', L: '#8dffb0', W: '#ffffff', E: '#10162e', D: '#1f7a44', R: '#ff7aa8', P: '#ff3fb4', V: '#b44cff', Y: '#e8c477' };
  // Zmajček, the Ljubljana dragon
  F.DRAGON = [
    '...H........H...',
    '...HH......HH...',
    '....KKKKKKKK....',
    '...KGGGGGGGGK...',
    '..KGGLGGGGLGGK..',
    '..KGWEGGGGWEGK..',
    '..KGEEGGGGEEGK..',
    '..KRGGDGGDGGRK..',
    '...KGGGGGGGGK...',
    'PP..KKGGGGKK..PP',
    'PVP.KGYYYYGK.PVP',
    '.PVPKGYYYYGKPVP.',
    '..PPKGYYYYGKPP..',
    '....KGGYYGGK....',
    '....KGK..KGK.GG.',
    '....KKK..KKK..G.'
  ];
  F.DRAGON_BLINK = F.DRAGON.map((r, i) => i === 5 ? '..KGGGGGGGGGGK..' : i === 6 ? '..KGKKGGGGKKGK..' : r);

  // Draw the dragon and make it blink now and then
  F.dragon = canvas => {
    if (!canvas) return;
    F.sprite(canvas, F.DRAGON, F.PAL);
    clearInterval(canvas._blink);
    canvas._blink = setInterval(() => {
      if (!document.body.contains(canvas)) return clearInterval(canvas._blink);
      F.sprite(canvas, F.DRAGON_BLINK, F.PAL);
      setTimeout(() => F.sprite(canvas, F.DRAGON, F.PAL), 160);
    }, 3200 + Math.random() * 1500);
  };
})();
