# jermonim-cmd.github.io
TO use for quiz web hosting

<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>GéoQuiz — Géométrie Sec 1 · Ziyad</title>

<!-- PWA -->
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#7c3aed">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Quiz Ziyad">
<link rel="apple-touch-icon" href="icon.svg">

<style>
:root {
  --bg: #0d0d1f;
  --card: #161630;
  --card2: #1e1e3a;
  --text: #e2e8f0;
  --muted: #8892a4;
  --success: #10b981;
  --error: #ef4444;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  overflow-x: hidden;
}
body::before {
  content: '';
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background:
    radial-gradient(ellipse at 20% 20%, rgba(124,58,237,.12) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 80%, rgba(16,185,129,.08) 0%, transparent 60%);
  pointer-events: none; z-index: 0;
}
.screen { position: relative; z-index: 1; min-height: 100vh; display: none; }
.screen.active { display: block; }

/* ── TOP NAV ── */
.top-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; justify-content: center; gap: 8px; padding: 10px 16px;
  background: rgba(13,13,31,.85); backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(124,58,237,.12);
}
.nav-tab {
  padding: 7px 20px; border-radius: 20px; font-size: .85rem; font-weight: 600;
  cursor: pointer; text-decoration: none; transition: all .2s; border: none; font-family: inherit;
}
.nav-tab.geo  { background: rgba(124,58,237,.2);  color: #c4b5fd; border: 1px solid rgba(124,58,237,.4); }
.nav-tab.dec  { background: rgba(245,158,11,.12); color: #fcd34d; border: 1px solid rgba(245,158,11,.3); }
.nav-tab.sci  { background: rgba(5,150,105,.12);  color: #6ee7b7; border: 1px solid rgba(5,150,105,.3); }
.nav-tab.geo:hover { background: rgba(124,58,237,.35); }
.nav-tab.dec:hover { background: rgba(245,158,11,.25); }
.nav-tab.sci:hover { background: rgba(5,150,105,.28); }

/* ── HOME ── */
.home-header {
  text-align: center; padding: 90px 20px 24px;
}
.home-header h1 {
  font-size: clamp(2rem, 6vw, 3rem); font-weight: 900;
  background: linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  letter-spacing: -1px;
}
.home-header .sub { color: var(--muted); margin-top: 6px; font-size: 1rem; }
.week-badge {
  display: inline-block; margin-top: 14px;
  background: rgba(124,58,237,.15); border: 1px solid rgba(124,58,237,.35);
  border-radius: 20px; padding: 5px 18px; font-size: .8rem; color: #a78bfa;
}
.topics-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 16px; max-width: 960px; margin: 0 auto; padding: 16px 20px 60px;
}
.topic-card {
  background: var(--card); border-radius: 18px; padding: 26px 24px;
  cursor: pointer; border: 1px solid rgba(255,255,255,.05);
  transition: transform .25s, box-shadow .25s, border-color .25s;
  position: relative; overflow: hidden;
}
.topic-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
  background: var(--tc, #7c3aed);
}
.topic-card:hover {
  transform: translateY(-5px); border-color: rgba(255,255,255,.12);
  box-shadow: 0 24px 48px rgba(0,0,0,.4);
}
.tc-icon { font-size: 2.4rem; margin-bottom: 12px; }
.tc-name { font-size: 1.15rem; font-weight: 700; margin-bottom: 6px; }
.tc-desc { color: var(--muted); font-size: .83rem; line-height: 1.5; }
.tc-meta {
  display: flex; justify-content: space-between; align-items: center;
  margin-top: 16px; font-size: .78rem; color: var(--muted);
}
.tc-score {
  background: rgba(124,58,237,.18); border-radius: 12px;
  padding: 2px 10px; color: #a78bfa; font-weight: 600;
}

/* ── QUIZ ── */
#quiz-screen { max-width: 720px; margin: 0 auto; padding: 80px 20px 60px; }
#results-screen { max-width: 620px; margin: 0 auto; padding: 80px 20px 60px; }
.back-btn {
  background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.09);
  color: var(--text); padding: 8px 16px; border-radius: 8px;
  cursor: pointer; font-size: .9rem; margin-bottom: 18px;
  display: inline-flex; align-items: center; gap: 6px; transition: background .2s;
}
.back-btn:hover { background: rgba(255,255,255,.1); }
.quiz-title { font-size: 1.25rem; font-weight: 700; margin-bottom: 4px; }
.prog-row { display: flex; align-items: center; gap: 12px; margin-top: 12px; }
.prog-bar { flex: 1; height: 7px; background: rgba(255,255,255,.08); border-radius: 4px; overflow: hidden; }
.prog-fill { height: 100%; background: linear-gradient(90deg, #7c3aed, #4f46e5); border-radius: 4px; transition: width .45s ease; }
.prog-txt { font-size: .82rem; color: var(--muted); white-space: nowrap; }

.q-card {
  background: var(--card); border-radius: 20px; padding: 30px 28px;
  border: 1px solid rgba(255,255,255,.05); margin-top: 22px;
  animation: fadeUp .35s ease;
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
.q-num { font-size: .75rem; color: #a78bfa; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 10px; }
.q-text { font-size: 1.15rem; font-weight: 500; line-height: 1.65; margin-bottom: 24px; }
.opts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 11px; }
@media (max-width: 480px) { .opts-grid { grid-template-columns: 1fr; } }

.opt-btn {
  background: rgba(255,255,255,.04); border: 2px solid rgba(255,255,255,.07);
  border-radius: 12px; padding: 14px 18px; cursor: pointer; color: var(--text);
  font-size: .98rem; text-align: left; display: flex; align-items: center;
  gap: 12px; transition: background .18s, border-color .18s; font-family: inherit;
}
.opt-btn:hover:not(:disabled) {
  background: rgba(124,58,237,.14); border-color: rgba(124,58,237,.45);
}
.opt-btn.correct { background: rgba(16,185,129,.14); border-color: #10b981; }
.opt-btn.wrong   { background: rgba(239,68,68,.14);  border-color: #ef4444;  }
.opt-btn:disabled { cursor: default; }
.opt-letter {
  width: 28px; height: 28px; border-radius: 50%; flex-shrink: 0;
  background: rgba(255,255,255,.08); display: flex; align-items: center;
  justify-content: center; font-size: .82rem; font-weight: 700;
}
.opt-btn.correct .opt-letter { background: rgba(16,185,129,.3); }
.opt-btn.wrong   .opt-letter { background: rgba(239,68,68,.3); }

.feedback {
  margin-top: 16px; padding: 14px 18px; border-radius: 12px;
  font-size: .92rem; line-height: 1.55; animation: fadeUp .3s ease;
}
.feedback.ok  { background: rgba(16,185,129,.1);  border: 1px solid rgba(16,185,129,.3);  color: #6ee7b7; }
.feedback.err { background: rgba(239,68,68,.1);   border: 1px solid rgba(239,68,68,.3);   color: #fca5a5; }
.next-btn {
  width: 100%; margin-top: 16px; padding: 14px;
  background: linear-gradient(135deg, #7c3aed, #4f46e5);
  border: none; border-radius: 13px; color: #fff;
  font-size: 1rem; font-weight: 700; cursor: pointer; font-family: inherit;
  transition: opacity .2s, transform .2s;
}
.next-btn:hover { opacity: .9; transform: translateY(-1px); }

/* ── RESULTS ── */
#results-screen { max-width: 620px; margin: 0 auto; padding: 20px 20px 60px; }
.res-top { text-align: center; padding: 36px 0 28px; }
.score-wrap {
  position: relative; width: 150px; height: 150px; margin: 0 auto 22px;
}
.score-svg { transform: rotate(-90deg); }
.score-bg { fill: none; stroke: rgba(255,255,255,.06); stroke-width: 12; }
.score-arc { fill: none; stroke-width: 12; stroke-linecap: round; transition: stroke-dashoffset 1s ease; }
.score-inner {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.score-num { font-size: 2.8rem; font-weight: 900; line-height: 1; }
.score-den { font-size: .85rem; color: var(--muted); }
.res-msg { font-size: 1.5rem; font-weight: 800; margin-bottom: 6px; }
.res-sub { color: var(--muted); margin-bottom: 30px; }

.review-list { display: flex; flex-direction: column; gap: 11px; margin-bottom: 24px; }
.rev-item {
  background: var(--card); border-radius: 13px; padding: 14px 16px;
  border: 1px solid rgba(255,255,255,.05); display: flex; gap: 12px; align-items: flex-start;
}
.rev-icon { font-size: 1.1rem; flex-shrink: 0; margin-top: 1px; }
.rev-q { font-size: .88rem; margin-bottom: 4px; line-height: 1.4; }
.rev-a { font-size: .8rem; }
.ok-ans  { color: #10b981; }
.err-ans { color: #ef4444; }

.res-actions { display: flex; flex-direction: column; gap: 11px; }
.act-btn {
  padding: 14px; border-radius: 13px; font-size: 1rem; font-weight: 700;
  cursor: pointer; border: none; font-family: inherit; transition: opacity .2s, transform .2s; width: 100%;
}
.act-btn:hover { opacity: .9; transform: translateY(-1px); }
.act-primary { background: linear-gradient(135deg, #7c3aed, #4f46e5); color: #fff; }
.act-secondary { background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1); color: var(--text); }

/* confetti */
.conf { position: fixed; border-radius: 3px; animation: fall linear forwards; z-index: 9999; pointer-events: none; }
@keyframes fall {
  0%   { transform: translateY(-20px) rotate(0deg); opacity: 1; }
  100% { transform: translateY(105vh) rotate(720deg); opacity: 0; }
}
</style>
</head>
<body>

<!-- TOP NAV -->
<nav class="top-nav">
  <span                   class="nav-tab geo">📐 Géométrie</span>
  <a href="decimaux.html" class="nav-tab dec">🔢 Décimaux</a>
  <a href="science.html"  class="nav-tab sci">🔬 Sciences</a>
</nav>

<!-- HOME -->
<div id="home-screen" class="screen active">
  <div class="home-header">
    <h1>📐 GéoQuiz</h1>
    <p class="sub">Géométrie · Secondaire 1 · Québec</p>
    <div class="week-badge" id="week-badge"></div>
  </div>
  <div class="topics-grid" id="topics-grid"></div>
</div>

<!-- QUIZ -->
<div id="quiz-screen" class="screen">
  <button class="back-btn" onclick="goHome()">← Accueil</button>
  <div class="quiz-title" id="quiz-title"></div>
  <div class="prog-row">
    <div class="prog-bar"><div class="prog-fill" id="prog-fill" style="width:0%"></div></div>
    <span class="prog-txt" id="prog-txt"></span>
  </div>
  <div id="q-container"></div>
</div>

<!-- RESULTS -->
<div id="results-screen" class="screen">
  <div class="res-top">
    <div class="score-wrap">
      <svg class="score-svg" width="150" height="150" viewBox="0 0 150 150">
        <circle class="score-bg" cx="75" cy="75" r="60"/>
        <circle class="score-arc" id="score-arc" cx="75" cy="75" r="60"
          stroke="#7c3aed"
          stroke-dasharray="377"
          stroke-dashoffset="377"/>
      </svg>
      <div class="score-inner">
        <div class="score-num" id="score-num">0</div>
        <div class="score-den">sur 10</div>
      </div>
    </div>
    <div class="res-msg" id="res-msg"></div>
    <div class="res-sub" id="res-sub"></div>
  </div>
  <div class="review-list" id="review-list"></div>
  <div class="res-actions">
    <button class="act-btn act-primary"   onclick="retryQuiz()">🔄 Recommencer ce quiz</button>
    <button class="act-btn act-secondary" onclick="goHome()">🏠 Choisir un autre sujet</button>
  </div>
</div>

<script>
// ─── Seeded RNG ───────────────────────────────────────────────
function SRNG(seed) {
  let s = seed >>> 0;
  this.next = () => { s = Math.imul(1664525, s) + 1013904223 >>> 0; return s / 0x100000000; };
  this.int  = n => Math.floor(this.next() * n);
  this.shuffle = a => {
    const r = [...a];
    for (let i = r.length - 1; i > 0; i--) { const j = this.int(i+1); [r[i],r[j]]=[r[j],r[i]]; }
    return r;
  };
  this.pick = (a, n) => this.shuffle(a).slice(0, n);
}

function weekSeed() {
  const d = new Date(), jan = new Date(d.getFullYear(), 0, 1);
  const wk = Math.floor((d - jan) / 86400000 / 7);
  return d.getFullYear() * 100 + wk;
}
function weekLabel() {
  const d = new Date(), jan = new Date(d.getFullYear(), 0, 1);
  const wk = Math.floor((d - jan) / 86400000 / 7) + 1;
  return `Semaine ${wk} · ${d.getFullYear()}`;
}

// ─── Question Bank ────────────────────────────────────────────
const TOPICS = [
  {
    id: 'angles', name: 'Angles et droites', icon: '📐', color: '#7c3aed',
    desc: 'Types d\'angles, complémentaires, supplémentaires, droites parallèles',
    qs: [
      { q:'Un angle de 65° est de type…', o:['Aigu','Droit','Obtus','Plat'], a:'Aigu',
        e:'Un angle aigu est compris entre 0° et 90°. Comme 65° < 90°, c\'est un angle aigu.' },
      { q:'Un angle de 130° est de type…', o:['Aigu','Droit','Obtus','Plat'], a:'Obtus',
        e:'Un angle obtus est compris entre 90° et 180°. 90° < 130° < 180° → obtus.' },
      { q:'Quel est le complément d\'un angle de 35°?', o:['55°','145°','45°','65°'], a:'55°',
        e:'Angles complémentaires → somme = 90°. Complément = 90° − 35° = 55°.' },
      { q:'Quel est le supplément d\'un angle de 110°?', o:['70°','80°','250°','90°'], a:'70°',
        e:'Angles supplémentaires → somme = 180°. Supplément = 180° − 110° = 70°.' },
      { q:'Deux droites perpendiculaires forment un angle de…', o:['45°','90°','180°','60°'], a:'90°',
        e:'Perpendiculaires = se croisent à angle droit = 90°.' },
      { q:'Vrai ou faux : Deux angles complémentaires peuvent tous deux être obtus.', o:['Vrai','Faux'], a:'Faux',
        e:'Leur somme serait > 180°, impossible pour deux angles dont la somme doit être 90°.' },
      { q:'A et B sont supplémentaires. Si A = 55°, alors B = ?', o:['35°','125°','115°','245°'], a:'125°',
        e:'A + B = 180° → B = 180° − 55° = 125°.' },
      { q:'Les angles alternes-internes formés par une sécante coupant deux parallèles sont…', o:['Supplémentaires','Complémentaires','Égaux','Quelconques'], a:'Égaux',
        e:'Propriété fondamentale des droites parallèles : les alternes-internes sont égaux.' },
      { q:'Les angles co-internes (même côté de la sécante) sont…', o:['Égaux','Complémentaires','Supplémentaires','Adjacents'], a:'Supplémentaires',
        e:'Les angles co-internes ont une somme de 180° (ils sont supplémentaires).' },
      { q:'Un angle droit mesure exactement…', o:['45°','60°','90°','180°'], a:'90°',
        e:'C\'est la définition d\'un angle droit.' },
      { q:'Quel est le complément de 72°?', o:['18°','108°','28°','72°'], a:'18°',
        e:'90° − 72° = 18°.' },
      { q:'Un angle plat mesure…', o:['90°','180°','270°','360°'], a:'180°',
        e:'Un angle plat correspond à une demi-rotation : 180°.' },
      { q:'Les angles correspondants (coupés par une sécante, droites parallèles) sont…', o:['Supplémentaires','Complémentaires','Égaux','Opposés'], a:'Égaux',
        e:'Angles correspondants = même position de chaque côté de la sécante → égaux.' },
      { q:'Deux angles adjacents partagent…', o:['Un côté commun et un sommet commun','Seulement un sommet','Seulement un côté','Rien'], a:'Un côté commun et un sommet commun',
        e:'Adjacents = même sommet + un côté commun, sans chevauchement.' },
      { q:'C = 42° et C, D sont complémentaires. Mesure de D?', o:['48°','138°','58°','42°'], a:'48°',
        e:'90° − 42° = 48°.' },
      { q:'Un tour complet mesure…', o:['180°','270°','360°','90°'], a:'360°',
        e:'Une révolution complète = 360°.' },
      { q:'Vrai ou faux : Deux droites parallèles se coupent en un point.', o:['Vrai','Faux'], a:'Faux',
        e:'Par définition, des droites parallèles ne se rencontrent jamais.' },
      { q:'Un angle de 89° est…', o:['Droit','Obtus','Aigu','Plat'], a:'Aigu',
        e:'89° < 90° → aigu.' },
      { q:'Quel est le supplément de 90°?', o:['0°','45°','90°','270°'], a:'90°',
        e:'180° − 90° = 90°. Le supplément d\'un angle droit est lui-même un angle droit!' },
      { q:'Vrai ou faux : Le supplément d\'un angle aigu est toujours obtus.', o:['Vrai','Faux'], a:'Vrai',
        e:'Si A est aigu (0°–90°), alors 180°−A est entre 90° et 180° → obtus.' },
      { q:'La somme des angles intérieurs d\'un triangle est…', o:['90°','180°','270°','360°'], a:'180°',
        e:'Propriété fondamentale : somme des angles d\'un triangle = 180°.' },
      { q:'À 3 h 00, les aiguilles d\'une horloge forment un angle…', o:['Aigu','Droit','Obtus','Plat'], a:'Droit',
        e:'À 3 h 00 les aiguilles sont perpendiculaires → angle droit = 90°.' },
      { q:'Quel est le complément de 75°?', o:['15°','105°','25°','85°'], a:'15°',
        e:'90° − 75° = 15°.' },
      { q:'Les angles opposés par le sommet (verticalement opposés) sont…', o:['Supplémentaires','Complémentaires','Égaux','Adjacents'], a:'Égaux',
        e:'Deux angles opposés par le sommet sont toujours égaux.' },
      { q:'Vrai ou faux : Un angle obtus peut mesurer 91°.', o:['Vrai','Faux'], a:'Vrai',
        e:'91° est entre 90° et 180° → c\'est bien un angle obtus.' }
    ]
  },
  {
    id: 'triangles', name: 'Triangles', icon: '🔺', color: '#dc2626',
    desc: 'Classification, périmètre, aire et propriétés des triangles',
    qs: [
      { q:'Un triangle dont tous les côtés sont égaux est un triangle…', o:['Isocèle','Scalène','Équilatéral','Rectangle'], a:'Équilatéral',
        e:'Équilatéral = 3 côtés égaux et 3 angles de 60°.' },
      { q:'Un triangle dont exactement deux côtés sont égaux est un triangle…', o:['Scalène','Équilatéral','Isocèle','Acutangle'], a:'Isocèle',
        e:'Isocèle = exactement 2 côtés (et 2 angles) égaux.' },
      { q:'Dans un triangle, A = 50° et B = 60°. Mesure de C?', o:['70°','80°','90°','60°'], a:'70°',
        e:'Somme = 180° → C = 180° − 50° − 60° = 70°.' },
      { q:'Périmètre d\'un triangle équilatéral de côté 8 cm?', o:['16 cm','24 cm','32 cm','8 cm'], a:'24 cm',
        e:'P = 3 × 8 = 24 cm.' },
      { q:'Aire d\'un triangle de base 10 cm et hauteur 6 cm?', o:['30 cm²','60 cm²','16 cm²','15 cm²'], a:'30 cm²',
        e:'A = (b × h) ÷ 2 = (10 × 6) ÷ 2 = 30 cm².' },
      { q:'Un triangle rectangle a un angle de 90°. La somme des deux autres angles est…', o:['180°','90°','45°','270°'], a:'90°',
        e:'180° − 90° = 90°. Les deux angles aigus sont complémentaires.' },
      { q:'Un triangle dont tous les angles sont aigus est…', o:['Obtusangle','Rectangle','Acutangle','Isocèle'], a:'Acutangle',
        e:'Acutangle = les 3 angles sont strictement inférieurs à 90°.' },
      { q:'Triangle de côtés 3 cm, 4 cm, 5 cm — type selon les côtés?', o:['Équilatéral','Isocèle','Scalène','Impossible'], a:'Scalène',
        e:'3 ≠ 4 ≠ 5, tous différents → scalène.' },
      { q:'Vrai ou faux : Un triangle peut avoir deux angles droits.', o:['Vrai','Faux'], a:'Faux',
        e:'90° + 90° = 180°, le 3ᵉ angle serait 0° → impossible.' },
      { q:'Aire d\'un triangle de base 12 cm et hauteur 5 cm?', o:['60 cm²','30 cm²','17 cm²','34 cm²'], a:'30 cm²',
        e:'(12 × 5) ÷ 2 = 30 cm².' },
      { q:'Un triangle rectangle isocèle : les deux angles aigus mesurent chacun…', o:['30°','60°','45°','90°'], a:'45°',
        e:'(180° − 90°) ÷ 2 = 45°.' },
      { q:'Périmètre d\'un triangle isocèle = 34 cm, côtés égaux = 12 cm. Quelle est la base?', o:['10 cm','8 cm','12 cm','14 cm'], a:'10 cm',
        e:'34 = 2 × 12 + base → base = 10 cm.' },
      { q:'Triangle d\'angles 30°, 60°, 90° — type selon les angles?', o:['Acutangle','Rectangle','Obtusangle','Équilatéral'], a:'Rectangle',
        e:'Il contient un angle de 90° → rectangle.' },
      { q:'Vrai ou faux : Tout triangle équilatéral est aussi isocèle.', o:['Vrai','Faux'], a:'Vrai',
        e:'Équilatéral → 3 côtés égaux → en particulier 2 côtés égaux → isocèle.' },
      { q:'Aire d\'un triangle rectangle de jambes 6 cm et 8 cm?', o:['48 cm²','24 cm²','14 cm²','28 cm²'], a:'24 cm²',
        e:'A = (6 × 8) ÷ 2 = 24 cm². Les jambes jouent le rôle de base et hauteur.' },
      { q:'Un triangle obtusangle contient…', o:['Trois angles aigus','Un angle de 90°','Un angle > 90°','Deux angles obtus'], a:'Un angle > 90°',
        e:'Obtusangle = exactement un angle obtus (> 90°) et deux angles aigus.' },
      { q:'Périmètre d\'un triangle de côtés 5, 5 et 7 cm?', o:['15 cm','17 cm','12 cm','22 cm'], a:'17 cm',
        e:'5 + 5 + 7 = 17 cm.' },
      { q:'Un triangle a un angle de 100°. Les deux autres sont forcément…', o:['Tous deux aigus','L\'un aigu, l\'autre obtus','Tous deux droits','Tous deux obtus'], a:'Tous deux aigus',
        e:'Il reste 80° à partager → chaque angle < 80° < 90° → aigus.' },
      { q:'Hauteur d\'un triangle de base 14 cm et d\'aire 42 cm²?', o:['3 cm','6 cm','9 cm','12 cm'], a:'6 cm',
        e:'42 = (14 × h) ÷ 2 → h = 84 ÷ 14 = 6 cm.' },
      { q:'Les angles d\'un triangle équilatéral mesurent chacun…', o:['45°','60°','90°','120°'], a:'60°',
        e:'180° ÷ 3 = 60°.' },
      { q:'Vrai ou faux : Un triangle scalène peut être rectangle.', o:['Vrai','Faux'], a:'Vrai',
        e:'Ex. : 3-4-5 est scalène (côtés distincts) ET rectangle (3²+4²=5²).' },
      { q:'Périmètre d\'un triangle de côtés 7,5 cm, 6,3 cm et 4,2 cm?', o:['17 cm','18 cm','18,5 cm','16,5 cm'], a:'18 cm',
        e:'7,5 + 6,3 + 4,2 = 18 cm.' },
      { q:'Lequel NE peut PAS former un triangle? (inégalité triangulaire)', o:['3, 4, 5','1, 2, 10','7, 8, 9','2, 3, 4'], a:'1, 2, 10',
        e:'1 + 2 = 3 < 10 → viole l\'inégalité triangulaire. Les autres : 3+4>5, 7+8>9, 2+3>4.' },
      { q:'Dans un triangle isocèle, les angles à la base sont…', o:['Supplémentaires','Complémentaires','Égaux','Différents'], a:'Égaux',
        e:'Dans un triangle isocèle, les deux angles situés à la base (aux extrémités du côté distinct) sont toujours égaux.' }
    ]
  },
  {
    id: 'quadrilateres', name: 'Quadrilatères', icon: '⬛', color: '#0891b2',
    desc: 'Types de quadrilatères, périmètre et aire',
    qs: [
      { q:'4 côtés égaux ET 4 angles droits → c\'est un…', o:['Rectangle','Losange','Carré','Trapèze'], a:'Carré',
        e:'Le carré réunit les propriétés du rectangle et du losange.' },
      { q:'4 côtés égaux mais pas d\'angles droits → c\'est un…', o:['Rectangle','Carré','Trapèze','Losange'], a:'Losange',
        e:'Losange = 4 côtés égaux. Avec des angles droits → carré.' },
      { q:'Aire d\'un rectangle de 12 cm × 5 cm?', o:['34 cm²','60 cm²','17 cm²','70 cm²'], a:'60 cm²',
        e:'A = l × L = 12 × 5 = 60 cm².' },
      { q:'Aire d\'un trapèze : grande base 14 cm, petite base 8 cm, hauteur 5 cm?', o:['55 cm²','110 cm²','27 cm²','70 cm²'], a:'55 cm²',
        e:'A = (14 + 8) × 5 ÷ 2 = 22 × 5 ÷ 2 = 55 cm².' },
      { q:'Périmètre d\'un carré de côté 9 cm?', o:['18 cm','36 cm','81 cm','27 cm'], a:'36 cm',
        e:'P = 4 × 9 = 36 cm.' },
      { q:'Aire d\'un parallélogramme de base 11 cm et hauteur 7 cm?', o:['36 cm²','77 cm²','56 cm²','88 cm²'], a:'77 cm²',
        e:'A = b × h = 11 × 7 = 77 cm².' },
      { q:'Somme des angles intérieurs d\'un quadrilatère?', o:['180°','270°','360°','540°'], a:'360°',
        e:'Tout quadrilatère a une somme d\'angles = 360°.' },
      { q:'Un trapèze possède exactement combien de paires de côtés parallèles?', o:['0','1','2','4'], a:'1',
        e:'1 paire de côtés parallèles (les bases). 2 paires → parallélogramme.' },
      { q:'Vrai ou faux : Tout rectangle est un parallélogramme.', o:['Vrai','Faux'], a:'Vrai',
        e:'Rectangle → 2 paires de côtés parallèles et égaux → parallélogramme avec angles droits.' },
      { q:'Les diagonales d\'un losange se croisent à…', o:['60°','45°','90°','120°'], a:'90°',
        e:'Les diagonales d\'un losange sont perpendiculaires (90°) et se bisectent mutuellement.' },
      { q:'Périmètre d\'un rectangle de 15 cm × 8 cm?', o:['23 cm','46 cm','120 cm','30 cm'], a:'46 cm',
        e:'P = 2 × (15 + 8) = 2 × 23 = 46 cm.' },
      { q:'Aire d\'un losange de diagonales 10 cm et 6 cm?', o:['30 cm²','60 cm²','16 cm²','32 cm²'], a:'30 cm²',
        e:'A = (d₁ × d₂) ÷ 2 = (10 × 6) ÷ 2 = 30 cm².' },
      { q:'Dans un parallélogramme, les côtés opposés sont…', o:['Perpendiculaires','Égaux et parallèles','Inégaux','Tous différents'], a:'Égaux et parallèles',
        e:'Propriété du parallélogramme : côtés opposés = parallèles ET égaux.' },
      { q:'Aire d\'un carré de côté 6 cm?', o:['12 cm²','36 cm²','24 cm²','48 cm²'], a:'36 cm²',
        e:'A = côté² = 6² = 36 cm².' },
      { q:'Vrai ou faux : Tout carré est un losange.', o:['Vrai','Faux'], a:'Vrai',
        e:'Le carré a 4 côtés égaux → il satisfait la définition du losange.' },
      { q:'Un trapèze isocèle a ses deux jambes (côtés non parallèles)…', o:['Perpendiculaires','Égales','Inégales','Parallèles'], a:'Égales',
        e:'Dans un trapèze isocèle, les deux jambes sont égales en longueur.' },
      { q:'Périmètre d\'un losange de côté 7 cm?', o:['14 cm','21 cm','28 cm','49 cm'], a:'28 cm',
        e:'P = 4 × 7 = 28 cm (4 côtés égaux).' },
      { q:'Périmètre d\'un parallélogramme de base 9 cm et côté 5 cm?', o:['27 cm','28 cm','18 cm','36 cm'], a:'28 cm',
        e:'P = 2 × (9 + 5) = 2 × 14 = 28 cm.' },
      { q:'L\'aire d\'un carré est 49 cm². Son côté mesure…', o:['7 cm','9 cm','6 cm','12 cm'], a:'7 cm',
        e:'Côté = √49 = 7 cm.' },
      { q:'Rectangle : périmètre 40 cm, longueur 12 cm. Largeur = ?', o:['16 cm','8 cm','28 cm','4 cm'], a:'8 cm',
        e:'2(12 + L) = 40 → 12 + L = 20 → L = 8 cm.' },
      { q:'Vrai ou faux : Tout carré est un rectangle.', o:['Vrai','Faux'], a:'Vrai',
        e:'Le carré a 4 angles droits et des côtés opposés égaux → c\'est un rectangle particulier.' },
      { q:'Dans un rectangle, les diagonales sont…', o:['Perpendiculaires','Égales et se bisectent','Inégales','Parallèles'], a:'Égales et se bisectent',
        e:'Les diagonales d\'un rectangle sont égales et se coupent en leur milieu.' },
      { q:'Vrai ou faux : Tout losange est un parallélogramme.', o:['Vrai','Faux'], a:'Vrai',
        e:'Un losange a 2 paires de côtés parallèles → c\'est un parallélogramme particulier.' }
    ]
  },
  {
    id: 'cercle', name: 'Cercle', icon: '⭕', color: '#059669',
    desc: 'Vocabulaire, circonférence et aire du cercle',
    qs: [
      { q:'Segment du centre à un point du cercle → c\'est le…', o:['Diamètre','Corde','Rayon','Arc'], a:'Rayon',
        e:'Le rayon relie le centre à n\'importe quel point sur le cercle.' },
      { q:'Le diamètre est égal à…', o:['r ÷ 2','2r','3r','r²'], a:'2r',
        e:'d = 2r. Le diamètre passe par le centre et vaut deux fois le rayon.' },
      { q:'Circonférence d\'un cercle de rayon 5 cm? (π ≈ 3,14)', o:['15,7 cm','31,4 cm','78,5 cm','25 cm'], a:'31,4 cm',
        e:'C = 2πr = 2 × 3,14 × 5 = 31,4 cm.' },
      { q:'Aire d\'un cercle de rayon 4 cm? (π ≈ 3,14)', o:['25,12 cm²','50,24 cm²','12,56 cm²','16 cm²'], a:'50,24 cm²',
        e:'A = πr² = 3,14 × 16 = 50,24 cm².' },
      { q:'Cercle de diamètre 14 cm → rayon = ?', o:['28 cm','7 cm','14 cm','3,5 cm'], a:'7 cm',
        e:'r = d ÷ 2 = 14 ÷ 2 = 7 cm.' },
      { q:'Une corde est un segment qui…', o:['Passe par le centre','Joint deux points du cercle','Est tangent au cercle','Est à l\'extérieur'], a:'Joint deux points du cercle',
        e:'Une corde joint deux points sur le cercle. Si elle passe par le centre → diamètre.' },
      { q:'Diamètre d\'un cercle de rayon 9 cm?', o:['4,5 cm','18 cm','27 cm','81 cm'], a:'18 cm',
        e:'d = 2 × 9 = 18 cm.' },
      { q:'Circonférence d\'un cercle de diamètre 10 cm? (π ≈ 3,14)', o:['31,4 cm','62,8 cm','314 cm','15,7 cm'], a:'31,4 cm',
        e:'C = π × d = 3,14 × 10 = 31,4 cm.' },
      { q:'Un secteur est délimité par…', o:['Deux cordes','Deux rayons et un arc','Un diamètre','Deux tangentes'], a:'Deux rayons et un arc',
        e:'Un secteur ressemble à une part de pizza : deux rayons + un arc.' },
      { q:'Aire d\'un cercle de rayon 10 cm? (π ≈ 3,14)', o:['31,4 cm²','62,8 cm²','314 cm²','100 cm²'], a:'314 cm²',
        e:'A = πr² = 3,14 × 100 = 314 cm².' },
      { q:'Vrai ou faux : Le diamètre est la corde la plus longue d\'un cercle.', o:['Vrai','Faux'], a:'Vrai',
        e:'Le diamètre passe par le centre → c\'est la corde maximale.' },
      { q:'Cercle de circonférence 62,8 cm → rayon? (π ≈ 3,14)', o:['10 cm','20 cm','5 cm','15 cm'], a:'10 cm',
        e:'C = 2πr → 62,8 = 6,28r → r = 10 cm.' },
      { q:'Aire d\'un cercle de diamètre 6 cm? (π ≈ 3,14)', o:['18,84 cm²','28,26 cm²','113,04 cm²','37,68 cm²'], a:'28,26 cm²',
        e:'r = 3 cm. A = 3,14 × 9 = 28,26 cm².' },
      { q:'Une tangente touche le cercle en…', o:['Deux points','Un seul point','Trois points','Aucun point'], a:'Un seul point',
        e:'Une tangente est une droite qui frôle le cercle en exactement un point.' },
      { q:'Périmètre d\'un demi-cercle de rayon 7 cm? (π ≈ 3,14)', o:['21,98 cm','35,98 cm','14 cm','65,94 cm'], a:'35,98 cm',
        e:'P = πr + 2r = 3,14×7 + 14 = 21,98 + 14 = 35,98 cm.' },
      { q:'Aire d\'un demi-cercle de rayon 5 cm? (π ≈ 3,14)', o:['39,25 cm²','78,5 cm²','15,7 cm²','19,625 cm²'], a:'39,25 cm²',
        e:'A = πr² ÷ 2 = 3,14 × 25 ÷ 2 = 39,25 cm².' },
      { q:'Cercle d\'aire 78,5 cm² → rayon? (π ≈ 3,14)', o:['5 cm','10 cm','25 cm','7 cm'], a:'5 cm',
        e:'πr² = 78,5 → r² = 25 → r = 5 cm.' },
      { q:'Le lieu des points équidistants d\'un centre s\'appelle…', o:['Disque','Cercle','Sphère','Arc'], a:'Cercle',
        e:'Le cercle est l\'ensemble des points à égale distance du centre (en 2D).' },
      { q:'Circumférence d\'un cercle de rayon 3 cm? (π ≈ 3,14)', o:['9,42 cm','18,84 cm','28,26 cm','6 cm'], a:'18,84 cm',
        e:'C = 2 × 3,14 × 3 = 18,84 cm.' },
      { q:'Cercle de circonférence 25,12 cm → diamètre? (π ≈ 3,14)', o:['4 cm','8 cm','16 cm','12 cm'], a:'8 cm',
        e:'C = πd → 25,12 = 3,14 × d → d = 8 cm.' },
      { q:'Vrai ou faux : Deux cercles de même rayon sont congruents.', o:['Vrai','Faux'], a:'Vrai',
        e:'Même rayon = même forme et même taille → superposables (congruents).' },
      { q:'Un arc est…', o:['Un rayon','Une portion de la circonférence','La surface intérieure','Un segment par le centre'], a:'Une portion de la circonférence',
        e:'Un arc est une partie de la courbe du cercle.' }
    ]
  },
  {
    id: 'polygones', name: 'Polygones réguliers', icon: '🔷', color: '#d97706',
    desc: 'Noms, angles intérieurs et périmètre des polygones réguliers',
    qs: [
      { q:'Un polygone à 5 côtés s\'appelle un…', o:['Hexagone','Pentagone','Heptagone','Octogone'], a:'Pentagone',
        e:'Penta = 5 en grec → pentagone.' },
      { q:'Un hexagone a combien de côtés?', o:['5','6','7','8'], a:'6',
        e:'Hexa = 6. Pensez aux alvéoles d\'une ruche!' },
      { q:'Somme des angles intérieurs d\'un pentagone?', o:['360°','540°','720°','450°'], a:'540°',
        e:'S = (n−2)×180° = (5−2)×180° = 540°.' },
      { q:'Mesure de chaque angle intérieur d\'un hexagone régulier?', o:['108°','120°','135°','90°'], a:'120°',
        e:'Somme = (6−2)×180° = 720°. Chaque angle = 720° ÷ 6 = 120°.' },
      { q:'Périmètre d\'un hexagone régulier de côté 5 cm?', o:['25 cm','30 cm','36 cm','24 cm'], a:'30 cm',
        e:'P = 6 × 5 = 30 cm.' },
      { q:'Un octogone a combien de côtés?', o:['6','7','8','9'], a:'8',
        e:'Octo = 8. Les panneaux d\'arrêt sont octogonaux!' },
      { q:'Somme des angles intérieurs d\'un quadrilatère?', o:['180°','270°','360°','540°'], a:'360°',
        e:'(4−2)×180° = 360°.' },
      { q:'Mesure de chaque angle intérieur d\'un pentagone régulier?', o:['90°','108°','120°','135°'], a:'108°',
        e:'540° ÷ 5 = 108°.' },
      { q:'Un décagone a combien de côtés?', o:['8','9','10','12'], a:'10',
        e:'Déca = 10 en grec.' },
      { q:'Périmètre d\'un pentagone régulier de côté 8 cm?', o:['32 cm','40 cm','48 cm','35 cm'], a:'40 cm',
        e:'P = 5 × 8 = 40 cm.' },
      { q:'Somme des angles intérieurs d\'un triangle?', o:['90°','180°','270°','360°'], a:'180°',
        e:'(3−2)×180° = 180°.' },
      { q:'Mesure de chaque angle intérieur d\'un carré (polygone régulier à 4 côtés)?', o:['60°','90°','120°','180°'], a:'90°',
        e:'360° ÷ 4 = 90°.' },
      { q:'Somme des angles intérieurs d\'un octogone?', o:['720°','900°','1080°','1440°'], a:'1080°',
        e:'(8−2)×180° = 1080°.' },
      { q:'Un polygone régulier a…', o:['Côtés différents','Côtés égaux ET angles égaux','Seulement des côtés parallèles','Côtés perpendiculaires'], a:'Côtés égaux ET angles égaux',
        e:'Régulier = équilatéral (côtés égaux) ET équiangle (angles égaux).' },
      { q:'Périmètre d\'un octogone régulier de côté 4 cm?', o:['24 cm','32 cm','40 cm','16 cm'], a:'32 cm',
        e:'P = 8 × 4 = 32 cm.' },
      { q:'Un heptagone a combien de côtés?', o:['6','7','8','9'], a:'7',
        e:'Hepta = 7 en grec.' },
      { q:'Chaque angle d\'un triangle équilatéral mesure…', o:['45°','60°','90°','120°'], a:'60°',
        e:'180° ÷ 3 = 60°.' },
      { q:'Somme des angles intérieurs d\'un hexagone?', o:['540°','720°','900°','360°'], a:'720°',
        e:'(6−2)×180° = 720°.' },
      { q:'Quel polygone régulier a chaque angle intérieur = 135°?', o:['Hexagone','Heptagone','Octogone','Décagone'], a:'Octogone',
        e:'(n−2)×180°/n = 135° → n = 8 → octogone.' },
      { q:'Un polygone à 12 côtés s\'appelle un…', o:['Décagone','Dodécagone','Tridécagone','Hendécagone'], a:'Dodécagone',
        e:'Dodéca = 12 en grec.' },
      { q:'Périmètre d\'un décagone régulier de côté 3 cm?', o:['20 cm','27 cm','30 cm','33 cm'], a:'30 cm',
        e:'P = 10 × 3 = 30 cm.' },
      { q:'Mesure de chaque angle d\'un décagone régulier?', o:['144°','150°','135°','160°'], a:'144°',
        e:'(10−2)×180° = 1440°. 1440° ÷ 10 = 144°.' },
      { q:'Vrai ou faux : Un rectangle est toujours un polygone régulier.', o:['Vrai','Faux'], a:'Faux',
        e:'Un rectangle a des angles égaux mais ses 4 côtés ne sont pas tous égaux (sauf s\'il est carré).' }
    ]
  },
  {
    id: 'transformations', name: 'Transformations géométriques', icon: '🔄', color: '#be185d',
    desc: 'Translation, réflexion et rotation dans le plan cartésien',
    qs: [
      { q:'Lors d\'une translation, chaque point est déplacé…', o:['De distances différentes','De la même distance et direction','Autour d\'un centre fixe','En miroir'], a:'De la même distance et direction',
        e:'La translation déplace chaque point du même vecteur : même direction, sens et distance.' },
      { q:'La réflexion produit…', o:['Une rotation de 180°','Un agrandissement','Le miroir de la figure par rapport à un axe','Un déplacement vers la droite'], a:'Le miroir de la figure par rapport à un axe',
        e:'Réflexion (symétrie axiale) = image miroir par rapport à l\'axe de réflexion.' },
      { q:'La rotation tourne une figure autour d\'un point fixe appelé…', o:['Axe','Vecteur','Centre de rotation','Pôle'], a:'Centre de rotation',
        e:'Tous les points tournent du même angle autour du centre de rotation.' },
      { q:'Laquelle conserve la forme ET la taille?', o:['Dilatation','Agrandissement','Translation','Réduction'], a:'Translation',
        e:'La translation est une isométrie : longueurs et angles sont conservés.' },
      { q:'Vrai ou faux : Lors d\'une réflexion, la figure et son image sont symétriques par rapport à l\'axe.', o:['Vrai','Faux'], a:'Vrai',
        e:'C\'est la définition même de la réflexion (symétrie axiale).' },
      { q:'A(2, 3) est translaté de (+4, +1). Coordonnées de A\'?', o:['(6, 4)','(6, 2)','(2, 7)','(-2, 2)'], a:'(6, 4)',
        e:'A\'(2+4, 3+1) = A\'(6, 4).' },
      { q:'B(5, 2) réfléchi par rapport à l\'axe des y → B\' = ?', o:['(5, -2)','(-5, 2)','(-5, -2)','(2, 5)'], a:'(-5, 2)',
        e:'Réflexion / axe y : (x, y) → (−x, y). B(5,2) → B\'(−5, 2).' },
      { q:'C(3, -4) réfléchi par rapport à l\'axe des x → C\' = ?', o:['(-3, 4)','(3, 4)','(-3, -4)','(4, -3)'], a:'(3, 4)',
        e:'Réflexion / axe x : (x, y) → (x, −y). C(3,−4) → C\'(3, 4).' },
      { q:'Une rotation de 360° donne…', o:['La figure retournée','La figure réfléchie','La figure identique à l\'originale','Une figure plus grande'], a:'La figure identique à l\'originale',
        e:'Un tour complet (360°) ramène la figure à sa position de départ.' },
      { q:'La réflexion est aussi nommée…', o:['Rotation','Symétrie axiale','Translation','Homothétie'], a:'Symétrie axiale',
        e:'Réflexion = symétrie axiale = image miroir.' },
      { q:'Lors d\'une réflexion, chaque point et son image sont…', o:['À distances différentes de l\'axe','À la même distance de l\'axe','Confondus sur l\'axe','À distance proportionnelle'], a:'À la même distance de l\'axe',
        e:'Point et image sont équidistants de l\'axe et la perpendiculaire à l\'axe les relie.' },
      { q:'D(0, 5) translaté de (−3, −2) → D\' = ?', o:['(3, 3)','(-3, 3)','(-3, 7)','(3, 7)'], a:'(-3, 3)',
        e:'D\'(0−3, 5−2) = D\'(−3, 3).' },
      { q:'Une translation est définie par un…', o:['Axe','Angle et centre','Vecteur','Rapport'], a:'Vecteur',
        e:'Le vecteur de translation indique direction, sens et distance du déplacement.' },
      { q:'Vrai ou faux : Une rotation de 180° = une symétrie centrale.', o:['Vrai','Faux'], a:'Vrai',
        e:'La symétrie centrale (demi-tour) est bien une rotation de 180° autour d\'un centre.' },
      { q:'E(4, 1) tourné de 90° dans le sens horaire autour de l\'origine → E\' = ?', o:['(-1, 4)','(1, -4)','(-4, -1)','(1, 4)'], a:'(1, -4)',
        e:'Rotation 90° horaire : (x, y) → (y, −x). E(4,1) → E\'(1, −4).' },
      { q:'La figure et son image par translation sont…', o:['Similaires mais de tailles différentes','Congruentes','Perpendiculaires','Symétriques par rapport à un axe'], a:'Congruentes',
        e:'La translation est une isométrie → figures congruentes (même forme et taille).' },
      { q:'Quel élément reste fixe lors d\'une rotation?', o:['L\'axe','Le vecteur','Le centre de rotation','Tous les points'], a:'Le centre de rotation',
        e:'Le centre de rotation est le seul point qui ne bouge pas.' },
      { q:'F(3, 7) réfléchi par rapport à la droite y = x → F\' = ?', o:['(7, 3)','(-7, -3)','(3, 7)','(-3, -7)'], a:'(7, 3)',
        e:'Réflexion / y = x : (x, y) → (y, x). F(3,7) → F\'(7, 3).' },
      { q:'Quelle transformation déplace la figure sans changer son orientation?', o:['Réflexion','Rotation','Translation','Symétrie centrale'], a:'Translation',
        e:'La translation ne retourne pas la figure → l\'orientation est conservée.' },
      { q:'Une figure et son image par une isométrie sont…', o:['La même aire seulement','Congruentes (mêmes côtés et angles)','L\'une plus grande que l\'autre','Sans relation'], a:'Congruentes (mêmes côtés et angles)',
        e:'Toute isométrie conserve distances et angles → figures congruentes.' },
      { q:'G(−2, 3) réfléchi par rapport à l\'axe des y → G\' = ?', o:['(2, 3)','(−2, −3)','(2, −3)','(3, −2)'], a:'(2, 3)',
        e:'Réflexion / axe y : (x,y)→(−x,y). G(−2,3) → G\'(2,3).' },
      { q:'H(1, −5) translaté de (+3, +4) → H\' = ?', o:['(4, -1)','(-2, -1)','(4, 1)','(-4, 1)'], a:'(4, -1)',
        e:'H\'(1+3, −5+4) = H\'(4, −1).' },
      { q:'Lors d\'une réflexion, la forme de la figure…', o:['Change','Reste identique','S\'agrandit','Se réduit'], a:'Reste identique',
        e:'La réflexion est une isométrie → la forme et la taille sont conservées.' }
    ]
  }
];

// ─── State ────────────────────────────────────────────────────
let ST = { screen:'home', topic:null, qs:[], idx:0, answers:[], answered:false };

// ─── Scores ───────────────────────────────────────────────────
const getScores = () => { try { return JSON.parse(localStorage.getItem('geoQ') || '{}'); } catch { return {}; } };
const saveScore  = (id, s) => { const sc = getScores(); if (sc[id] === undefined || s > sc[id]) { sc[id]=s; localStorage.setItem('geoQ', JSON.stringify(sc)); } };

// ─── Screens ──────────────────────────────────────────────────
function show(id) { document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active')); document.getElementById(id).classList.add('active'); }

// ─── Home ─────────────────────────────────────────────────────
function initHome() {
  document.getElementById('week-badge').textContent = weekLabel();
  const sc = getScores();
  const grid = document.getElementById('topics-grid');
  grid.innerHTML = '';
  TOPICS.forEach(t => {
    const el = document.createElement('div');
    el.className = 'topic-card';
    el.style.setProperty('--tc', t.color);
    const best = sc[t.id];
    el.innerHTML = `
      <div class="tc-icon">${t.icon}</div>
      <div class="tc-name">${t.name}</div>
      <div class="tc-desc">${t.desc}</div>
      <div class="tc-meta">
        <span>10 questions · hebdo</span>
        ${best!==undefined ? `<span class="tc-score">Meilleur : ${best}/10</span>` : '<span>Pas encore fait</span>'}
      </div>`;
    el.onclick = () => startQuiz(t.id);
    grid.appendChild(el);
  });
}

// ─── Start quiz ───────────────────────────────────────────────
function startQuiz(id) {
  const topic = TOPICS.find(t=>t.id===id);
  if (!topic) return;
  const rng = new SRNG(Date.now() ^ (Math.random() * 0x100000000));
  const picked = rng.pick(topic.qs, 10);
  const qs = picked.map(q => ({ ...q, o: rng.shuffle(q.o) }));
  ST = { screen:'quiz', topic, qs, idx:0, answers:[], answered:false };
  show('quiz-screen');
  document.getElementById('quiz-title').textContent = `${topic.icon} ${topic.name}`;
  renderQ();
}

function retryQuiz() { startQuiz(ST.topic.id); }

// ─── Render question ──────────────────────────────────────────
function renderQ() {
  const { qs, idx } = ST;
  const q = qs[idx];
  const pct = (idx / qs.length) * 100;
  document.getElementById('prog-fill').style.width = pct + '%';
  document.getElementById('prog-txt').textContent = `${idx+1} / ${qs.length}`;

  const LETTERS = ['A','B','C','D'];
  const container = document.getElementById('q-container');
  container.innerHTML = `
    <div class="q-card">
      <div class="q-num">Question ${idx+1} sur ${qs.length}</div>
      <div class="q-text" id="qtxt"></div>
      <div class="opts-grid" id="opts"></div>
      <div id="fb"></div>
    </div>
    <div id="nxt"></div>`;

  document.getElementById('qtxt').textContent = q.q;

  const optsEl = document.getElementById('opts');
  q.o.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.innerHTML = `<span class="opt-letter">${LETTERS[i]}</span><span class="opt-text"></span>`;
    btn.querySelector('.opt-text').textContent = opt;
    btn.onclick = () => pick(btn, opt);
    optsEl.appendChild(btn);
  });

  ST.answered = false;
}

// ─── Pick answer ──────────────────────────────────────────────
function pick(btn, val) {
  if (ST.answered) return;
  ST.answered = true;
  const q = ST.qs[ST.idx];
  const ok = val === q.a;
  ST.answers.push({ q: q.q, sel: val, ok, correct: q.a, exp: q.e });

  document.querySelectorAll('.opt-btn').forEach(b => {
    b.disabled = true;
    const v = b.querySelector('.opt-text').textContent;
    if (v === q.a) b.classList.add('correct');
    else if (b === btn && !ok) b.classList.add('wrong');
  });

  const fb = document.getElementById('fb');
  fb.className = `feedback ${ok ? 'ok' : 'err'}`;
  const head = ok ? '✅ Bravo !' : `❌ Pas tout à fait — la bonne réponse est : ${q.a}`;
  fb.innerHTML = `<strong></strong><br><small></small>`;
  fb.querySelector('strong').textContent = head;
  fb.querySelector('small').textContent = q.e;

  const nxt = document.getElementById('nxt');
  const isLast = ST.idx === ST.qs.length - 1;
  const nxtBtn = document.createElement('button');
  nxtBtn.className = 'next-btn';
  nxtBtn.textContent = isLast ? '🏁 Voir les résultats' : 'Question suivante →';
  nxtBtn.onclick = isLast ? showResults : nextQ;
  nxt.appendChild(nxtBtn);
}

function nextQ() { ST.idx++; renderQ(); }

// ─── Results ──────────────────────────────────────────────────
function showResults() {
  const score = ST.answers.filter(a=>a.ok).length;
  saveScore(ST.topic.id, score);
  show('results-screen');

  // Animated arc
  const circ = 2 * Math.PI * 60; // ≈ 377
  const pct   = score / ST.qs.length;
  const col   = pct >= .8 ? '#10b981' : pct >= .6 ? '#f59e0b' : '#ef4444';
  const arc   = document.getElementById('score-arc');
  arc.setAttribute('stroke', col);
  arc.setAttribute('stroke-dasharray', circ);
  arc.setAttribute('stroke-dashoffset', circ);
  document.getElementById('score-num').textContent = score;
  document.getElementById('score-num').style.color = col;
  setTimeout(() => {
    arc.style.transition = 'stroke-dashoffset 1s ease';
    arc.setAttribute('stroke-dashoffset', circ * (1 - pct));
  }, 50);

  // Message
  const msgs = [[9,'🌟 Excellent!','Tu maîtrises ce sujet parfaitement!'],[7,'🎉 Très bien!','Continue, tu es sur la bonne voie!'],[5,'💪 Pas mal!','Encore un peu de pratique et ce sera parfait!'],[0,'📚 Continue!','Relis tes notes et réessaie — tu vas y arriver!']];
  const [,m,s] = msgs.find(([min]) => score >= min);
  document.getElementById('res-msg').textContent = m;
  document.getElementById('res-sub').textContent = s;

  // Review
  const rl = document.getElementById('review-list');
  rl.innerHTML = '';
  ST.answers.forEach((a, i) => {
    const div = document.createElement('div');
    div.className = 'rev-item';
    div.innerHTML = `
      <div class="rev-icon">${a.ok ? '✅' : '❌'}</div>
      <div>
        <div class="rev-q"><strong>Q${i+1}.</strong> <span class="rev-qtxt"></span></div>
        <div class="rev-a rev-atxt"></div>
      </div>`;
    div.querySelector('.rev-qtxt').textContent = a.q;
    if (a.ok) {
      div.querySelector('.rev-atxt').innerHTML = `<span class="ok-ans">Bonne réponse : </span><span class="ok-ans reans"></span>`;
      div.querySelector('.reans').textContent = a.correct;
    } else {
      div.querySelector('.rev-atxt').innerHTML = `<span class="err-ans">Ta réponse : <span class="sel"></span></span> · <span class="ok-ans">Bonne réponse : <span class="cor"></span></span>`;
      div.querySelector('.sel').textContent = a.sel;
      div.querySelector('.cor').textContent = a.correct;
    }
    rl.appendChild(div);
  });

  if (score >= 7) confetti();
}

// ─── Confetti ─────────────────────────────────────────────────
function confetti() {
  const cols = ['#7c3aed','#4f46e5','#10b981','#f59e0b','#ef4444','#60a5fa','#f472b6'];
  for (let i = 0; i < 70; i++) {
    setTimeout(() => {
      const c = document.createElement('div');
      c.className = 'conf';
      const size = 6 + Math.random() * 9;
      c.style.cssText = `left:${Math.random()*100}vw;top:-12px;width:${size}px;height:${size}px;background:${cols[~~(Math.random()*cols.length)]};animation-duration:${2+Math.random()*2}s;border-radius:${Math.random()>.5?'50%':'3px'}`;
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4500);
    }, i * 45);
  }
}

// ─── Nav ──────────────────────────────────────────────────────
function goHome() { ST = {screen:'home',topic:null,qs:[],idx:0,answers:[],answered:false}; show('home-screen'); initHome(); }

// ─── Init ─────────────────────────────────────────────────────
initHome();

// ─── Register Service Worker (PWA) ───────────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .catch(err => console.log('SW error:', err));
  });
}
</script>
</body>
</html>
