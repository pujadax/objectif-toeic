// Planification FSRS-5 (l'algorithme moderne d'Anki). Les dates sont des numéros de jour locaux.
const SRS = (() => {
  const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
  const F = 19 / 81, D = -0.5;
  const clampD = d => Math.min(10, Math.max(1, d));
  const d0 = g => W[4] - Math.exp(W[5] * (g - 1)) + 1;
  // Probabilité de se souvenir après t jours, pour une stabilité s
  const recall = (t, s) => Math.pow(1 + F * t / s, D);
  // g : 1 À revoir, 2 Difficile, 3 Bien, 4 Facile
  function next(card, g, today) {
    if (!card) return { s: W[g - 1], d: clampD(d0(g)) };
    const { s, d } = card, r = recall(Math.max(0, today - card.last), s);
    const nd = clampD(W[7] * d0(4) + (1 - W[7]) * (d - W[6] * (g - 3) * (10 - d) / 9));
    const ns = g === 1
      ? Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)))
      : s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * (g === 2 ? W[15] : g === 4 ? W[16] : 1));
    return { s: Math.max(0.1, ns), d: nd };
  }
  // Petit décalage stable par carte, pour que les cartes apprises ensemble ne reviennent pas toutes le même jour
  function fuzz(id, ivl) {
    if (ivl < 4) return 0;
    let h = 7; for (const c of id + ivl) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const span = Math.max(1, Math.round(ivl * 0.06));
    return h % (2 * span + 1) - span;
  }
  // Renvoie les 4 résultats possibles. examDay : aucun délai ne dépasse la moitié du temps restant.
  function options(id, card, today, examDay) {
    const left = examDay ? examDay - today : 0;
    const cap = left > 0 ? Math.max(1, Math.ceil(left / 2)) : 365;
    let prev = 0;
    return [1, 2, 3, 4].map(g => {
      const n = next(card, g, today);
      let ivl = Math.max(1, Math.round(n.s));
      ivl = g === 1 ? 1 : Math.max(ivl + fuzz(id, ivl), g > 2 ? prev + 1 : 1);
      ivl = Math.min(cap, ivl); prev = ivl;
      return { ...n, last: today, due: today + ivl, ivl, reps: (card?.reps || 0) + 1, lapses: (card?.lapses || 0) + (card && g === 1 ? 1 : 0) };
    });
  }
  // La journée commence à 4 h du matin, comme dans Anki
  const dayOf = (date = new Date()) => {
    const x = new Date(date.getTime() - 4 * 36e5);
    return Math.round(Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) / 864e5);
  };
  const isoToDay = iso => iso ? Math.round(Date.parse(iso + 'T00:00:00Z') / 864e5) : 0;
  return { recall, next, options, dayOf, isoToDay };
})();
if (typeof module !== 'undefined') module.exports = SRS;
