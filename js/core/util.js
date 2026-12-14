/* Small helpers: randomness, answer checking, Slovenian preposition rules. */
(function () {
  const U = SQ.util = {};

  U.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  U.shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  U.pick = a => a[Math.random() * a.length | 0];
  U.sample = (a, n) => U.shuffle(a).slice(0, n);
  U.uniq = a => [...new Set(a)];
  U.cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  U.clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // Normalise an answer: lower case, drop punctuation, collapse spaces
  U.norm = s => String(s).toLowerCase()
    .replace(/[.,!?¡¿;:"“”„'’()\-–—…]/g, ' ')
    .replace(/\s+/g, ' ').trim();
  // Remove diacritics (č→c, š→s, ž→z, ć→c, đ→d)
  U.deDia = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  // "živjo / zdravo" -> ["živjo", "zdravo"]
  U.alts = s => String(s).split(/\s*\/\s*/).map(x => x.trim()).filter(Boolean);

  /* Compare a typed answer with the accepted answers.
     ok:true, exact:false means only the diacritics were wrong (accepted with a warning). */
  U.check = (input, accepted) => {
    const n = U.norm(input);
    if (!n) return { ok: false };
    for (const a of accepted) if (U.norm(a) === n) return { ok: true, exact: true, match: a };
    const d = U.deDia(n);
    for (const a of accepted) if (U.deDia(U.norm(a)) === d) return { ok: true, exact: false, match: a };
    return { ok: false };
  };

  // s/z rule: "s" before voiceless consonants (p, t, k, c, č, f, h, s, š), otherwise "z"
  U.sz = word => 'ptkcčfhsš'.includes(U.norm(word).charAt(0)) ? 's' : 'z';
  // k/h rule: "h" before k and g, otherwise "k"
  U.kh = word => 'kg'.includes(U.norm(word).charAt(0)) ? 'h' : 'k';

  U.today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  U.dayDiff = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  U.daysBack = n => { const d = new Date(); d.setDate(d.getDate() - n); return U.today(d); };
})();
