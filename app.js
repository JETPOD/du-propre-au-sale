(() => {
const M = window.MODULES, S = window.SOURCES, Z = window.ZONES;
const main = document.getElementById("main");
const GRADE = {
  ok: { pts: 2, label: "Bonne pratique" },
  partiel: { pts: 1, label: "Acceptable, pas optimal" },
  ecart: { pts: 0, label: "Écart de pratique" },
  critique: { pts: 0, label: "Erreur à risque infectieux" }
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ATT_COLOR = "#0f766e";
const track = n => window.dpsAnalytics && window.dpsAnalytics.track(n);

const state = { queue: [], qi: 0, ii: 0, answers: {}, order: {}, started: false };

/* Thème */
const themeBtn = document.getElementById("theme");
let theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
const applyTheme = () => { document.documentElement.dataset.theme = theme; themeBtn.textContent = theme === "dark" ? "Clair" : "Sombre"; };
themeBtn.addEventListener("click", () => { theme = theme === "dark" ? "light" : "dark"; applyTheme(); });
applyTheme();

document.querySelectorAll(".nav").forEach(b => b.addEventListener("click", () => go(b.dataset.view)));
document.getElementById("brand").addEventListener("click", e => { e.preventDefault(); go("home"); });

function setNav(v) { document.querySelectorAll(".nav").forEach(b => b.classList.toggle("active", b.dataset.view === v)); }
function show(html, v) { main.innerHTML = html.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) (%|h|min|cm|minutes|heures)/g, "$1\u00a0$2").replace(/NF EN (\d)/g, "NF\u00a0EN\u00a0$1"); setNav(v); window.scrollTo({ top: 0 }); main.focus({ preventScroll: true }); }
function go(v) { ({ home, memo, guide, sources }[v] || home)(); }

function shuffle(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
function shuffleNotIdentity(n) { let r; let guard = 0; do { r = shuffle([...Array(n).keys()]); guard++; } while (n > 1 && guard < 20 && r.every((v, i) => v === i)); return r; }
function srcLinks(ids) { return ids.map(id => `<a href="${S[id].u}" target="_blank" rel="noopener" title="${esc(S[id].t)}">${id}</a>`).join(", "); }

function modResult(m) {
  let pts = 0, done = 0, crit = 0;
  m.items.forEach(it => { const a = state.answers[it.id]; if (a) { pts += a.pts; done++; if (a.crit) crit++; } });
  return { pts, max: m.items.length * 2, done, crit, complete: done === m.items.length };
}

/* Accueil */
function home() {
  const n = M.reduce((s, m) => s + m.items.length, 0);
  const cards = M.map(m => {
    const r = modResult(m);
    return `<article class="mcard">
      <span class="num">MODULE ${m.id} · ${m.items.length} SITUATIONS</span>
      <h3>${esc(m.title)}</h3>
      <p>${esc(m.pitch)}</p>
      ${r.complete ? `<span class="done">Terminé : ${Math.round(100 * r.pts / r.max)} %${r.crit ? ` · ${r.crit} erreur${r.crit > 1 ? "s" : ""} à risque` : ""}</span>` : ""}
      <p class="who"><span class="meta">Public :</span> ${esc(m.public)}</p>
      <div class="row"><button class="btn${r.complete ? " ghost" : ""}" data-start="${m.id}">${r.complete ? "Rejouer" : "Jouer ce module"}</button></div>
    </article>`;
  }).join("");
  show(`
  <section class="hero">
    <div>
      <div class="kicker">Bionettoyage en établissement de santé</div>
      <h1>Du propre au sale</h1>
      <p class="lead">${n} situations pour maîtriser l'entretien des locaux de soins : se préparer, enchaîner les gestes dans le bon ordre, et adapter le bionettoyage face à Clostridioides difficile, une BHRe, une épidémie ou une sortie de patient.</p>
      <div class="row"><button class="btn" data-full>Parcours complet (3 modules)</button><button class="btn ghost" data-view-go="memo">Voir l'aide-mémoire</button></div>
    </div>
    ${roomSvg()}
  </section>
  <section class="modules" aria-label="Modules">${cards}</section>
  <p class="note">Quatre mécaniques : choix unique, repérage d'écarts, remise en ordre des étapes et classement des locaux par zone de risque. Chaque réponse est classée : bonne pratique, acceptable, écart de pratique, ou erreur à risque infectieux. Références : SF2H, HCSP et CPias. Situations fictives ; le protocole de votre établissement prévaut. Durée indicative : 10 à 15 minutes par module.</p>`, "home");
  main.querySelector("[data-full]").addEventListener("click", () => start([1, 2, 3]));
  main.querySelectorAll("[data-start]").forEach(b => b.addEventListener("click", () => start([+b.dataset.start])));
  main.querySelector("[data-view-go]").addEventListener("click", () => go("memo"));
}

function roomSvg() {
  const pin = (x, y, n) => `<g><circle cx="${x}" cy="${y}" r="11" fill="#5fd4c4"/><text x="${x}" y="${y + 4}" text-anchor="middle" class="pin">${n}</text></g>`;
  return `<svg class="cascade" viewBox="0 0 400 260" role="img" aria-label="Plan d'une chambre : les étapes numérotées vont du bandeau lumineux au sol, en passant par le chevet, le lit, la poignée puis les sanitaires, du plus propre au plus sale">
    <rect x="6" y="10" width="388" height="232" rx="14" fill="#123f3d" stroke="#2f5654"/>
    <rect x="22" y="26" width="246" height="200" rx="10" fill="#0f5a54" stroke="#5fd4c4" stroke-width="1.5"/>
    <text x="36" y="48" class="big">Chambre</text>
    <rect x="40" y="62" width="150" height="10" rx="3" fill="#f2b33d" opacity=".85"/>
    <rect x="70" y="92" width="100" height="70" rx="8" fill="none" stroke="#7fe0d2" stroke-dasharray="3 4"/>
    <text x="98" y="132">lit</text>
    <rect x="182" y="96" width="32" height="30" rx="4" fill="none" stroke="#7fe0d2"/>
    <text x="184" y="146">chevet</text>
    <rect x="260" y="168" width="8" height="46" fill="#f2b33d"/>
    <rect x="280" y="26" width="104" height="120" rx="10" fill="#3a2b12" stroke="#f2b33d" stroke-width="1.2"/>
    <text x="290" y="48" class="big">Sanitaires</text>
    <text x="292" y="66">lavabo</text>
    <text x="292" y="82">douche</text>
    <text x="292" y="98">WC en dernier</text>
    ${pin(52, 67, 1)}${pin(198, 111, 2)}${pin(120, 100, 3)}${pin(246, 160, 4)}${pin(354, 124, 5)}${pin(60, 206, 6)}
    <path class="flow" d="M80 206 H226" stroke="#5fd4c4" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M218 198 l10 8 -10 8" stroke="#5fd4c4" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="84" y="192">sol : du fond → porte</text>
    <text x="282" y="176">propre</text>
    <text x="282" y="192">  ↓</text>
    <text x="282" y="208">sale</text>
    <text x="330" y="176">haut</text>
    <text x="330" y="192">  ↓</text>
    <text x="330" y="208">bas</text>
  </svg>`;
}

/* Parcours */
function start(ids) {
  state.queue = ids; state.qi = 0; state.ii = 0;
  ids.forEach(id => { const m = M.find(x => x.id === id); m.items.forEach(it => { delete state.answers[it.id]; delete state.order[it.id]; }); });
  if (!state.started) { track("Jeu démarré"); state.started = true; }
  track(`Module ${ids[0]} démarré`);
  renderItem();
}
const curMod = () => M.find(x => x.id === state.queue[state.qi]);

function head(m, it) {
  const total = m.items.length;
  return `<div class="playhead">
    <span class="chip">Module ${m.id} · ${esc(m.short)}</span>
    <div class="progress" aria-hidden="true"><span style="width:${100 * state.ii / total}%"></span></div>
    <span class="count">${state.ii + 1} / ${total}</span>
  </div>`;
}

function renderItem() {
  const m = curMod(), it = m.items[state.ii];
  let body = "", validate = "";
  if (it.type === "order") {
    const order = state.order[it.id] || (state.order[it.id] = shuffleNotIdentity(it.steps.length));
    body = `<p class="hint">Touchez les étapes dans l'ordre. Touchez une étape placée pour la retirer.</p>
      <div class="ordwrap">
        <ol class="placed" id="placed" aria-label="Votre ordre"></ol>
        <div class="pool" id="pool" role="group" aria-label="Étapes à placer">
          ${order.map(i => `<button class="opt chipstep" data-i="${i}">${esc(it.steps[i])}</button>`).join("")}
        </div>
      </div>`;
    validate = `<button class="btn" id="validate" disabled>Valider mon ordre</button>`;
  } else if (it.type === "sort") {
    const order = state.order[it.id] || (state.order[it.id] = shuffle(it.rows.map((_, i) => i)));
    body = `<div class="sort" role="group" aria-labelledby="q">
      ${order.map(ri => `<div class="srow" data-r="${ri}"><div class="slbl">${esc(it.rows[ri].t)}</div>
        <div class="seg" role="radiogroup" aria-label="${esc(it.rows[ri].t)}">${Z.map((z, zi) => `<button role="radio" aria-checked="false" data-z="${zi}" title="${esc(z)}"><b>${zi + 1}</b><span>${esc(z.split(" · ")[1])}</span></button>`).join("")}</div></div>`).join("")}
    </div>`;
    validate = `<button class="btn" id="validate" disabled>Valider mon classement</button>`;
  } else {
    const order = state.order[it.id] || (state.order[it.id] = shuffle(it.options.map((_, i) => i)));
    const isMulti = it.type === "multi";
    body = `<div class="opts ${isMulti ? "multi" : ""}" role="group" aria-labelledby="q">
        ${order.map((oi, n) => `<button class="opt" data-i="${oi}" aria-pressed="false"><span class="k">${isMulti ? "" : String.fromCharCode(65 + n)}</span><span class="t">${esc(it.options[oi].t)}</span></button>`).join("")}
      </div>`;
    if (isMulti) validate = `<button class="btn" id="validate">Valider ma sélection</button>`;
  }
  show(`${head(m, it)}
  <div class="stage">
    <section class="card">
      <span class="count">Situation ${esc(it.id)} · ${{ choice: "Choix", multi: "Repérage", order: "Remise en ordre", sort: "Classement" }[it.type]}</span>
      <h2>${esc(it.title)}</h2>
      <p class="ctx">${esc(it.context)}</p>
      <p class="question" id="q">${esc(it.question)}</p>
      ${body}
      <div id="after"></div>
      <div class="actions">
        <button class="btn ghost" id="quit">Quitter</button>
        ${validate}
      </div>
    </section>
  </div>`, "home");
  document.getElementById("quit").addEventListener("click", home);
  if (it.type === "order") return bindOrder(it);
  if (it.type === "sort") return bindSort(it);
  const btns = [...main.querySelectorAll(".opt")];
  if (it.type === "multi") {
    btns.forEach(b => b.addEventListener("click", () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true")));
    document.getElementById("validate").addEventListener("click", () => validateMulti(it, btns));
  } else {
    btns.forEach(b => b.addEventListener("click", () => answerChoice(it, btns, +b.dataset.i)));
  }
}

/* Remise en ordre */
function bindOrder(it) {
  const placed = document.getElementById("placed"), pool = document.getElementById("pool"), val = document.getElementById("validate");
  const seq = [];
  const refresh = () => {
    placed.innerHTML = seq.length ? seq.map((i, n) => `<li><button class="opt placedstep" data-i="${i}" aria-label="Retirer : ${esc(it.steps[i])}"><span class="k">${n + 1}</span><span class="t">${esc(it.steps[i])}</span></button></li>`).join("") : `<li class="empty">Votre ordre apparaîtra ici.</li>`;
    pool.querySelectorAll(".chipstep").forEach(b => { b.hidden = seq.includes(+b.dataset.i); });
    val.disabled = seq.length !== it.steps.length;
    placed.querySelectorAll(".placedstep").forEach(b => b.addEventListener("click", () => { seq.splice(seq.indexOf(+b.dataset.i), 1); refresh(); }));
  };
  pool.querySelectorAll(".chipstep").forEach(b => b.addEventListener("click", () => { seq.push(+b.dataset.i); refresh(); if (seq.length === it.steps.length) val.focus(); }));
  refresh();
  val.addEventListener("click", () => {
    const pos = {}; seq.forEach((s, p) => { pos[s] = p; });
    let inv = 0;
    for (let a = 0; a < seq.length; a++) for (let b = a + 1; b < seq.length; b++) if (seq[a] > seq[b]) inv++;
    const crit = (it.crit || []).some(([a, b]) => pos[a] > pos[b]);
    const pts = crit ? 0 : inv === 0 ? 2 : inv === 1 ? 1 : 0;
    const grade = crit ? "critique" : pts === 2 ? "ok" : pts === 1 ? "partiel" : "ecart";
    state.answers[it.id] = { pts, crit, grade };
    pool.remove(); main.querySelector(".hint")?.remove(); val.remove();
    placed.innerHTML = seq.map((i, n) => {
      const good = i === n;
      return `<li><div class="opt ${good ? "g-ok" : crit && (it.crit || []).some(([a, b]) => (a === i || b === i) && pos[a] > pos[b]) ? "g-critique" : "g-ecart"}"><span class="k">${n + 1}</span><span class="t">${esc(it.steps[i])}<span class="tag">${good ? "Bien placé" : `Attendu en position ${i + 1}`}</span></span></div></li>`;
    }).join("");
    placed.insertAdjacentHTML("afterend", `<div class="expected"><h3>Ordre attendu</h3><ol>${it.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></div>`);
    const label = inv === 0 ? "Ordre exact" : crit ? `Inversion à risque (${inv} paire${inv > 1 ? "s" : ""} mal ordonnée${inv > 1 ? "s" : ""})` : `${inv} paire${inv > 1 ? "s" : ""} d'étapes inversée${inv > 1 ? "s" : ""}`;
    after(it, label, grade);
  });
}

/* Classement par zone */
function bindSort(it) {
  const val = document.getElementById("validate"), choice = {};
  main.querySelectorAll(".srow").forEach(row => {
    const r = +row.dataset.r;
    row.querySelectorAll("[data-z]").forEach(b => b.addEventListener("click", () => {
      choice[r] = +b.dataset.z;
      row.querySelectorAll("[data-z]").forEach(x => x.setAttribute("aria-checked", x === b ? "true" : "false"));
      val.disabled = Object.keys(choice).length !== it.rows.length;
    }));
  });
  val.addEventListener("click", () => {
    let err = 0, crit = false;
    main.querySelectorAll(".srow").forEach(row => {
      const r = +row.dataset.r, row_ = it.rows[r], c = choice[r];
      const good = c === row_.z, isCrit = !good && (row_.crit || []).includes(c);
      if (!good) err++; if (isCrit) crit = true;
      row.classList.add(good ? "g-ok" : isCrit ? "g-critique" : "g-ecart");
      row.querySelectorAll("[data-z]").forEach(b => { b.disabled = true; if (+b.dataset.z === row_.z) b.classList.add("expect"); });
      row.querySelector(".slbl").insertAdjacentHTML("beforeend", `<span class="tag">${good ? "Bien classé" : `Attendu : ${esc(Z[row_.z])}${isCrit ? " · sous-classement à risque" : ""}`}</span>`);
    });
    const pts = crit ? 0 : err === 0 ? 2 : err === 1 ? 1 : 0;
    const grade = crit ? "critique" : pts === 2 ? "ok" : pts === 1 ? "partiel" : "ecart";
    state.answers[it.id] = { pts, crit, grade };
    val.remove();
    after(it, err === 0 ? "Classement exact" : (err > 1 ? `${err} locaux mal classés` : "1 local mal classé"), grade);
  });
}

function answerChoice(it, btns, i) {
  const o = it.options[i], g = GRADE[o.g];
  state.answers[it.id] = { pts: g.pts, crit: o.g === "critique", grade: o.g };
  btns.forEach(b => {
    const oi = +b.dataset.i, ob = it.options[oi];
    b.disabled = true;
    if (oi === i) { b.setAttribute("aria-pressed", "true"); b.classList.add("g-" + ob.g); b.querySelector(".t").insertAdjacentHTML("beforeend", `<span class="tag">Votre choix · ${GRADE[ob.g].label}</span><span class="fb">${esc(ob.fb)}</span>`); }
    else if (ob.g === "ok") { b.classList.add("g-ok"); b.querySelector(".t").insertAdjacentHTML("beforeend", `<span class="tag">Bonne pratique</span><span class="fb">${esc(ob.fb)}</span>`); }
    else b.classList.add("dim");
  });
  after(it, o.g === "ok" ? "Bonne pratique" : g.label, o.g);
}

function validateMulti(it, btns) {
  let missed = 0, falsePos = 0, crit = false;
  btns.forEach(b => {
    const o = it.options[+b.dataset.i], sel = b.getAttribute("aria-pressed") === "true";
    b.disabled = true;
    let cls, tag;
    if (o.pick && sel) { cls = "g-ok"; tag = "Bien repéré"; }
    else if (o.pick && !sel) { missed++; if (o.crit) crit = true; cls = o.crit ? "g-critique" : "g-ecart"; tag = o.crit ? "Oublié · oubli à risque" : "Oublié"; }
    else if (!o.pick && sel) { falsePos++; cls = "g-partiel"; tag = "Pas attendu"; }
    else { cls = "dim"; tag = "Pas attendu, non sélectionné"; }
    b.classList.add(cls);
    b.querySelector(".t").insertAdjacentHTML("beforeend", `<span class="tag">${tag}</span>`);
  });
  const err = missed + falsePos;
  const pts = crit ? 0 : err === 0 ? 2 : err === 1 ? 1 : 0;
  const grade = crit ? "critique" : pts === 2 ? "ok" : pts === 1 ? "partiel" : "ecart";
  state.answers[it.id] = { pts, crit, grade };
  document.getElementById("validate").remove();
  const label = err === 0 ? "Sans faute" : `${missed} oubli${missed > 1 ? "s" : ""}, ${falsePos} sélection${falsePos > 1 ? "s" : ""} en trop`;
  after(it, label, grade);
}

function after(it, label, grade) {
  const m = curMod(), last = state.ii === m.items.length - 1;
  document.getElementById("after").innerHTML = `<div class="verdict" aria-live="polite">
    <h3 style="color:var(--${grade === "ok" ? "ok" : grade === "partiel" ? "part" : grade === "critique" ? "crit" : "bad"})">${esc(label)}</h3>
    <p>${esc(it.explain)}</p>
    <p class="src">Sources : ${srcLinks(it.src)}</p>
  </div>`;
  const act = main.querySelector(".actions");
  act.insertAdjacentHTML("beforeend", `<button class="btn" id="next">${last ? "Voir le bilan du module" : "Situation suivante"}</button>`);
  const nx = document.getElementById("next");
  nx.addEventListener("click", () => { if (last) moduleEnd(); else { state.ii++; renderItem(); } });
  nx.focus({ preventScroll: true });
  document.getElementById("after").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function moduleEnd() {
  const m = curMod(), r = modResult(m);
  track(`Module ${m.id} terminé`);
  const pct = Math.round(100 * r.pts / r.max);
  const toReview = m.items.filter(it => state.answers[it.id] && state.answers[it.id].grade !== "ok");
  const hasNext = state.qi < state.queue.length - 1;
  show(`<section class="card">
    <span class="chip">Bilan · Module ${m.id}</span>
    <h1 style="margin-top:.8rem">${esc(m.title)}</h1>
    <div class="score"><span class="big">${pct} %</span><span>${r.pts} points sur ${r.max}</span></div>
    <div class="stats">
      <div class="stat"><b>${m.items.filter(it => state.answers[it.id]?.grade === "ok").length}</b><span>bonnes pratiques</span></div>
      <div class="stat"><b>${toReview.filter(it => !state.answers[it.id].crit).length}</b><span>réponses à revoir</span></div>
      <div class="stat crit"><b>${r.crit}</b><span>erreur${r.crit > 1 ? "s" : ""} à risque</span></div>
    </div>
    <h3>${toReview.length ? "Points à retravailler" : "Aucun point à retravailler"}</h3>
    ${toReview.length ? `<ul class="review">${toReview.map(it => `<li class="${state.answers[it.id].crit ? "critique" : ""}"><b>${esc(it.id)} · ${esc(it.title)}</b>${esc(it.explain)}</li>`).join("")}</ul>` : `<p>Toutes les situations ont reçu la réponse attendue.</p>`}
    <div class="actions">
      <button class="btn ghost" id="home">Accueil</button>
      <button class="btn ghost" id="print">Imprimer le bilan</button>
      <button class="btn ghost" id="attest">Mon attestation</button>
      ${hasNext ? `<button class="btn" id="cont">Module suivant</button>` : state.queue.length > 1 ? `<button class="btn" id="final">Bilan du parcours</button>` : ""}
    </div>
  </section>`, "home");
  document.getElementById("home").addEventListener("click", home);
  document.getElementById("print").addEventListener("click", () => window.print());
  document.getElementById("attest").addEventListener("click", () => window.SGAttestation?.open({ jeu: "Du propre au sale", module: `module ${m.id} : ${m.title}`, code: "DPS", color: ATT_COLOR, ratio: r.pts / r.max, critical: r.crit }));
  if (hasNext) document.getElementById("cont").addEventListener("click", () => { state.qi++; state.ii = 0; track(`Module ${curMod().id} démarré`); renderItem(); });
  const f = document.getElementById("final"); if (f) f.addEventListener("click", finalEnd);
}

function finalEnd() {
  track("Parcours terminé");
  let pts = 0, max = 0, crit = 0;
  const rows = M.map(m => { const r = modResult(m); pts += r.pts; max += r.max; crit += r.crit; const p = Math.round(100 * r.pts / r.max);
    return `<div class="bar"><span class="lbl">${m.id}. ${esc(m.short)}</span><span class="track"><span style="width:${p}%"></span></span><span class="pct">${p} %</span></div>`; }).join("");
  const pct = Math.round(100 * pts / max);
  const msg = crit ? "Des erreurs à risque ont été relevées : à reprendre en débriefing avant toute autre chose." : pts / max >= 0.85 ? "Très bonne maîtrise des règles du bionettoyage, de la préparation aux situations à risque." : pts / max >= 0.8 ? "Bases acquises ; les points à revoir sont listés dans chaque bilan de module." : "Seuil de réussite non atteint ; les points à revoir sont listés dans chaque bilan de module.";
  show(`<section class="card">
    <span class="chip">Bilan du parcours</span>
    <h1 style="margin-top:.8rem">Du propre au sale</h1>
    <div class="score"><span class="big">${pct} %</span><span>${pts} points sur ${max} · ${crit} erreur${crit > 1 ? "s" : ""} à risque</span></div>
    <div class="bars">${rows}</div>
    <p>${msg}</p>
    <p class="note">Ce bilan est un outil pédagogique : ce n'est pas une évaluation des compétences.</p>
    <div class="actions"><button class="btn ghost" id="print">Imprimer</button><button class="btn" id="attest">Obtenir mon attestation</button><button class="btn" id="home">Retour à l'accueil</button></div>
  </section>`, "home");
  document.getElementById("home").addEventListener("click", home);
  document.getElementById("print").addEventListener("click", () => window.print());
  document.getElementById("attest").addEventListener("click", () => window.SGAttestation?.open({ jeu: "Du propre au sale", module: "parcours complet des 3 modules", code: "DPS", color: ATT_COLOR, ratio: pts / max, critical: crit }));
}

/* Pages annexes */
function memo() {
  show(`<section class="page">
    <h1>Aide-mémoire</h1>
    <p>Repères issus des recommandations CPias 2017, SF2H et HCSP (${srcLinks(["S1", "S2", "S4"])}). La cartographie des locaux, les produits et le cadencier sont fixés par chaque établissement avec son EOH.</p>
    <h2>Les quatre zones de risque</h2>
    <div class="tablewrap"><table class="memo">
      <thead><tr><th>Zone</th><th>Exemples</th><th>Entretien</th></tr></thead>
      <tbody>
        <tr><td><b>1</b> · risque faible</td><td>Bureaux, salles de réunion, halls, escaliers, circulations hors soins</td><td>Quotidien ou selon cadencier ; objectif : propreté visuelle</td></tr>
        <tr><td><b>2</b> · risque moyen</td><td>Chambres de médecine, salles de soins, circulations des unités de soins, sanitaires communs</td><td>Quotidien ; détergent-désinfectant sur les surfaces hautes</td></tr>
        <tr><td><b>3</b> · risque élevé</td><td>Réanimation, soins continus, urgences, SSPI</td><td>Quotidien, pluriquotidien selon l'activité ; détergent-désinfectant</td></tr>
        <tr><td><b>4</b> · très haut risque</td><td>Blocs opératoires et obstétricaux, imagerie interventionnelle, greffes, grands brûlés</td><td>Pluriquotidien et entre deux interventions ; détergent-désinfectant</td></tr>
      </tbody></table></div>
    <h2>Les règles d'or</h2>
    <ul class="list">
      <li>Tenue propre et dédiée, sans bijou, ongles courts sans vernis, cheveux attachés.</li>
      <li>Friction hydroalcoolique en début et fin d'activité, à chaque interruption, après chaque retrait de gants. Gants changés entre chaque chambre.</li>
      <li>Du plus propre au plus sale, du haut vers le bas, du fond vers la porte. Chambre du patient immunodéprimé en premier, chambre en précautions complémentaires en dernier.</li>
      <li>Lavette pliée en quatre, huit faces, jamais retrempée ; une lavette par chambre, changée au passage aux sanitaires.</li>
      <li>Produit pulvérisé sur la lavette, pas sur la surface ; dose du fabricant ; temps de contact respecté, séchage sans essuyage.</li>
      <li>Balayage humide avant tout lavage du sol ; ne pas trop mouiller ; pré-imprégnation de préférence.</li>
      <li>Jamais de mélange de produits. Eau de Javel uniquement après détergence et rinçage ; diluée, elle se conserve 24 heures.</li>
      <li>Toute souillure se nettoie sans délai. Tracer ce qui est fait, ne pas tracer ce qui ne l'est pas, et transmettre.</li>
    </ul>
    <h2>Chronologie d'une chambre</h2>
    <ol class="list">
      <li>Hygiène des mains, gants et tablier. Évacuer les déchets, appliquer le produit dans les sanitaires, aérer porte fermée.</li>
      <li>Bandeau lumineux, puis chevet et adaptable, fauteuil, lit, poignées et interrupteurs.</li>
      <li>Sanitaires : miroir et tablette, lavabo, douche, WC en dernier.</li>
      <li>Sol : balayage humide puis lavage, du fond vers la porte.</li>
      <li>Retrait des EPI, hygiène des mains, traçabilité.</li>
    </ol>
    <h2>Quand renforcer</h2>
    <div class="tablewrap"><table class="memo">
      <thead><tr><th>Situation</th><th>Ce qui change</th></tr></thead>
      <tbody>
        <tr><td><i class="noi">Clostridioides difficile</i></td><td>Procédé sporicide au moins quotidien : détergence, rinçage, eau de Javel à 0,5 %, 10 minutes, rinçage des surfaces métalliques ; ou détergent-désinfectant sporicide (NF EN 17126, NF EN 17846). Lavage des mains au savon puis friction.</td></tr>
        <tr><td>BHRe, ABRI</td><td>Renforcement si dispersion fécale ; parties communes et surfaces touchées si le patient déambule. Bionettoyage complet à la sortie avant toute admission.</td></tr>
        <tr><td>Épidémie (GEA, IRA, gale)</td><td>Fréquence renforcée jusqu'au pluriquotidien, produit adapté au micro-organisme, suspension de l'éco-nettoyage.</td></tr>
        <tr><td>Patient immunodéprimé</td><td>Dépoussiérage humide de toutes les surfaces avec un détergent-désinfectant bactéricide et fongicide ; vapeur et entretien mécanisé hors présence du patient ; aspirateur à filtre HEPA.</td></tr>
      </tbody></table></div>
    <h2>Ce qui n'est pas recommandé</h2>
    <ul class="list">
      <li>Microfibre et eau seule sur les surfaces hautes des chambres en établissement de santé (SF2H, avril 2025).</li>
      <li>Eau ozonée pour l'entretien des sols et surfaces (SF2H, avril 2025).</li>
      <li>Désinfection des surfaces par voie aérienne en routine (SF2H, 2012).</li>
      <li>Vapeur en présence du patient ; balayage à sec ; surdosage des produits.</li>
    </ul>
  </section>`, "memo");
}

function guide() {
  show(`<section class="page">
    <h1>Animer une séance</h1>
    <p>Format conseillé : 45 à 60 minutes, en petit groupe (4 à 10 personnes), sur grand écran ou chacun sur son téléphone. Idéalement avec un chariot de ménage réel à côté de l'écran.</p>
    <h2>Déroulé</h2>
    <ol class="list">
      <li><b>Introduction (5 min)</b> : rappeler que l'environnement proche du patient est un réservoir de micro-organismes, et que les mains et les lavettes les transportent.</li>
      <li><b>Jeu (30 à 40 min)</b> : un module par profil, ou le parcours complet. Faire voter le groupe avant chaque réponse ; pour les remises en ordre, demander à un participant de proposer l'ordre à voix haute.</li>
      <li><b>Débriefing (10 à 15 min)</b> : reprendre en priorité les erreurs à risque, puis confronter chaque situation au protocole local : cadencier, produits référencés, fiches techniques, feuille de traçabilité.</li>
    </ol>
    <h2>Choisir le module selon le public</h2>
    <ul class="list">${M.map(m => `<li><b>Module ${m.id}, ${esc(m.title)}</b> : ${esc(m.public)}</li>`).join("")}</ul>
    <h2>Points de vigilance</h2>
    <ul class="list">
      <li>Les produits, dilutions et fréquences varient selon les établissements : adaptez le débriefing à vos fiches techniques.</li>
      <li>Le score n'est pas une évaluation individuelle. L'attestation de fin de module ou de parcours indique seulement le palier atteint (seuil de réussite : 80 %, sans erreur à risque).</li>
      <li>Aucune donnée personnelle n'est collectée ; la mesure d'audience, sur le site public, est agrégée et sans cookie.</li>
    </ul>
  </section>`, "guide");
}

function sources() {
  show(`<section class="page">
    <h1>Sources</h1>
    <p>Références utilisées pour les corrections et les explications. Consultées en décembre 2026.</p>
    <ul class="srclist">${Object.entries(S).map(([k, v]) => `<li><span class="id">${k}</span>${esc(v.t)} <a href="${v.u}" target="_blank" rel="noopener">Consulter</a></li>`).join("")}</ul>
  </section>`, "sources");
}

home();
})();
