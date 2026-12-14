/* ==========================================================================
   GRAMMAR BOOK (Slovnica) pages. SQ.addNotes([{ id, icon, title, en, html }])
   Plain HTML. Useful classes: gtable (table), hlbox (highlight box), em (pink text).
   ========================================================================== */
SQ.addNotes([
{
  id: "skloni", icon: "🔮", title: "Šest sklonov", en: "The six cases",
  html: `
  <p>Slovenian nouns change their ending depending on their role in the sentence. Each case has a <b>question</b> that helps you find it.</p>
  <div class="hlbox">Not sure which case to use? Go through <button class="chip cg-link" data-note="kateri-sklon">🧭 Kateri sklon?</button> step by step, or open a case for when to use it, tricks and common mistakes: <button class="chip cg-link" data-note="sklon-nom">1.</button> <button class="chip cg-link" data-note="sklon-gen">2.</button> <button class="chip cg-link" data-note="sklon-dat">3.</button> <button class="chip cg-link" data-note="sklon-acc">4.</button> <button class="chip cg-link" data-note="sklon-loc">5.</button> <button class="chip cg-link" data-note="sklon-ins">6.</button></div>
  <table class="gtable">
    <tr><th>Sklon</th><th>Vprašanje</th><th>Kdaj?</th><th>Primer</th></tr>
    <tr><td><b>1. imenovalnik</b></td><td>kdo? kaj?</td><td>subject, basic form</td><td>To je <em>mama</em>.</td></tr>
    <tr><td><b>2. rodilnik</b></td><td>koga? česa?</td><td>negation, quantities, brez, do, iz, od, z/s (from), blizu, zaradi</td><td>Nimam <em>časa</em>. Brez <em>kave</em>.</td></tr>
    <tr><td><b>3. dajalnik</b></td><td>komu? čemu?</td><td>to whom; k/h, proti; všeč</td><td>Grem k <em>mami</em>. Všeč mi je.</td></tr>
    <tr><td><b>4. tožilnik</b></td><td>koga? kaj?</td><td>direct object; v/na + direction (kam?), za, čez</td><td>Vidim <em>mamo</em>. Grem v <em>trgovino</em>.</td></tr>
    <tr><td><b>5. mestnik</b></td><td>o kom? o čem?</td><td>ONLY with prepositions: v, na (kje?), o, pri, po</td><td>Sem v <em>trgovini</em>. Pri <em>mami</em>.</td></tr>
    <tr><td><b>6. orodnik</b></td><td>s kom? s čim?</td><td>z/s (with), pred, za, nad, pod, med</td><td>Grem z <em>mamo</em>. Pred <em>kinom</em>.</td></tr>
  </table>
  <div class="hlbox"><b>Kje? vs. kam?</b> Location (kje?) takes the <b>mestnik</b>: <i>sem v službi</i>. Direction (kam?) takes the <b>tožilnik</b>: <i>grem v službo</i>.</div>
  <h3>Končnice: ednina (singular)</h3>
  <table class="gtable">
    <tr><th></th><th>moški: brat / stol</th><th>ženski: hiša</th><th>srednji: mesto / morje</th><th>ženski: stvar</th></tr>
    <tr><td>1.</td><td>brat / stol</td><td>hiš<em>a</em></td><td>mest<em>o</em> / morj<em>e</em></td><td>stvar</td></tr>
    <tr><td>2.</td><td>brat<em>a</em> / stol<em>a</em></td><td>hiš<em>e</em></td><td>mest<em>a</em></td><td>stvar<em>i</em></td></tr>
    <tr><td>3.</td><td>brat<em>u</em></td><td>hiš<em>i</em></td><td>mest<em>u</em></td><td>stvar<em>i</em></td></tr>
    <tr><td>4.</td><td>brat<em>a</em> (živo) / stol (neživo)</td><td>hiš<em>o</em></td><td>mest<em>o</em> / morj<em>e</em></td><td>stvar</td></tr>
    <tr><td>5.</td><td>o brat<em>u</em></td><td>o hiš<em>i</em></td><td>o mest<em>u</em></td><td>o stvar<em>i</em></td></tr>
    <tr><td>6.</td><td>z brat<em>om</em> · s ključ<em>em</em></td><td>s hiš<em>o</em></td><td>z mest<em>om</em> · z morj<em>em</em></td><td>s stvar<em>jo</em></td></tr>
  </table>
  <div class="hlbox">After c, č, š, ž, j (a "soft" stem) <b>-om → -em</b> and <b>-ov → -ev</b>: s ključem, s prijateljem, ključev.</div>
  <h3>Končnice: množina (plural)</h3>
  <table class="gtable">
    <tr><th></th><th>moški: stoli</th><th>ženski: hiše</th><th>srednji: mesta</th></tr>
    <tr><td>1.</td><td>stol<em>i</em></td><td>hiš<em>e</em></td><td>mest<em>a</em></td></tr>
    <tr><td>2.</td><td>stol<em>ov</em></td><td>hiš (no ending)</td><td>mest (no ending)</td></tr>
    <tr><td>3.</td><td>stol<em>om</em></td><td>hiš<em>am</em></td><td>mest<em>om</em></td></tr>
    <tr><td>4.</td><td>stol<em>e</em></td><td>hiš<em>e</em></td><td>mest<em>a</em></td></tr>
    <tr><td>5.</td><td>o stol<em>ih</em></td><td>o hiš<em>ah</em></td><td>o mest<em>ih</em></td></tr>
    <tr><td>6.</td><td>s stol<em>i</em></td><td>s hiš<em>ami</em></td><td>z mest<em>i</em></td></tr>
  </table>
  <p class="dim">Tip: in the Skloni mode, click any noun in the list to see its complete table.</p>`
},
{
  id: "predlogi", icon: "🧭", title: "Predlogi in skloni", en: "Prepositions & which case they take",
  html: `
  <table class="gtable">
    <tr><th>Sklon</th><th>Predlogi</th><th>Primeri</th></tr>
    <tr><td>rodilnik</td><td>brez, do, iz, od, z/s (from), blizu, zraven, mimo, zaradi</td><td>brez sladkorja · do centra · iz Ljubljane · s pošte · od mame</td></tr>
    <tr><td>dajalnik</td><td>k/h, proti, kljub</td><td>k zdravniku · h kolegu · proti morju · kljub dežju</td></tr>
    <tr><td>tožilnik</td><td>v, na (kam?), za (for), čez, skozi, po (to fetch), med/pred/nad/pod (with movement)</td><td>grem v trgovino · na morje · hvala za pomoč · čez cesto · grem po kruh</td></tr>
    <tr><td>mestnik</td><td>v, na (kje?), o, pri, po</td><td>v trgovini · na morju · o filmu · pri mami · po službi</td></tr>
    <tr><td>orodnik</td><td>z/s (with), pred, za (behind), nad, pod, med (location · during)</td><td>z mamo · pred kinom · za hišo · pod mizo · med tednom</td></tr>
  </table>
  <div class="hlbox">Which case <b>v, na, pred, za, pod, nad, med, z/s, po</b> take depends on <b>kje? / kam?</b> or on their meaning. See <button class="chip cg-link" data-note="kateri-sklon">🧭 Kateri sklon?</button></div>
  <h3>V ali na?</h3>
  <p>Most closed spaces and cities take <b>v</b>: v trgovini, v Ljubljani, v službi. Open areas, events and some institutions take <b>na</b>: na pošti, na morju, na koncertu, na fakulteti, na Bledu. You have to learn which one each place takes.</p>
  <table class="gtable">
    <tr><th></th><th>kje? (mestnik)</th><th>kam? (tožilnik)</th><th>od kod? (rodilnik)</th></tr>
    <tr><td>v-place</td><td>v šoli</td><td>v šolo</td><td><b>iz</b> šole</td></tr>
    <tr><td>na-place</td><td>na pošti</td><td>na pošto</td><td><b>s</b> pošte / <b>z</b> morja</td></tr>
    <tr><td>person</td><td>pri mami</td><td>k mami</td><td><b>od</b> mame</td></tr>
  </table>`
},
{
  id: "sz", icon: "🔤", title: "s ali z? k ali h?", en: "Choosing s/z and k/h",
  html: `
  <h3>s / z</h3>
  <p>Use <b>s</b> before the voiceless consonants <b>p, t, k, c, č, f, h, s, š</b>. Use <b>z</b> everywhere else (vowels and the other consonants).</p>
  <p>s <em>p</em>som · s <em>k</em>ruhom · s <em>s</em>ladkorjem · s <em>š</em>efom · z <em>m</em>amo · z <em>a</em>vtom · z <em>v</em>lakom · z <em>m</em>lekom</p>
  <div class="hlbox">Memory trick: <b>"ta suhi škafec pušča"</b>. The consonants in this phrase (t, s, h, š, k, f, c, p, č) take <b>s</b>.</div>
  <h3>k / h</h3>
  <p>Use <b>h</b> only before <b>k</b> and <b>g</b>. Everywhere else, use <b>k</b>.</p>
  <p>h <em>k</em>olegu · h <em>g</em>ospe · k mami · k zdravniku · k Ani</p>`
},
{
  id: "casi", icon: "⏳", title: "Časi", en: "Present, past & future",
  html: `
  <h3>Sedanjik (present)</h3>
  <p>Take the stem from the "jaz" form and add the endings:</p>
  <table class="gtable">
    <tr><th></th><th>ednina</th><th>dvojina</th><th>množina</th></tr>
    <tr><td>1.</td><td>dela<em>m</em></td><td>dela<em>va</em></td><td>dela<em>mo</em></td></tr>
    <tr><td>2.</td><td>dela<em>š</em></td><td>dela<em>ta</em></td><td>dela<em>te</em></td></tr>
    <tr><td>3.</td><td>dela</td><td>dela<em>ta</em></td><td>dela<em>jo</em></td></tr>
  </table>
  <p>Three types: <b>-am</b> (delam), <b>-em</b> (pišem), <b>-im</b> (govorim). Same endings for all three.</p>
  <h3>Preteklik (past) = biti + deležnik na -l</h3>
  <table class="gtable">
    <tr><th></th><th>ednina</th><th>dvojina</th><th>množina</th></tr>
    <tr><td>1.</td><td><em>sem</em> delal / delala</td><td><em>sva</em> delala / delali</td><td><em>smo</em> delali / delale</td></tr>
    <tr><td>2.</td><td><em>si</em> delal / delala</td><td><em>sta</em> delala / delali</td><td><em>ste</em> delali / delale</td></tr>
    <tr><td>3.</td><td><em>je</em> delal / delala / delalo</td><td><em>sta</em> delala / delali</td><td><em>so</em> delali / delale</td></tr>
  </table>
  <p>The participle agrees with the <b>gender and number</b> of the subject: on je delal, ona je delala, midve sva delali, one so delale.</p>
  <h3>Prihodnjik (future) = bom + deležnik na -l</h3>
  <table class="gtable">
    <tr><th></th><th>ednina</th><th>dvojina</th><th>množina</th></tr>
    <tr><td>1.</td><td><em>bom</em> delal</td><td><em>bova</em> delala</td><td><em>bomo</em> delali</td></tr>
    <tr><td>2.</td><td><em>boš</em> delal</td><td><em>bosta</em> delala</td><td><em>boste</em> delali</td></tr>
    <tr><td>3.</td><td><em>bo</em> delal</td><td><em>bosta</em> delala</td><td><em>bodo</em> delali</td></tr>
  </table>
  <div class="hlbox"><b>biti</b> is special: future = <b>bom, boš, bo …</b> on its own (Jutri bom doma), never "bom bil".</div>
  <h3>Nepravilni glagoli (irregular)</h3>
  <p>iti: grem … gredo · šel, šla &nbsp;|&nbsp; jesti: jem, ješ, je, jemo, jeste, jedo · jedel, jedla &nbsp;|&nbsp; vedeti: vem … vedo &nbsp;|&nbsp; dati: dam, daš, da … dajo &nbsp;|&nbsp; priti: pridem · prišel, prišla &nbsp;|&nbsp; reči: rečem · rekel, rekla</p>
  <h3>Se + biti (word order)</h3>
  <p>Short words (clitics) take the second position: <b>sem/si/sva/smo… + se</b>, but <b>se + je</b>: Včeraj <em>sem se</em> učil. Včeraj <em>se je</em> učil. Jutri <em>se bom</em> učil.</p>`
},
{
  id: "dvojina", icon: "👥", title: "Dvojina", en: "The dual",
  html: `
  <p>Slovenian has a special form for exactly <b>two</b> people or things. It's one of the language's most famous features.</p>
  <table class="gtable">
    <tr><th></th><th>moški / mešano</th><th>ženski</th><th>biti</th><th>delati</th></tr>
    <tr><td>we two</td><td>midva</td><td>midve</td><td>sva</td><td>delava</td></tr>
    <tr><td>you two</td><td>vidva</td><td>vidve</td><td>sta</td><td>delata</td></tr>
    <tr><td>they two</td><td>onadva</td><td>onidve</td><td>sta</td><td>delata</td></tr>
  </table>
  <p>Nouns too: <b>en</b> avto, <b>dva</b> avt<em>a</em>, <b>ena</b> kava, <b>dve</b> kav<em>i</em>, <b>eno</b> pivo, <b>dve</b> piv<em>i</em>.</p>
  <p>Everyday use: <i>Greva na kavo?</i> (Shall we two go for coffee?) · <i>Se vidiva jutri!</i> (See you tomorrow, said to one person.)</p>
  <div class="hlbox">Past tense: midva sva delal<em>a</em> (m), midve sva delal<em>i</em> (f).</div>`
},
{
  id: "stevila", icon: "🔢", title: "Števila in samostalniki", en: "Numbers change the noun",
  html: `
  <table class="gtable">
    <tr><th>število</th><th>moški</th><th>ženski</th><th>srednji</th></tr>
    <tr><td>1</td><td>en avto</td><td>ena kava</td><td>eno pivo</td></tr>
    <tr><td>2 (dvojina)</td><td>dva avta</td><td>dve kavi</td><td>dve pivi</td></tr>
    <tr><td>3, 4 (množina)</td><td>trije / štirje avti</td><td>tri / štiri kave</td><td>tri / štiri piva</td></tr>
    <tr><td>5+ (rodilnik množine)</td><td>pet avtov</td><td>pet kav</td><td>pet piv</td></tr>
  </table>
  <p>The same goes for <b>veliko, malo, koliko</b>: veliko ljudi, malo časa, koliko kav?</p>
  <h3>Ura (telling the time)</h3>
  <p>Koliko je ura? Ura je <b>pet</b>. Ob <b>petih</b> (at five). <b>Četrt na šest</b> = 5:15. <b>Pol šestih</b> = 5:30 (half <i>to</i> six!). <b>Tri četrt na šest</b> = 5:45.</p>`
},
{
  id: "rad", icon: "💜", title: "Rad, rada & všeč", en: "Liking things",
  html: `
  <h3>imeti rad / rad + glagol</h3>
  <p><b>rad</b> agrees with the speaker: moški <b>rad</b>, ženska <b>rada</b>, množina <b>radi / rade</b>.</p>
  <p>Rad <em>imam</em> kavo. (I like coffee) · Rada <em>berem</em>. (I [f] like reading) · Radi hodimo v hribe.</p>
  <h3>všeč (to be pleasing)</h3>
  <p>The person who likes takes the <b>dajalnik</b> and the thing liked is the subject:</p>
  <p><em>Mi</em> je všeč. (I like it) · <em>Ti</em> je všeč? · <em>Mami</em> je všeč kava. · Ni mi všeč. (I don't like it)</p>
  <div class="hlbox">Pronouns in the dative: mi, ti, mu (him), ji (her), nama, vama, jima, nam, vam, jim.</div>`
},
{
  id: "zanikanje", icon: "🚫", title: "Zanikanje", en: "Negation",
  html: `
  <p>Put <b>ne</b> before the verb: Ne razumem. Ne vem. Ne grem.</p>
  <p><b>biti</b> and <b>imeti</b> have their own negative forms:</p>
  <table class="gtable">
    <tr><th></th><th>biti</th><th>imeti</th></tr>
    <tr><td>jaz</td><td>nisem</td><td>nimam</td></tr>
    <tr><td>ti</td><td>nisi</td><td>nimaš</td></tr>
    <tr><td>on / ona</td><td>ni</td><td>nima</td></tr>
    <tr><td>mi</td><td>nismo</td><td>nimamo</td></tr>
    <tr><td>oni</td><td>niso</td><td>nimajo</td></tr>
  </table>
  <div class="hlbox"><b>Important:</b> a direct object after a negation changes from tožilnik to <b>rodilnik</b>.<br>Imam čas → Nimam <em>časa</em>. · Vidim avto → Ne vidim <em>avta</em>. · Pijem kavo → Ne pijem <em>kave</em>.</div>
  <p>Past: Nisem delal. Future: Ne bom delal.</p>`
},
{
  id: "vid", icon: "🎯", title: "Glagolski vid", en: "Verb aspect (perfective vs. imperfective)",
  html: `
  <p>Most verbs come in pairs: an <b>imperfective</b> one (a process, a habit) and a <b>perfective</b> one (a finished, one-time action).</p>
  <table class="gtable">
    <tr><th>nedovršni (process / habit)</th><th>dovršni (done / once)</th></tr>
    <tr><td>kupovati: to be buying, to buy regularly</td><td>kupiti: to buy (once)</td></tr>
    <tr><td>pisati: to be writing</td><td>napisati: to write (and finish)</td></tr>
    <tr><td>delati: to be doing</td><td>narediti: to get done</td></tr>
    <tr><td>klicati: to be calling</td><td>poklicati: to make a call</td></tr>
    <tr><td>vračati se: to be returning</td><td>vrniti se: to come back</td></tr>
  </table>
  <p>Včeraj sem <em>pisal</em> poročilo (I was writing it). · Včeraj sem <em>napisal</em> poročilo (I finished it).</p>
  <div class="hlbox">Perfective verbs in the present often mean the near future or an action you're doing right now: <i>Takoj pridem!</i> (I'm coming right away!)</div>`
},
{
  id: "pogovorno", icon: "😎", title: "Pogovorno vs. knjižno", en: "Spoken vs. standard Slovenian",
  html: `
  <p>Everyday spoken Slovenian (especially in Ljubljana) drops vowels and shortens words. You'll hear these all the time:</p>
  <table class="gtable">
    <tr><th>knjižno (written)</th><th>pogovorno (spoken)</th></tr>
    <tr><td>jaz sem</td><td>jst sm</td></tr>
    <tr><td>kaj</td><td>kva</td></tr>
    <tr><td>koliko</td><td>kok</td></tr>
    <tr><td>zdaj</td><td>zdej</td></tr>
    <tr><td>malo</td><td>mal</td></tr>
    <tr><td>tako</td><td>tko</td></tr>
    <tr><td>dobro</td><td>dobr</td></tr>
    <tr><td>bilo je</td><td>blo je</td></tr>
    <tr><td>ali greš?</td><td>a greš?</td></tr>
    <tr><td>pojdi</td><td>pejt</td></tr>
    <tr><td>delal (pronounced)</td><td>"delau"</td></tr>
  </table>
  <div class="hlbox">A final <b>-l</b> in the past participle is pronounced like <b>-u</b>: <i>bil → "biu"</i>, <i>delal → "delau"</i>. But you write it with an l!</div>`
}
]);
