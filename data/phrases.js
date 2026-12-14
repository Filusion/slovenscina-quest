/* ==========================================================================
   EVERYDAY SENTENCES for the "Fraze" mode.
   SQ.addPhraseGroup({ id, icon, lvl, sl, en, items: [[slovensko, english, note?], ...] })
   Keep sentences short (up to ~11 words) so they also work as "build the sentence" puzzles.
   ========================================================================== */

SQ.addPhraseGroup({ id: "cafe", icon: "☕", lvl: "A1", sl: "V kavarni", en: "At the café", items: [
  ["Eno kavo z mlekom, prosim.", "One coffee with milk, please."],
  ["Lahko dobim kozarec vode?", "Can I get a glass of water?"],
  ["Je ta miza prosta?", "Is this table free?"],
  ["Račun, prosim.", "The bill, please."],
  ["Plačal bom s kartico.", "I'll pay by card.", "a woman says: plačala bom"],
  ["Še eno pivo, prosim.", "One more beer, please."],
  ["Kaj priporočate?", "What do you recommend?"],
  ["Imate brezalkoholno pivo?", "Do you have non-alcoholic beer?"],
  ["Za s seboj, prosim.", "To go, please."],
  ["Kje je stranišče?", "Where is the toilet?"],
  ["Vse je bilo odlično.", "Everything was excellent."],
  ["Kar obdržite drobiž.", "Keep the change."],
  ["Dva čaja in en sok, prosim.", "Two teas and one juice, please.", "dual: dva čaja"],
  ["Kakšno je geslo za wifi?", "What's the Wi-Fi password?"],
  ["Danes jaz častim.", "Today it's my treat."],
  ["Greva na kavo?", "Shall we (two) go for a coffee?", "dual: greva"]
]});

SQ.addPhraseGroup({ id: "shop", icon: "🛒", lvl: "A1", sl: "V trgovini", en: "In the shop", items: [
  ["Koliko stane to?", "How much does this cost?"],
  ["Iščem kruh.", "I'm looking for bread."],
  ["Kje so jajca?", "Where are the eggs?"],
  ["Ali potrebujete vrečko?", "Do you need a bag?"],
  ["Ne, hvala, imam svojo.", "No thanks, I have my own."],
  ["Je to v akciji?", "Is this on sale?"],
  ["Lahko plačam z gotovino?", "Can I pay in cash?"],
  ["Deset dek šunke, prosim.", "100 grams of ham, please."],
  ["Ali imate večjo številko?", "Do you have a bigger size?"],
  ["Samo gledam, hvala.", "I'm just looking, thanks."],
  ["Kdaj zaprete?", "When do you close?"],
  ["Ob nedeljah je zaprto.", "It's closed on Sundays."],
  ["To je predrago.", "That's too expensive."],
  ["Lahko to pomerim?", "Can I try this on?"],
  ["Ali lahko to vrnem?", "Can I return this?"]
]});

SQ.addPhraseGroup({ id: "smalltalk", icon: "🗨️", lvl: "A1", sl: "Klepet", en: "Small talk", items: [
  ["Od kod si?", "Where are you from?"],
  ["Že nekaj let živim v Sloveniji.", "I've been living in Slovenia for a few years."],
  ["Govoriš slovensko?", "Do you speak Slovenian?"],
  ["Malo govorim slovensko.", "I speak a little Slovenian."],
  ["Lahko govoriš malo počasneje?", "Can you speak a bit slower?"],
  ["Kaj si rekel?", "What did you say?", "to a woman: kaj si rekla?"],
  ["Ne razumem.", "I don't understand."],
  ["Kaj pomeni ta beseda?", "What does this word mean?"],
  ["Kako se to reče po slovensko?", "How do you say this in Slovenian?"],
  ["S čim se ukvarjaš?", "What do you do?"],
  ["Delam v pisarni.", "I work in an office."],
  ["Imaš brate ali sestre?", "Do you have brothers or sisters?"],
  ["Kaj rad počneš v prostem času?", "What do you like to do in your free time?"],
  ["Rad hodim v hribe.", "I like going to the mountains."],
  ["Kako si preživel vikend?", "How did you spend the weekend?"],
  ["Danes je lepo vreme.", "The weather is nice today."]
]});

SQ.addPhraseGroup({ id: "friends", icon: "🍻", lvl: "A2", sl: "S prijatelji", en: "With friends", items: [
  ["Kaj delaš danes zvečer?", "What are you doing tonight?"],
  ["Gremo na pijačo?", "Shall we go for a drink?"],
  ["Dobimo se ob osmih pred kinom.", "Let's meet at eight in front of the cinema."],
  ["Zamujam pet minut.", "I'm five minutes late."],
  ["Kje si?", "Where are you?"],
  ["Super ideja!", "Great idea!"],
  ["Danes ne morem, jutri pa lahko.", "I can't today, but tomorrow I can."],
  ["Pridi k nam na žar.", "Come over to ours for a barbecue."],
  ["Kako je bilo na zabavi?", "How was the party?"],
  ["Bilo je zelo zabavno.", "It was really fun."],
  ["Kdo še pride?", "Who else is coming?"],
  ["Kasneje ti pišem.", "I'll text you later."],
  ["Lepo, da si prišel.", "Nice that you came."],
  ["Gremo v soboto v hribe?", "Shall we go to the mountains on Saturday?"],
  ["Na zdravje!", "Cheers!"]
]});

SQ.addPhraseGroup({ id: "restaurant", icon: "🍽️", lvl: "A2", sl: "V restavraciji", en: "At the restaurant", items: [
  ["Mizo za dva, prosim.", "A table for two, please."],
  ["Lahko dobimo jedilni list?", "Can we get the menu?"],
  ["Kaj imate danes za kosilo?", "What do you have for lunch today?"],
  ["Zame zrezek s krompirjem, prosim.", "A schnitzel with potatoes for me, please."],
  ["Je to pekoče?", "Is this spicy?"],
  ["Sem vegetarijanec.", "I'm vegetarian.", "a woman says: vegetarijanka"],
  ["Brez čebule, prosim.", "Without onion, please."],
  ["Dober tek!", "Enjoy your meal!"],
  ["Bilo je zelo okusno.", "It was very tasty."],
  ["Lahko plačamo posebej?", "Can we pay separately?"],
  ["Ali to vsebuje oreščke?", "Does this contain nuts?"],
  ["Še malo kruha, prosim.", "A little more bread, please."],
  ["Mizo sem rezerviral za osmo uro.", "I booked a table for eight o'clock."]
]});

SQ.addPhraseGroup({ id: "weather", icon: "⛅", lvl: "A2", sl: "Vreme", en: "Weather talk", items: [
  ["Kakšno je vreme danes?", "What's the weather like today?"],
  ["Zunaj dežuje.", "It's raining outside."],
  ["Vzemi dežnik.", "Take an umbrella."],
  ["Jutri bo sončno.", "Tomorrow it will be sunny."],
  ["Danes je zelo vroče.", "It's very hot today."],
  ["Zebe me.", "I'm cold."],
  ["Ponoči je snežilo.", "It snowed during the night."],
  ["Napovedali so nevihto.", "They forecast a storm."],
  ["Poleti gremo na morje.", "In summer we go to the seaside."],
  ["Pozimi rad smučam.", "In winter I like to ski."],
  ["Kakšna megla!", "What fog!"],
  ["Burja močno piha.", "The bora wind is blowing hard."],
  ["Toča je uničila vrt.", "Hail destroyed the garden."]
]});

SQ.addPhraseGroup({ id: "neighbours", icon: "🏠", lvl: "A2", sl: "Sosedje in dom", en: "Neighbours & home", items: [
  ["Dober dan, sosed!", "Good day, neighbour!"],
  ["Ali mi lahko posodite vrtalnik?", "Could you lend me a drill?"],
  ["Oprostite za hrup.", "Sorry about the noise."],
  ["Kdaj odvažajo smeti?", "When is the rubbish collected?"],
  ["Za vas je prišel paket.", "A package arrived for you."],
  ["Bom zalival vaše rože.", "I'll water your flowers."],
  ["Dvigalo spet ne dela.", "The elevator isn't working again."],
  ["Najemnino plačam do petega v mesecu.", "I pay the rent by the fifth of the month."],
  ["Pokvaril se je bojler.", "The water heater broke."],
  ["Ključe sem pozabil doma.", "I forgot my keys at home."],
  ["Vas lahko pokličem, če kaj potrebujem?", "Can I call you if I need something?"],
  ["Pridite na kavo!", "Come over for coffee!"]
]});

SQ.addPhraseGroup({ id: "doctor", icon: "🩺", lvl: "A2", sl: "Pri zdravniku", en: "At the doctor's", items: [
  ["Rad bi se naročil pri zdravniku.", "I'd like to make a doctor's appointment.", "a woman says: rada bi se naročila"],
  ["Boli me grlo.", "My throat hurts."],
  ["Že tri dni imam vročino.", "I've had a fever for three days."],
  ["Potrebujem bolniško.", "I need sick leave."],
  ["Ste alergični na kaj?", "Are you allergic to anything?"],
  ["Kje je najbližja lekarna?", "Where is the nearest pharmacy?"],
  ["Vzemite eno tableto dvakrat na dan.", "Take one pill twice a day."],
  ["Imate napotnico?", "Do you have a referral?"],
  ["Počutim se bolje.", "I feel better."],
  ["Slabo mi je.", "I feel sick."],
  ["Pokličite rešilca!", "Call an ambulance!"],
  ["Imam termin ob desetih.", "I have an appointment at ten."]
]});

SQ.addPhraseGroup({ id: "travel", icon: "🚆", lvl: "A2", sl: "Na poti", en: "Getting around", items: [
  ["Ena povratna vozovnica za Maribor, prosim.", "One return ticket to Maribor, please."],
  ["Kdaj pelje naslednji vlak?", "When does the next train leave?"],
  ["S katerega perona odpelje?", "From which platform does it leave?"],
  ["Vlak ima zamudo.", "The train is delayed."],
  ["Ali ta avtobus pelje v center?", "Does this bus go to the centre?"],
  ["Kje moram izstopiti?", "Where do I have to get off?"],
  ["Kako pridem do železniške postaje?", "How do I get to the train station?"],
  ["Pojdite naravnost in nato levo.", "Go straight and then left."],
  ["Je daleč?", "Is it far?"],
  ["Peš je deset minut.", "It's ten minutes on foot."],
  ["Imam rezervacijo na ime Novak.", "I have a reservation under the name Novak."],
  ["Na avtocesti je gneča.", "There's a traffic jam on the motorway."],
  ["Ne pozabi kupiti vinjete.", "Don't forget to buy the vignette."],
  ["Kje lahko parkiram?", "Where can I park?"]
]});

SQ.addPhraseGroup({ id: "work", icon: "💼", lvl: "A2", sl: "V službi", en: "At work", items: [
  ["Sestanek je ob devetih.", "The meeting is at nine."],
  ["Mi lahko to pošlješ po e-pošti?", "Can you send me this by email?"],
  ["Do petka moram končati projekt.", "I have to finish the project by Friday."],
  ["Danes delam od doma.", "I'm working from home today."],
  ["Grem na malico.", "I'm going on my lunch break."],
  ["Kdo je odgovoren za to?", "Who is responsible for this?"],
  ["Imaš minutko?", "Do you have a minute?"],
  ["Se lahko jutri pogovoriva?", "Can we (two) talk tomorrow?"],
  ["Naslednji teden sem na dopustu.", "Next week I'm on holiday."],
  ["Računalnik mi spet ne dela.", "My computer isn't working again."],
  ["Hvala za pomoč.", "Thanks for the help."],
  ["Kako napreduje projekt?", "How is the project going?"],
  ["Bom preveril in ti sporočil.", "I'll check and let you know."]
]});

SQ.addPhraseGroup({ id: "chat", icon: "📱", lvl: "B1", sl: "Sporočila in chat", en: "Texting & chat (colloquial)", items: [
  ["A greš na kavo?", "Are you coming for a coffee?", "colloquial 'a' = 'ali'"],
  ["Zdej ne morem, sem v službi.", "I can't now, I'm at work.", "zdej = zdaj"],
  ["Ful dobr je blo!", "It was really good!", "= Zelo dobro je bilo!"],
  ["Sem že na poti.", "I'm already on my way."],
  ["Pa se vidimo!", "See you then!"],
  ["Nč hudga.", "No big deal.", "= Nič hudega."],
  ["Kok je ura?", "What time is it?", "= Koliko je ura?"],
  ["Lej, kaj sem našel.", "Look what I found."],
  ["Ne vem no, bomo videli.", "Dunno, we'll see."],
  ["Pokliči me, ko boš lahko.", "Call me when you can."],
  ["Js grem domov.", "I'm going home.", "js = jaz"],
  ["Sporoči mi, ko prideš.", "Let me know when you arrive."],
  ["Komaj čakam vikend!", "I can't wait for the weekend!"],
  ["Danes se mi ne da.", "I can't be bothered today."],
  ["Sori, nisem videl sporočila.", "Sorry, I didn't see the message."],
  ["Itak da pridem!", "Of course I'm coming!"]
]});

SQ.addPhraseGroup({ id: "feelings", icon: "💜", lvl: "B1", sl: "Čustva", en: "Feelings", items: [
  ["Danes sem malo utrujen.", "I'm a bit tired today."],
  ["Zelo sem vesel zate.", "I'm very happy for you."],
  ["Ne skrbi, bo že.", "Don't worry, it'll be fine."],
  ["Vse bo v redu.", "Everything will be okay."],
  ["Pogrešam dom.", "I miss home."],
  ["Ponosen sem nate.", "I'm proud of you."],
  ["Zakaj si jezen?", "Why are you angry?"],
  ["Gre mi na živce.", "It gets on my nerves."],
  ["Hvala, ker si tukaj.", "Thanks for being here."],
  ["Lepo mi je s tabo.", "I love being with you."],
  ["Kako se počutiš?", "How do you feel?"],
  ["Ne bodi žalosten.", "Don't be sad."],
  ["Komaj sem čakal, da te vidim.", "I couldn't wait to see you."]
]});

SQ.addPhraseGroup({ id: "office", icon: "🏛️", lvl: "B1", sl: "Na uradu", en: "At the office (bureaucracy)", items: [
  ["Prišel sem po potrdilo.", "I came for a certificate."],
  ["Kje dobim ta obrazec?", "Where do I get this form?"],
  ["Izpolnite obrazec in ga podpišite.", "Fill in the form and sign it."],
  ["Potrebujem kopijo potnega lista.", "I need a copy of the passport."],
  ["Koliko časa traja postopek?", "How long does the procedure take?"],
  ["Kolikšna je pristojbina?", "How much is the fee?"],
  ["Prijaviti moram nov naslov.", "I have to register a new address."],
  ["Vlogo lahko oddate tudi prek e-uprave.", "You can also submit the application via e-uprava."],
  ["Manjka še vaš podpis.", "Your signature is still missing."],
  ["Kdaj bo dovoljenje pripravljeno?", "When will the permit be ready?"],
  ["Ali moram vzeti številko?", "Do I have to take a number?"]
]});
