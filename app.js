{
const $ = s => document.querySelector(s), app = $('#app'), KEY = 'toeic1';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const framed = self !== top;                       // aperçu intégré : pas d'installation, de partage ni de calendrier
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const installed = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
const PACE = { 10: [5, 3], 20: [10, 5], 30: [17, 8] }; // minutes : [nouveaux mots, nouvelles questions]

const blank = () => ({ v: 1, set: { name: '', exam: '', goal: 20, speak: true, hour: '1930', photo: '' }, cards: {}, log: {}, read: {}, own: [], ready: false });
let st = blank();
const valid = o => o && o.v === 1 && ['set', 'cards', 'log', 'read'].every(k => o[k] && typeof o[k] === 'object') && Array.isArray(o.own);
try { const o = JSON.parse(localStorage.getItem(KEY)); if (valid(o)) st = { ...blank(), ...o, set: { ...blank().set, ...o.set } }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); return true; } catch { toast('Enregistrement impossible sur cet appareil'); return false; } };

const today = () => SRS.dayOf();
const examDay = () => SRS.isoToDay(st.set.exam);
const log = (d = today()) => st.log[d] || { r: 0, ok: 0, nv: 0, ng: 0, t: 0, rd: 0 };
const bump = o => { const l = { ...log() }; for (const k in o) l[k] += o[k]; st.log[today()] = l; };
const fmtDay = d => new Date(d * 864e5).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const span = n => n < 31 ? n + ' j' : (n / 30.4).toFixed(1).replace('.', ',').replace(',0', '') + ' mois';
const pl = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Vocabulaire : on alterne les thèmes, ses propres mots passent en premier
const mixed = [];
for (let i = 0; mixed.length < VOCAB.length; i++) for (const t of THEMES) { const v = VOCAB.filter(x => x.theme === t)[i]; if (v) mixed.push(v); }
const gmixed = [];
for (let i = 0; gmixed.length < GRAMMAR.length; i++) for (const t of GTHEMES) { const v = GRAMMAR.filter(x => x.theme === t)[i]; if (v) gmixed.push(v); }
const words = () => [...st.own.map(o => ({ ...o, type: 'v', theme: 'Mes mots' })), ...mixed];
const allItems = () => [...words(), ...gmixed];

function plan() {
  const t = today(), l = log(), [nv, ng] = PACE[st.set.goal];
  const due = allItems().filter(x => st.cards[x.id]?.due <= t)
    .sort((a, b) => R(a.id) - R(b.id));             // les plus proches de l'oubli d'abord
  const newV = words().filter(x => !st.cards[x.id]).slice(0, Math.max(0, nv - l.nv));
  const newG = gmixed.filter(x => !st.cards[x.id]).slice(0, Math.max(0, ng - l.ng));
  return { due, newV, newG };
}
const R = (id, plus = 0) => { const c = st.cards[id]; return SRS.recall(Math.max(0, today() - c.last) + plus, c.s); };
function streak() { let d = today(), n = 0; if (!st.log[d]) d--; while (st.log[d]) { n++; d--; } return n; }

/* ---------- Mascotte ---------- */
const FACE = `<svg viewBox="0 0 320 400" aria-hidden="true"><ellipse cx="160" cy="200" rx="154" ry="194" fill="#fff"/><ellipse cx="160" cy="200" rx="142" ry="182" fill="#ff9f7a"/><path d="M22 160C30 60 90 18 160 18s130 42 138 142c-50-6-80-40-96-72-30 40-100 70-180 72Z" fill="#5b2333"/><ellipse cx="108" cy="172" rx="14" ry="19" fill="#3a1730"/><ellipse cx="212" cy="172" rx="14" ry="19" fill="#3a1730"/><circle cx="113" cy="165" r="5" fill="#fff"/><circle cx="217" cy="165" r="5" fill="#fff"/><ellipse cx="78" cy="232" rx="24" ry="15" fill="#f76f6f"/><ellipse cx="242" cy="232" rx="24" ry="15" fill="#f76f6f"/><path d="M106 250q54 62 108 0Z" fill="#7a1433"/><path d="M118 262q42 14 84 0l12-12H106Z" fill="#fff"/></svg>`;
const SADFACE = FACE.replace(/<path d="M106 250.*$/, '<path d="M112 280q48-52 96 0" fill="none" stroke="#7a1433" stroke-width="12" stroke-linecap="round"/><path d="M78 142l44-20M242 142l-44-20" stroke="#3a1730" stroke-width="10" stroke-linecap="round"/></svg>');
const BUNDLED = Object.fromEntries(['joie', 'triste'].map(k => [k, (self.TETES?.[k] || []).map(f => 'tetes/' + f)]));
[...BUNDLED.joie, ...BUNDLED.triste].forEach(u => { new Image().src = u; }); // préchargement
// Visages disponibles pour une humeur ; '' = visage dessiné
const faces = k => { const own = st.set.photo ? [st.set.photo] : []; return k === 'joie' ? (BUNDLED.joie.length || own.length ? [...BUNDLED.joie, ...own] : ['']) : BUNDLED.triste.length ? BUNDLED.triste : own.length ? own : ['']; };
const HAT = '<svg viewBox="0 0 100 110" style="filter:none"><path d="M50 14 88 98q-38 16-76 0Z" fill="#c2185b"/><path d="M37 43 63 43 72 63 28 63ZM20 81H80l8 17q-38 16-76 0Z" fill="#46b5e8"/><circle cx="50" cy="14" r="12" fill="#fff"/></svg>';
const ACC = { party: HAT, cool: '🕶️', sad: '💧', love: '💛', hi: '' };
const face = (mood = 'hi', w = 190, src) => {
  const k = mood === 'sad' ? 'triste' : 'joie', p = src ?? pick(faces(k));
  return `<div class="mascot ${mood}" style="--w:${w}px" role="img" aria-label="${k === 'joie' ? 'Visage joyeux' : 'Visage triste'}">${p ? `<img src="${esc(p)}" alt="">` : k === 'joie' ? FACE : SADFACE}${ACC[mood] && !BUNDLED[k].length ? `<i aria-hidden="true">${ACC[mood]}</i>` : ''}</div>`;
};
const PRAISE = ['Bien joué !', 'Exactement !', 'Tu gères !', 'Impeccable.', 'Ça rentre !'];
const COMFORT = ['Pas grave, on la revoit tout de suite.', 'Celle-là est coriace.', 'Se tromper aide à mémoriser.'];
const pick = a => a[Math.random() * a.length | 0];

/* ---------- Outils ---------- */
let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.className = 'on'; clearTimeout(tt); tt = setTimeout(() => t.className = '', 2600); };
function say(text) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = .92; const v = speechSynthesis.getVoices().find(v => v.lang === 'en-US' && v.localService); if (v) u.voice = v; speechSynthesis.speak(u); } catch {} }
const I = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  book: '<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2ZM12 6v14"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h10"/>', chart: '<path d="M4 4v16h16M7 8c2 6 6 8 12 9"/>',
  gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  sound: '<path d="M4 10v4h4l5 4V6l-5 4H4ZM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>', undo: '<path d="M9 7 4 12l5 5M4 12h10a5 5 0 0 1 0 10"/>', bin: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>'
};
const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const ib = (n, act, label, extra = '') => `<button class="icon" data-act="${act}" aria-label="${label}" ${extra}>${svg(n)}</button>`;
function ask(title, body, yes, fn) {
  const d = $('#dlg');
  d.innerHTML = `<h2 style="margin-top:0">${title}</h2>${body}<div class="row"><button class="btn grow" id="no">Annuler</button><button class="btn grow" id="yes" style="background:var(--hot);color:var(--on)">${yes}</button></div>`;
  $('#no').onclick = () => d.close(); $('#yes').onclick = () => { if (fn() !== false) d.close(); };
  if (!d.open) d.showModal();
}

/* ---------- Écrans ---------- */
let tab = 'today', sess = null, reading = null;
const TABS = [['today', 'sun', "Aujourd'hui"], ['read', 'book', 'Lecture'], ['words', 'list', 'Mots'], ['stats', 'chart', 'Progrès']];
function go(t) {
  tab = t; sess = null; reading = null; stopFiesta();
  if (!st.ready) t = 'settings';
  $('#tabs').hidden = !st.ready;
  $('#tabs').innerHTML = TABS.map(([k, i, l]) => `<button data-tab="${k}" ${k === t ? 'aria-current="page"' : ''}>${svg(i)}${l}</button>`).join('');
  VIEW[t](); app.scrollTop = 0;
}
const installTip = () => isIOS && !installed && !framed ? `<div class="why" style="margin-top:14px"><b>Installe d'abord l'appli.</b> Dans Safari, touche Partager, puis « Sur l'écran d'accueil », et ouvre-la depuis la nouvelle icône. Ta progression est liée à cette icône.</div>` : '';
const VIEW = {
  today() {
    const p = plan(), l = log(), n = p.due.length + p.newV.length + p.newG.length, min = Math.floor(l.t / 60);
    const left = examDay() - today(), s = streak(), nm = st.set.name ? ' ' + esc(st.set.name) : '';
    const msg = !n ? 'Tout est à jour. Reviens demain, ta mémoire travaille.' : l.r ? 'Tu as bien commencé, on finit ?' : s > 1 ? `Déjà ${s} jours d'affilée. On continue ?` : 'On s\'y met ? Quelques minutes suffisent pour démarrer.';
    app.innerHTML = `<div class="top"><div class="row"><h1 class="grow">Bonjour${nm}</h1>${ib('gear', 'settings', 'Réglages')}</div>
      <div class="mute">${left > 0 ? `TOEIC dans ${pl(left, 'jour')}` : left === 0 && st.set.exam ? "C'est le grand jour, bonne chance !" : 'Pas encore de date d\'examen'}</div>
      <div class="hero"><div class="say">${msg}</div></div></div>
      <div class="in">${installTip()}
      <div class="nums"><div><b>${p.due.length}</b><small>à réviser</small></div><div><b>${p.newV.length}</b><small>${p.newV.length > 1 ? 'nouveaux mots' : 'nouveau mot'}</small></div><div><b>${p.newG.length}</b><small>grammaire</small></div></div>
      <button class="main" data-act="start" ${n ? '' : 'disabled'}>${n ? (l.r ? 'Continuer' : 'Commencer') : 'Terminé pour aujourd\'hui'}</button>
      <div class="row" style="margin:20px 0 6px"><b class="grow">Objectif du jour</b><small>${min} min sur ${st.set.goal}</small></div>
      <div class="bar"><i style="width:${Math.min(100, l.t / 60 / st.set.goal * 100)}%"></i></div>
      <h2>Pour aller plus loin</h2>
      <ul class="list"><li><button data-act="drill"><span class="grow"><b>Entraînement Part 5</b><small>10 questions au hasard, sans effet sur les révisions</small></span></button></li>
      <li><button data-tab="read"><span class="grow"><b>Lire un texte</b><small>${READING.filter(r => !st.read[r.id]).length} textes pas encore lus</small></span></button></li></ul></div>`;
  },
  read() {
    app.innerHTML = `<div class="top"><h1>Lecture</h1><div class="mute">Textes lus : ${READING.filter(r => st.read[r.id]).length} sur ${READING.length}, avec corrigé expliqué</div></div><div class="in">${[[7, 'Compréhension (Part 7)'], [6, 'Textes à trous (Part 6)']].map(([n, h]) => `<h2>${h}</h2><ul class="list">${READING.filter(r => r.part === n).sort((a, b) => !!st.read[a.id] - !!st.read[b.id]).map(r => {
      const d = st.read[r.id]; return `<li><button data-act="open" data-id="${r.id}"><span class="grow"><b lang="en">${esc(r.title)}</b><small>${esc(r.kind)}, ${r.qs.length} questions</small></span><b>${d ? `${d.ok}/${d.n}` : ''}</b></button></li>`; }).join('')}</ul>`).join('')}</div>`;
  },
  words() {
    app.innerHTML = `<div class="top"><h1>Mots</h1><div class="mute">${words().filter(w => st.cards[w.id]).length} appris sur ${words().length}</div></div>
      <div class="in"><label for="find">Chercher un mot</label><input id="find" type="search" placeholder="invoice, facture…" autocomplete="off" autocapitalize="off">
      <div class="row" style="margin:12px 0"><button class="btn grow" data-act="add">Ajouter un mot</button><button class="btn grow" data-act="paste">Importer une liste</button></div><ul class="list" id="wl"></ul><p class="mute" id="wn"></p></div>`;
    const draw = () => {
      const q = $('#find').value.trim().toLowerCase(), a = words().filter(w => !q || (w.en + ' ' + w.fr).toLowerCase().includes(q));
      $('#wl').innerHTML = a.slice(0, 80).map(w => { const c = st.cards[w.id]; return `<li><div><span class="grow"><b lang="en">${esc(w.en)}</b><small>${esc(w.fr)}</small></span><small>${c ? (c.due <= today() ? 'à réviser' : 'dans ' + span(c.due - today())) : 'nouveau'}</small>${ib('sound', 'say', 'Écouter', `data-t="${esc(w.en)}"`)}${w.theme === 'Mes mots' ? ib('bin', 'delword', 'Supprimer', `data-id="${esc(w.id)}"`) : ''}</div></li>`; }).join('');
      $('#wn').textContent = !a.length ? 'Aucun mot trouvé.' : a.length > 80 ? `80 mots affichés sur ${a.length}. Cherche pour voir les autres.` : '';
    };
    $('#find').oninput = draw; draw();
  },
  stats() {
    const ids = allItems().map(x => x.id).filter(id => st.cards[id]), t = today(), logs = Object.values(st.log);
    const avg = k => ids.reduce((a, id) => a + R(id, k), 0) / ids.length;
    const r = logs.reduce((a, l) => a + l.r, 0), ok = logs.reduce((a, l) => a + l.ok, 0);
    const wk = [...Array(7)].map((_, i) => ids.filter(id => i ? st.cards[id].due === t + i : st.cards[id].due <= t).length), mx = Math.max(1, ...wk);
    app.innerHTML = `<div class="top"><h1>Progrès</h1><div class="nums" style="margin-bottom:0"><div><b>${ids.length}</b><span class="mute">cartes vues</span></div><div><b>${ids.filter(id => st.cards[id].s >= 21).length}</b><span class="mute">bien ancrées</span></div><div><b>${r ? Math.round(ok / r * 100) + ' %' : '–'}</b><span class="mute">réussite</span></div></div></div><div class="in">
      ${ids.length ? `<h2>Sans révision, tu tomberais de ${Math.round(avg(0) * 100)}&nbsp;% à ${Math.round(avg(30) * 100)}&nbsp;% en un mois</h2><p class="mute">Ta courbe de l'oubli : part estimée de tes cartes dont tu te souviendrais, si tu arrêtais aujourd'hui.</p>
      <div class="curve"><svg id="cv" role="img" aria-label="Courbe de l'oubli sur 30 jours"></svg></div><p class="mute" id="cvt">Touche la courbe pour lire une valeur.</p>
      <details><summary>Voir les chiffres</summary><table><tr><th>Jour</th><th>Mémoire</th></tr>${[0, 1, 3, 7, 14, 30].map(k => `<tr><td>${k ? '+' + k : "Aujourd'hui"}</td><td>${Math.round(avg(k) * 100)} %</td></tr>`).join('')}</table></details>`
      : `<p style="margin-top:28px">Fais une première session : ta courbe de l'oubli apparaîtra ici.</p>`}
      <h2>Révisions des 7 prochains jours</h2><div class="week">${wk.map((n, i) => `<div title="${pl(n, 'carte')}">${n}<i style="height:${n / mx * 100}px"></i>${i ? new Date((t + i) * 864e5).toLocaleDateString('fr-FR', { weekday: 'short', timeZone: 'UTC' }) : 'auj.'}</div>`).join('')}</div>
      <h2>Par thème</h2>${[...THEMES, ...GTHEMES].map(th => { const a = [...VOCAB, ...GRAMMAR].filter(x => x.theme === th), n = a.filter(x => st.cards[x.id]).length; return `<div class="theme"><div class="row"><span class="grow">${th}</span><small>${n} sur ${a.length}</small></div><div class="bar"><i style="width:${n / a.length * 100}%"></i></div></div>`; }).join('')}</div>`;
    if (ids.length) curve(avg);
  },
  settings() {
    const s = st.set, first = !st.ready;
    app.innerHTML = `<div class="top"><div class="row"><h1 class="grow">${first ? 'Objectif TOEIC' : 'Réglages'}</h1>${first ? '' : ib('x', 'home', 'Fermer')}</div>${first ? '<div class="mute">Un peu chaque jour, revu juste avant de l\'oublier.</div>' : ''}<div class="hero">${face('hi', 84)}</div>
      <div class="row" style="justify-content:center;margin-top:14px;flex-wrap:wrap"><button class="btn" data-act="photo">${s.photo ? 'Changer ma photo' : 'Ajouter une tête en photo'}</button>${s.photo ? '<button class="btn" data-act="nophoto">Retirer</button>' : ''}</div><input type="file" id="pf" accept="image/*" hidden></div>
      <div class="in">${installTip()}<label for="name">Prénom</label><input id="name" maxlength="30" value="${esc(s.name)}" autocomplete="given-name">
      <label for="exam">Date du TOEIC (facultatif)</label><input id="exam" type="date" value="${esc(s.exam)}">
      <label for="goal">Temps par jour</label><select id="goal">${[10, 20, 30].map(g => `<option value="${g}" ${g === s.goal ? 'selected' : ''}>${g} min, ${PACE[g][0]} mots et ${PACE[g][1]} questions nouvelles</option>`).join('')}</select><p class="mute" id="pace"></p>
      <label class="row" for="speak"><input type="checkbox" id="speak" ${s.speak ? 'checked' : ''}>Prononcer le mot quand la carte se retourne</label>
      ${first ? '<button class="main" style="margin-top:20px" data-act="ready">C\'est parti</button>' : `
      ${framed ? '' : `<h2>Rappel quotidien</h2><p class="mute">Ouvre un événement à ajouter au Calendrier, répété chaque jour avec une alerte. Pour l'arrêter, supprime-le du Calendrier.</p><div class="row"><select id="hour" class="grow" aria-label="Heure du rappel">${HOURS.map(h => `<option value="${h}" ${h === s.hour ? 'selected' : ''}>${h.slice(0, 2)} h ${h.slice(2)}</option>`).join('')}</select><a class="btn" id="ics" href="rappels/${esc(s.hour)}.ics">Ajouter</a></div>
      <h2>Sauvegarde</h2><p class="mute">La progression reste sur cet iPhone. Enregistre une copie de temps en temps.</p><div class="row"><button class="btn grow" data-act="export">Sauvegarder</button><button class="btn grow" data-act="import">Restaurer</button></div><input type="file" id="bf" accept=".json,application/json" hidden>`}
      ${calm ? '' : '<h2>Animations</h2><div class="row"><button class="btn grow" data-act="demojoy">Voir la joie</button><button class="btn grow" data-act="demosad">Voir la tristesse</button></div>'}
      <h2>Repartir de zéro</h2><button class="btn" data-act="reset">Effacer la progression</button>`}</div>`;
    const upd = () => { const [nv] = PACE[s.goal], rest = words().filter(w => !st.cards[w.id]).length, end = today() + Math.ceil(rest / nv), x = examDay(); $('#pace').textContent = rest ? `À ce rythme, tu auras découvert tous les mots le ${fmtDay(end)}${x > today() && end > x ? ', après l\'examen. Un temps plus long aiderait.' : '.'}` : 'Tous les mots ont été découverts.'; };
    $('#name').oninput = e => { s.name = e.target.value.trim(); save(); };
    $('#exam').onchange = e => { s.exam = e.target.value; save(); upd(); };
    $('#goal').onchange = e => { s.goal = +e.target.value; save(); upd(); };
    $('#speak').onchange = e => { s.speak = e.target.checked; save(); };
    if ($('#hour')) $('#hour').onchange = e => { s.hour = e.target.value; save(); $('#ics').href = `rappels/${s.hour}.ics`; };
    $('#pf').onchange = e => { const f = e.target.files[0]; if (f) crop(f); e.target.value = ''; };
    if ($('#bf')) $('#bf').onchange = e => { const f = e.target.files[0]; if (f) f.text().then(restore); e.target.value = ''; };
    upd();
  }
};
const HOURS = [...Array(34)].map((_, i) => String(6 + (i >> 1)).padStart(2, '0') + (i % 2 ? '30' : '00'));

function curve(avg) {
  const el = $('#cv'), W = el.clientWidth, H = 190, L = 42, B = 26, T = 14, N = 30;
  const v = [...Array(N + 1)].map((_, k) => avg(k)), lo = Math.min(.5, Math.floor(v[N] * 10) / 10);
  const x = k => L + k / N * (W - L - 14), y = r => T + (1 - r) / (1 - lo) * (H - T - B);
  const path = v.map((r, k) => (k ? 'L' : 'M') + x(k).toFixed(1) + ' ' + y(r).toFixed(1)).join('');
  el.setAttribute('viewBox', `0 0 ${W} ${H}`);
  el.innerHTML = [1, (1 + lo) / 2, lo].map(r => `<line x1="${L}" x2="${W}" y1="${y(r)}" y2="${y(r)}" stroke="var(--line)"/><text x="0" y="${y(r) + 5}">${Math.round(r * 100)} %</text>`).join('')
    + [0, 10, 20, 30].map(k => `<text x="${x(k)}" y="${H - 4}" text-anchor="${k === 30 ? 'end' : k ? 'middle' : 'start'}">${k ? '+' + k + ' j' : 'auj.'}</text>`).join('')
    + `<path d="${path}" fill="none" stroke="var(--hot)" stroke-width="2.500" stroke-linejoin="round"/><line id="cl" y1="${T}" y2="${H - B}" stroke="var(--mute)" visibility="hidden"/><circle id="cd" r="5" fill="var(--hot)" stroke="var(--bg)" stroke-width="2" cx="${x(0)}" cy="${y(v[0])}"/>`;
  el.onpointermove = el.onpointerdown = e => {
    const k = Math.max(0, Math.min(N, Math.round((e.clientX - el.getBoundingClientRect().left - L) / (W - L - 14) * N)));
    $('#cd').setAttribute('cx', x(k)); $('#cd').setAttribute('cy', y(v[k])); $('#cl').setAttribute('x1', x(k)); $('#cl').setAttribute('x2', x(k)); $('#cl').setAttribute('visibility', 'visible');
    $('#cvt').textContent = `${k ? 'Dans ' + pl(k, 'jour') : "Aujourd'hui"} : ${Math.round(v[k] * 100)} % de souvenirs.`;
  };
}

/* ---------- Session ---------- */
function start(drill) {
  let q;
  if (drill) q = shuffle(GRAMMAR).slice(0, 10).map(x => ({ x }));
  else {
    const p = plan(), fresh = []; let a = [...p.newV], b = [...p.newG];
    while (a.length || b.length) { fresh.push(...a.splice(0, 2)); fresh.push(...b.splice(0, 1)); }
    // on répartit les nouvelles cartes parmi les révisions
    q = p.due.map(x => ({ x })); const step = Math.max(1, Math.floor(q.length / (fresh.length || 1)) + 1);
    fresh.forEach((x, i) => q.splice(Math.min(q.length, i * step + (q.length ? 1 : 0)), 0, { x }));
  }
  if (!q.length) return;
  sess = { q, drill, done: 0, good: 0, day: today(), undo: null }; $('#tabs').hidden = true; show();
}
function show() {
  const s = sess, c = s.q[0]; if (!c) return finish();
  s.t0 = Date.now(); s.open = false;
  if (c.x.type === 'g') s.opts = shuffle([c.x.a, ...c.x.bad]);
  paint();
}
const head = () => { const s = sess, tot = s.done + s.q.length; return `<div class="row">${ib('x', 'quit', 'Quitter')}<div class="bar grow" role="progressbar" aria-valuemin="0" aria-valuemax="${tot}" aria-valuenow="${s.done}"><i style="width:${s.done / tot * 100}%"></i></div>${s.undo ? ib('undo', 'undo', 'Annuler la dernière réponse') : '<span style="width:44px"></span>'}</div>`; };
function paint(chosen) {
  const s = sess, { x, re } = s.q[0], fresh = !st.cards[x.id] && !s.drill && !re;
  const o = s.drill || re ? null : SRS.options(x.id, st.cards[x.id], today(), examDay());
  const rate = o ? `<div class="rate">${['À revoir', 'Difficile', 'Bien', 'Facile'].map((l, i) => `<button class="r${i + 1}" data-act="rate" data-g="${i + 1}">${l}<small>${i ? span(o[i].ivl) : 'bientôt'}</small></button>`).join('')}</div>`
    : `<div class="rate two"><button class="r1" data-act="rate" data-g="1">Encore</button><button class="r3" data-act="rate" data-g="3">C'est bon</button></div>`;
  const tag = `<small>${fresh ? 'Nouveau, ' : re ? 'On la revoit, ' : ''}${esc(x.theme.toLowerCase())}</small>`;
  if (x.type === 'v') {
    app.innerHTML = `<div class="sess">${head()}<div class="card">${tag}<div class="word" lang="en">${esc(x.en)}</div><div class="row" style="justify-content:center">${ib('sound', 'say', 'Écouter le mot', `data-t="${esc(x.en)}"`)}</div>${s.open ? `<div class="fr">${esc(x.fr)}</div>${x.ex ? `<div class="ex" lang="en">${esc(x.ex)}</div><div class="row" style="justify-content:center"><button class="btn" data-act="say" data-t="${esc(x.ex)}">Écouter la phrase</button></div>` : ''}` : ''}</div>${s.open ? rate : '<button class="main" data-act="flip">Voir la réponse</button>'}</div>`;
  } else {
    const ok = chosen === x.a, q = esc(x.q).replace('___', chosen ? `<u>${esc(x.a)}</u>` : '<span aria-label="blanc">_____</span>');
    app.innerHTML = `<div class="sess">${head()}<div class="card" style="text-align:left">${tag}<div class="q" lang="en">${q}</div><div class="opts" lang="en">${s.opts.map((v, i) => `<button data-act="choose" data-i="${i}" ${chosen ? 'disabled' : ''} class="${chosen ? (v === x.a ? 'good' : v === chosen ? 'bad' : '') : ''}">${chosen && v === x.a ? '✓ ' : chosen === v ? '✗ ' : ''}${esc(v)}</button>`).join('')}</div>${chosen ? `<div class="row">${face(ok ? 'party' : 'sad', 62)}<div class="why grow"><b>${ok ? pick(PRAISE) : pick(COMFORT)}</b><br>${esc(x.why)}</div></div>` : ''}</div>
      ${!chosen ? '' : ok && o ? `<div class="rate two"><button data-act="rate" data-g="2">J'ai deviné<small>${span(o[1].ivl)}</small></button><button class="r3" data-act="rate" data-g="3">Je savais<small>${span(o[2].ivl)}</small></button></div>` : `<button class="main" data-act="rate" data-g="${ok ? 3 : 1}">Continuer</button>`}</div>`;
  }
  if (s.open || chosen) app.scrollTop = app.scrollHeight;
}
function rate(g) {
  const s = sess, c = s.q[0], id = c.x.id, sec = Math.min(60, (Date.now() - s.t0) / 1000), d = today();
  s.undo = { id, card: st.cards[id], d, log: st.log[d], q: [...s.q], done: s.done, good: s.good };
  s.q.shift();
  if (!s.drill && !c.re) {
    const isNew = !st.cards[id], n = SRS.options(id, st.cards[id], d, examDay())[g - 1];
    const { ivl, ...card } = n; st.cards[id] = card;
    bump({ r: 1, ok: g > 1 ? 1 : 0, t: sec, nv: isNew && c.x.type === 'v' ? 1 : 0, ng: isNew && c.x.type === 'g' ? 1 : 0 });
  } else bump({ t: sec });
  if (g > 1 && !c.re) s.good++;
  if (g === 1 && !s.drill) s.q.splice(Math.min(5, s.q.length), 0, { x: c.x, re: true }); else s.done++;
  save(); show();
}
function undo() {
  const s = sess, u = s.undo; if (!u) return;
  if (u.card) st.cards[u.id] = u.card; else delete st.cards[u.id];
  if (u.log) st.log[u.d] = u.log; else delete st.log[u.d];
  s.q = u.q; s.done = u.done; s.good = u.good; s.undo = null; save(); show();
}
function finish() {
  const s = sess, k = streak();
  app.innerHTML = `<div class="sess" style="background:var(--sun)"><div class="card">${calm ? `<div class="row" style="justify-content:center;margin-bottom:20px">${(s.drill && s.good < 5 ? ['sad', 'sad', 'sad'] : ['party', 'cool', 'love']).map(m => face(m, 62)).join('')}</div>` : ''}<h1>${s.drill ? `${s.good} sur 10` : 'Session terminée !'}</h1><p>${s.drill ? (s.good >= 8 ? 'Très solide.' : 'Relis les explications, elles tombent souvent au TOEIC.') : `${pl(s.done, 'carte')}, ${pl(k, 'jour')} d'affilée. Tu peux être fière de toi.`}</p>${calm || (s.drill && s.good < 5) ? '' : '<p><button class="btn" data-act="again" style="background:var(--bg)">Encore les têtes !</button></p>'}</div><button class="main" data-act="home">Retour à l'accueil</button></div>`;
  if (!s.drill || s.good >= 5) joy(); else sorrow(true);
}

/* ---------- Animations : joie (les têtes rebondissent) et tristesse (elles tombent et pleurent) ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd = (a, b) => a + Math.random() * (b - a), W = () => innerWidth, H = () => innerHeight;
let party = null;
function stopFiesta() { if (party) { cancelAnimationFrame(party.raf); party.box.remove(); party = null; } }
// make(i) crée une tête ; move(tête, dt, t) la déplace et renvoie false quand elle a disparu
function animate(kind, n, make, move) {
  stopFiesta(); if (calm) return;
  const box = document.createElement('div'); box.id = 'fiesta'; box.className = kind; box.setAttribute('aria-hidden', 'true'); document.body.append(box);
  const pool = shuffle(faces(kind)); // chaque visage passe avant qu'un autre ne revienne
  const heads = [...Array(n)].map((_, i) => { const b = make(i), el = document.createElement('div'); el.innerHTML = face(b.mood, b.w, pool[i % pool.length]); el.style.transform = 'translate(-300px,0)'; box.append(el); return { ...b, h: b.w * 1.25, el }; });
  let last = performance.now(), t = 0; const me = party = { box, raf: 0 };
  const step = now => {
    const dt = Math.max(0, Math.min(.033, (now - last) / 1000)); last = now; t += dt; let alive = false;
    for (const b of heads) {
      if (t < b.wait) { alive = true; continue; }
      if (move(b, dt, t)) alive = true;
      b.el.style.transform = `translate(${b.x}px,${b.y}px) scale(${1 + b.sq * .4},${1 - b.sq * .4}) rotate(${b.a}deg)`;
    }
    if (alive) me.raf = requestAnimationFrame(step); else if (party === me) stopFiesta();
  };
  me.raf = requestAnimationFrame(step);
}
// Grande fête : 22 têtes pendant 6 s. Petite (bonne réponse) : 6 têtes qui sautent une fois depuis le bas.
function joy(small) {
  const secs = small ? 0 : 6, moods = ['party', 'cool', 'hi', 'love'];
  animate('joie', small ? 6 : 22, i => {
    const w = rnd(38, 70), side = small ? 0 : i % 3; // un tiers arrive d'en bas, les autres des deux côtés
    return { mood: moods[i % 4], w, x: side === 0 ? rnd(0, W() - w) : side === 1 ? -w : W(), y: side === 0 ? H() : rnd(H() * .3, H() * .7),
      vx: side === 0 ? rnd(-260, 260) : (side === 1 ? 1 : -1) * rnd(180, 460), vy: -(small ? rnd(800, 1250) : side ? rnd(200, 700) : rnd(900, 1500)), a: 0, va: rnd(-320, 320), sq: 0, wait: i * .05 };
  }, (b, dt, t) => {
    b.vy += 1500 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt; b.sq *= Math.pow(.002, dt);
    if ((b.x < 0 && b.vx < 0) || (b.x > W() - b.w && b.vx > 0)) { b.vx *= -1; b.va = rnd(-400, 400); }
    if (b.y > H() - b.h && b.vy > 0 && t < secs) { b.y = H() - b.h; b.vy = -rnd(750, 1450); b.vx = rnd(-420, 420); b.va = rnd(-420, 420); b.sq = 1; } // boing
    return b.y < H() + b.h;
  });
}
// Les têtes tombent du haut, s'écrasent, font « non » en pleurant, puis s'enfoncent.
function sorrow(big) {
  const n = big ? 12 : 6, hold = big ? 2.4 : 1.1;
  animate('triste', n, i => {
    const w = rnd(48, 72); return { mood: 'sad', w, x: (i + .5) / n * W() - w / 2 + rnd(-10, 10), y: -w * 1.4, vy: rnd(0, 200), a: 0, tilt: rnd(-14, 14), ph: rnd(0, 6), sq: 0, wait: rnd(0, .35), land: 0 };
  }, (b, dt, t) => {
    b.sq *= Math.pow(.01, dt); const floor = H() - b.h;
    if (!b.land) { b.vy += 1700 * dt; b.y += b.vy * dt; b.a = Math.sin(t * 7 + b.ph) * 12; if (b.y >= floor) { b.y = floor; b.sq = 1; b.land = t; } return true; }
    const s = t - b.land; b.a = b.tilt + Math.sin(s * 15) * 9 * Math.exp(-s * 1.1);
    if (s > hold) b.y += 190 * dt;
    return b.y < H() + 20;
  });
}

/* ---------- Lecture ---------- */
function openText(id) {
  const r = READING.find(x => x.id === id);
  reading = { r, t0: Date.now(), ans: [], opts: r.qs.map(q => shuffle(q[1])), done: false }; $('#tabs').hidden = true; paintText(); app.scrollTop = 0;
}
function paintText() {
  const { r, ans, opts, done } = reading, ok = r.qs.filter((q, i) => ans[i] === q[1][0]).length;
  app.innerHTML = `<div class="top"><div class="row"><h1 class="grow" lang="en">${esc(r.title)}</h1>${ib('x', 'closetext', 'Fermer')}</div></div><div class="in">${done ? `<div class="row" style="margin-top:28px">${face(ok === r.qs.length ? 'party' : ok * 2 >= r.qs.length ? 'cool' : 'sad', 84)}<h2 class="grow">${ok} sur ${r.qs.length}</h2></div>` : ''}<div class="doc" lang="en">${esc(r.text)}</div>
    ${r.qs.map((q, i) => `<p class="q" lang="en">${esc(q[0])}</p><div class="opts" lang="en">${opts[i].map((o, j) => `<button data-act="ans" data-i="${i}" data-j="${j}" ${done ? 'disabled' : `aria-pressed="${ans[i] === o}"`} class="${done ? (o === q[1][0] ? 'good' : o === ans[i] ? 'bad' : '') : ans[i] === o ? 'sel' : ''}">${done && o === q[1][0] ? '✓ ' : done && o === ans[i] ? '✗ ' : ''}${esc(o)}</button>`).join('')}</div>${done ? `<div class="why">${esc(q[2])}</div>` : ''}`).join('')}
    <div style="margin-top:22px">${done ? '<button class="main" data-act="closetext">Retour aux textes</button>' : `<button class="main" data-act="check" ${ans.filter(Boolean).length === r.qs.length ? '' : 'disabled'}>Corriger</button>`}</div></div>`;
}

/* ---------- Photo ---------- */
function crop(file) {
  const img = new Image(), url = URL.createObjectURL(file);
  img.onerror = () => { URL.revokeObjectURL(url); toast('Cette image ne peut pas être lue'); };
  img.onload = () => {
    const W = 320, H = 400, base = Math.max(W / img.width, H / img.height); let z = 1, a = 0, x = 0, y = 0;
    ask('Place ta tête', '<p class="mute">Glisse la photo pour mettre les yeux sur la ligne et le visage dans l\'ovale.</p><canvas id="crop" width="320" height="400"></canvas><label for="zoom">Zoom</label><input type="range" id="zoom" min="0.5" max="5" step="0.01" value="1"><label for="rot">Inclinaison</label><input type="range" id="rot" min="-30" max="30" step="1" value="0">', 'Valider', () => {
      const o = document.createElement('canvas'); o.width = W; o.height = H; const k = o.getContext('2d');
      k.fillStyle = '#fff'; k.beginPath(); k.ellipse(160, 200, 154, 194, 0, 0, 7); k.fill();
      k.beginPath(); k.ellipse(160, 200, 144, 184, 0, 0, 7); k.clip(); pic(k);
      const old = st.set.photo; st.set.photo = o.toDataURL('image/png');
      if (!save()) { st.set.photo = old; return false; }
      VIEW.settings(); toast('Tête ajoutée !');
    });
    const cv = $('#crop'), c = cv.getContext('2d');
    const pic = k => { k.save(); k.translate(160 + x, 200 + y); k.rotate(a * Math.PI / 180); k.scale(base * z, base * z); k.drawImage(img, -img.width / 2, -img.height / 2); k.restore(); };
    const draw = () => {
      c.clearRect(0, 0, W, H); pic(c);
      c.fillStyle = '#200a1ab0'; c.beginPath(); c.rect(0, 0, W, H); c.ellipse(160, 200, 144, 184, 0, 0, 7); c.fill('evenodd');
      c.strokeStyle = '#fff'; c.lineWidth = 2; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(30, 168); c.lineTo(290, 168); c.stroke(); c.setLineDash([]);
    };
    let p = null;
    cv.onpointerdown = e => { p = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (!p) return; const s = W / cv.clientWidth; x += (e.clientX - p[0]) * s; y += (e.clientY - p[1]) * s; p = [e.clientX, e.clientY]; draw(); };
    cv.onpointerup = cv.onpointercancel = () => p = null;
    $('#zoom').oninput = e => { const n = +e.target.value; x *= n / z; y *= n / z; z = n; draw(); };
    $('#rot').oninput = e => { a = +e.target.value; draw(); };
    draw(); URL.revokeObjectURL(url);
  };
  img.src = url;
}

/* ---------- Mots personnels, sauvegarde ---------- */
function addWords(rows) {
  const have = new Set(words().map(w => w.id)); let n = 0;
  for (const [en, fr, ex = ''] of rows) { const id = 'o:' + en; if (!en || !fr || have.has(id)) continue; have.add(id); st.own.push({ id, en, fr, ex }); n++; }
  if (n) save(); VIEW.words(); toast(n ? pl(n, 'mot') + (n > 1 ? ' ajoutés' : ' ajouté') : 'Rien de nouveau à ajouter');
}
async function share(blob, name) {
  const f = new File([blob], name, { type: blob.type });
  if (isIOS && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4);
}
function restore(txt) {
  let o; try { o = JSON.parse(txt); } catch {}
  const num = Number.isFinite;
  if (!valid(o) || !PACE[o.set.goal] || !Object.values(o.cards).every(c => c && num(c.s) && c.s > 0 && num(c.d) && num(c.last) && num(c.due)) || !Object.values(o.log).every(l => l && ['r', 'ok', 'nv', 'ng', 't'].every(k => num(l[k]))) || !o.own.every(w => w && ['id', 'en', 'fr'].every(k => typeof w[k] === 'string'))) return toast('Ce fichier n\'est pas une sauvegarde valable');
  ask('Restaurer cette sauvegarde ?', `<p>Elle contient ${pl(Object.keys(o.cards).length, 'carte')}. La progression actuelle sera remplacée.</p>`, 'Restaurer', () => { st = { ...blank(), ...o, set: { ...blank().set, ...o.set } }; save(); go('today'); });
}

const ACT = {
  settings: () => { $('#tabs').hidden = false; VIEW.settings(); app.scrollTop = 0; }, home: () => go('today'),
  ready: () => { st.ready = true; save(); navigator.storage?.persist?.().catch(() => {}); go('today'); },
  again: () => joy(), demojoy: () => joy(), demosad: () => sorrow(true), start: () => start(false), drill: () => start(true), quit: () => go('today'), undo,
  flip: () => { sess.open = true; paint(); if (st.set.speak) say(sess.q[0].x.en); },
  say: b => say(b.dataset.t), rate: b => { const g = +b.dataset.g, word = sess.q[0].x.type === 'v'; rate(g); if (g === 1 && word) sorrow(); }, choose: b => { const v = sess.opts[b.dataset.i]; paint(v); if (v === sess.q[0].x.a) joy(true); else sorrow(); },
  open: b => openText(b.dataset.id), closetext: () => go('read'),
  ans: b => { reading.ans[b.dataset.i] = reading.opts[b.dataset.i][b.dataset.j]; const y = app.scrollTop; paintText(); app.scrollTop = y; },
  check: () => { const g = reading, ok = g.r.qs.filter((q, i) => g.ans[i] === q[1][0]).length; g.done = true; st.read[g.r.id] = { d: today(), ok, n: g.r.qs.length }; bump({ t: Math.min(900, (Date.now() - g.t0) / 1000), rd: 1 }); save(); paintText(); app.scrollTop = 0; if (ok * 2 >= g.r.qs.length) joy(); else sorrow(true); },
  photo: () => $('#pf').click(), nophoto: () => { st.set.photo = ''; save(); VIEW.settings(); },
  export: () => share(new Blob([JSON.stringify(st)], { type: 'application/json' }), 'toeic-sauvegarde.json'), import: () => $('#bf').click(),
  reset: () => ask('Effacer la progression ?', '<p>Les cartes apprises, la série de jours et les scores seront supprimés. Tes mots, ta photo et tes réglages restent.</p>', 'Effacer', () => { st.cards = {}; st.log = {}; st.read = {}; save(); go('today'); }),
  add: () => ask('Ajouter un mot', '<label for="aen">Anglais</label><input id="aen" autocapitalize="off" lang="en"><label for="afr">Français</label><input id="afr"><label for="aex">Phrase d\'exemple (facultatif)</label><input id="aex" lang="en">', 'Ajouter', () => { const v = ['#aen', '#afr', '#aex'].map(i => $(i).value.trim()); if (!v[0] || !v[1]) { toast('Il manque le mot ou sa traduction'); return false; } addWords([v]); }),
  paste: () => ask('Importer une liste', '<p class="mute">Une ligne par mot : anglais ; français ; exemple. Un export texte d\'Anki séparé par des tabulations marche aussi.</p><textarea id="ap" rows="7" aria-label="Liste de mots" placeholder="spreadsheet ; tableur"></textarea>', 'Importer', () => addWords($('#ap').value.split('\n').filter(l => l.trim() && l[0] !== '#').map(l => l.split(l.includes('\t') ? '\t' : ';').map(s => s.trim())))),
  delword: b => { const id = b.dataset.id; ask('Supprimer ce mot ?', `<p lang="en">${esc(id.slice(2))}</p>`, 'Supprimer', () => { st.own = st.own.filter(w => w.id !== id); delete st.cards[id]; save(); VIEW.words(); }); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.dataset.tab) go(b.dataset.tab); else if (b.dataset.act) ACT[b.dataset.act](b);
});
// Au retour dans l'appli un autre jour, on recalcule le programme
let seen = today();
document.addEventListener('visibilitychange', () => { if (!document.hidden && today() !== seen) { seen = today(); if (!sess && !reading) go(tab); } });
if (!framed && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
go('today');
}
