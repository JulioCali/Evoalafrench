/* Laboratorio Evoala : outils communs aux activités
   - Lab.load()          : charge le contenu du guide (mêmes phrases et audios que l'appli)
   - Lab.themes()        : liste des thèmes (section › onglet › sous-page) pour choisir les phrases
   - Lab.phrases(key, n) : phrases d'un thème (ou de tout le guide), mélangées
   - Lab.voisins(p, n)   : n autres phrases du même thème que p (pour des choix proches, pas devinables)
   - Lab.play(p)         : joue l'audio d'une phrase
   - Lab.unlocked()      : true une fois l'audio débloqué par un premier toucher (iPhone)
   - Lab.webAudio()      : joue les audios avec Web Audio au lieu du lecteur <audio> (activités avec micro, voir plus bas)
   - Lab.vitesse(v)      : débit des audios suivants (1 = normal, 0.75 = plus lent, la voix garde sa hauteur)
   - Lab.stop()          : coupe l'audio en cours
   - Lab.playToEnd(p)    : joue l'audio et attend qu'il soit fini (false s'il n'a pas pu être joué)
   - Lab.icon(p, size)   : HTML de l'illustration d'une phrase
   - Lab.duree()         : durée (s) de l'audio en cours, une fois qu'il joue (0 si inconnue)
   - Lab.musique(nom)    : petite musique de fin de jeu synthétisée : "victoire", "defaite" ou "nul"
   - Lab.tampon(p)       : l'enregistrement du mot décodé (AudioBuffer, Web Audio), ou null
   - Lab.morceau(b,t0,t1): joue un morceau de cet enregistrement (de t0 à t1 s), avec de petits fondus
   - Lab.ding()          : son de victoire commun (petit carillon do-mi-sol, choisi par Julien), à jouer quand la carte scintille */
// Micro : chaque reconnaissance vocale créée par une activité est suivie, et coupée net quand on quitte la page ou
// qu'elle passe en arrière-plan. Sinon Safari (iPhone) garde la page quittée en mémoire AVEC le micro ouvert, et la
// page suivante reçoit l'erreur « audio-capture » : plus aucun micro après quelques activités (bug vu par Julien, 7 déc.).
(() => {
  const SR0 = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR0) return;
  const toutes = new Set();
  // Session audio de l'iPhone : le labo la met en « playback » (pour que le carillon sonne en mode silencieux), mais une
  // session « playback » n'a PAS le droit d'enregistrer : la reconnaissance démarrait sourde ou en erreur dès qu'on
  // touchait le micro (bug vu par Julien, 14 déc., Los topos et Conecta 4). Avant chaque écoute, la page du micro et
  // la page du parcours qui la contient passent en « play-and-record » ; le parcours repasse en « playback » quand
  // l'activité se ferme.
  const sessions = () => { const w = [window]; try{ if(window.parent !== window && window.parent.navigator) w.push(window.parent); }catch(e){} return w; };
  function sessionMicro(){ sessions().forEach(w => { try{ if(w.navigator.audioSession) w.navigator.audioSession.type = "play-and-record"; }catch(e){} }); }
  function sessionLecture(){ try{ if(window.parent !== window && window.parent.navigator.audioSession) window.parent.navigator.audioSession.type = "playback"; }catch(e){} }
  function SRSuivie(){
    const r = new SR0(); toutes.add(r);
    const start0 = r.start.bind(r);
    r.start = () => { sessionMicro(); return start0(); };
    return r;
  }
  SRSuivie.prototype = SR0.prototype;
  window.SpeechRecognition = window.webkitSpeechRecognition = SRSuivie;
  const couper = () => toutes.forEach(r => { try{ r.onend = null; r.onerror = null; r.abort(); }catch(e){} });
  window.__couperMicros = couper;
  addEventListener("pagehide", () => { couper(); sessionLecture(); });
  document.addEventListener("visibilitychange", () => { if(document.visibilityState === "hidden") couper(); });
})();

const Lab = (() => {
  let C = null;
  const bundles = {}, urls = {};
  const shuffle = a => { a = [...a]; for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  async function load(){ if(!C) C = await fetch("/content.json").then(r => r.json()); return C; }
  function views(){
    const out = [];
    C.sections.forEach((s, si) => s.tabs.forEach((t, ti) => (t.subs || [t]).forEach((v, u) => {
      const ph = v.groups.flatMap(g => g.phrases).filter(p => p.fr);
      if(ph.length) out.push({ key: `s${si}t${ti}p${u}`, label: `${s.name} › ${t.label || t.name}${t.subs ? " › " + v.name : ""}`, ph });
    })));
    return out;
  }
  const themes = () => views().map(v => ({ key: v.key, label: v.label, n: v.ph.length }));
  function phrases(key, n){
    const all = key ? (views().find(v => v.key === key)?.ph || []) : views().flatMap(v => v.ph);
    const uniq = [...new Map(all.map(p => [p.fr, p])).values()];
    return shuffle(uniq).slice(0, n || uniq.length);
  }
  function voisins(p, n, filtre = () => true){
    const v = views().find(v => v.ph.some(x => x.fr === p.fr));
    const pris = new Set([p.fr]), out = [];
    const ajoute = arr => shuffle(arr).forEach(x => { if(out.length < n && !pris.has(x.fr) && filtre(x)){ pris.add(x.fr); out.push(x); } });
    if(v) ajoute(v.ph);
    if(out.length < n) ajoute(views().flatMap(v => v.ph));    // thème trop petit : on complète avec le reste du guide
    return out;
  }
  async function audioUrl(p){
    if(!p.audio) return null;
    const [file, id] = p.audio;
    if(!urls[id]){
      const b = await (bundles[file] ??= fetch("/" + file).then(r => r.json()));
      if(!b[id]) return null;
      urls[id] = URL.createObjectURL(new Blob([Uint8Array.from(atob(b[id]), c => c.charCodeAt(0))], { type: "audio/mpeg" }));
    }
    return urls[id];
  }
  const player = new Audio();
  // iPhone : l'audio automatique est bloqué tant que l'utilisateur n'a pas touché l'écran.
  // Au premier toucher, on joue un son muet très court sur le lecteur partagé : il est ensuite autorisé à jouer seul.
  let unlocked = false;
  const SILENT = (() => { const n = 400, b = new DataView(new ArrayBuffer(44 + n)), w = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
    w(0, "RIFF"); b.setUint32(4, 36 + n, true); w(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
    b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); w(36, "data"); b.setUint32(40, n, true);
    for(let i = 0; i < n; i++) b.setUint8(44 + i, 128);
    return URL.createObjectURL(new Blob([b], { type: "audio/wav" })); })();
  function unlock(){
    if(WA || unlocked) return;   // en mode Web Audio, on ne touche pas au lecteur <audio> unlocked = true;
    if(player.src && !player.paused) return;          // un audio joue déjà : le lecteur est autorisé
    player.src = SILENT;
    player.play().then(() => { if(player.src === SILENT) player.pause(); }).catch(() => { unlocked = false; });
  }
  ["touchend", "click", "keydown"].forEach(ev => document.addEventListener(ev, unlock, true));
  // Mode Web Audio (activités avec micro) : sur iPhone, rejouer un son avec le lecteur <audio> après une reconnaissance
  // vocale rend le micro sourd jusqu'au rechargement de la page. Web Audio ne touche pas au micro.
  let WA = false, ctx = null, src = null; const bufs = {};
  function webAudio(){ WA = true; }
  function ctxOk(){ if(!ctx || ctx.state === "closed"){ const C = window.AudioContext || window.webkitAudioContext; if(C) ctx = new C(); } return ctx; }
  // en quittant la page : on rend le son au téléphone (sinon les contextes s'accumulent dans les pages gardées en mémoire)
  addEventListener("pagehide", () => { try{ player.pause(); player.removeAttribute("src"); }catch(e){} try{ ctx && ctx.close(); }catch(e){} ctx = null; for(const k in bufs) delete bufs[k]; });
  function unlockWA(){ const c = ctxOk(); if(!c) return; if(c.state !== "running") c.resume().catch(() => {});
    try{ const b = c.createBuffer(1, 1, 22050), s0 = c.createBufferSource(); s0.buffer = b; s0.connect(c.destination); s0.start(0); }catch(e){} }
  ["touchend", "click"].forEach(ev => document.addEventListener(ev, () => { if(WA) unlockWA(); }, true));
  async function buffer(u){
    return bufs[u] ??= fetch(u).then(r => r.arrayBuffer()).then(a => new Promise((ok, ko) => ctx.decodeAudioData(a, ok, ko)));
  }
  function stopWA(){ if(src){ const s0 = src; src = null; try{ s0.onended?.(); s0.onended = null; s0.stop(); }catch(e){} } }
  async function playWA(p, attendre){
    const u = await audioUrl(p); if(!u || !ctxOk()) return false;
    try{
      // Sur iPhone, juste après une reconnaissance vocale, resume() peut ne jamais répondre et « ended » ne jamais
      // arriver : on n'attend jamais plus que nécessaire (sinon l'activité reste bloquée, ex. le tour d'Evo).
      const delai = ms => new Promise(r => setTimeout(r, ms));
      if(ctx.state !== "running") await Promise.race([ctx.resume().catch(() => {}), delai(900)]);
      const b = await buffer(u); stopWA();
      const s0 = ctx.createBufferSource(); s0.buffer = b; s0.connect(ctx.destination);
      const fin = new Promise(r => { s0.onended = () => { if(src === s0) src = null; r(); }; });
      src = s0; s0.start(0);
      if(attendre) await Promise.race([fin, delai(b.duration * 1000 + 700)]);
      return ctx.state === "running";
    }catch(e){ return false; }
  }
  // Dans le parcours (?parcours=1, activité dans un cadre), les sons passent par le lecteur de la page du parcours :
  // il est déjà débloqué par les touchers sur cette page (iPhone), donc le son de départ d'une activité part tout seul.
  // Pas pour les activités à micro (Web Audio, qui doit rester dans la page du micro).
  function relais(){
    if(WA) return null;
    try{ const L = window.parent !== window && /[?&]parcours=1\b/.test(location.search) && window.parent.Lab; return L && L !== Lab ? L : null; }catch(e){ return null; }
  }
  async function play(p){
    const R = relais(); if(R){ R.vitesse(rate); return R.play(p); }
    if(WA) return playWA(p, false);
    const u = await audioUrl(p); if(!u) return false; player.src = u;
    player.defaultPlaybackRate = player.playbackRate = rate; player.preservesPitch = player.webkitPreservesPitch = true;
    try{ await player.play(); return true; }catch(e){ return false; }
  }
  async function playToEnd(p){
    const R = relais(); if(R){ R.vitesse(rate); return R.playToEnd(p); }
    if(WA) return playWA(p, true);
    if(!(await play(p))) return false;
    await new Promise(r => { const fin = () => { player.removeEventListener("ended", fin); player.removeEventListener("pause", fin); r(); };
      player.addEventListener("ended", fin); player.addEventListener("pause", fin); });
    return true;
  }
  let rate = 1; const vitesse = v => { rate = v; };
  // Son de victoire (petit carillon) : joué par Web Audio, débloqué au premier toucher par un vrai son silencieux
  // (sur iPhone, un lecteur <audio> « débloqué » en sourdine ne l'est pas vraiment). Mode « lecture » : passe aussi
  // quand l'iPhone est en silencieux. Repli : un lecteur <audio> à part. Ne coupe jamais le mot (autre canal).
  const DING_URL = (document.currentScript?.src || location.href).replace(/[^/]*(\?.*)?$/, "").replace(/\/act\/$/, "/") + "sons/victoire.mp3";
  const dingEl = new Audio(DING_URL); dingEl.preload = "auto";
  let dingBuf = null, dingCharge = null, dernierDing = 0;
  // Morceaux d'un mot (ex. une syllabe dans Las burbujas) : l'enregistrement est décodé une fois, puis on en joue des parties
  async function tampon(p){ try{ const u = await audioUrl(p); if(!u || !ctxOk()) return null; return await buffer(u); }catch(e){ return null; } }
  function morceau(b, t0, t1){
    const c = ctxOk(); if(!c || !b) return false;
    if(c.state !== "running") c.resume().catch(() => {});
    try{
      const s0 = c.createBufferSource(), g = c.createGain(), now = c.currentTime, d = Math.max(.06, t1 - t0);
      s0.buffer = b; s0.connect(g); g.connect(c.destination);
      g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(1, now + .008);
      g.gain.setValueAtTime(1, now + d - .025); g.gain.linearRampToValueAtTime(0, now + d);
      s0.start(now, Math.max(0, t0), d + .01); return true;
    }catch(e){ return false; }
  }
  try{ if(navigator.audioSession) navigator.audioSession.type = "playback"; }catch(e){}   // le micro repasse en « play-and-record » avant chaque écoute (voir plus haut)
  function chargerDing(c){
    if(dingBuf || dingCharge) return;
    dingCharge = fetch(DING_URL).then(r => r.arrayBuffer())
      .then(a => new Promise((ok, ko) => c.decodeAudioData(a, ok, ko)))
      .then(b => { dingBuf = b; }).catch(() => { dingCharge = null; });
  }
  function debloquerDing(){
    const c = ctxOk(); if(!c) return;
    if(c.state !== "running") c.resume().catch(() => {});
    try{ const s0 = c.createBufferSource(); s0.buffer = c.createBuffer(1, 1, 22050); s0.connect(c.destination); s0.start(0); }catch(e){}
    chargerDing(c);
  }
  ["touchend", "click", "keydown"].forEach(ev => document.addEventListener(ev, debloquerDing, true));
  try{ const c0 = ctxOk(); if(c0) chargerDing(c0); }catch(e){}   // préchargé dès l'ouverture (le décodage marche avant le premier toucher)
  function ding(){
    const R = relais(); if(R) return R.ding();
    const t = Date.now(); if(t - dernierDing < 1500) return; dernierDing = t;
    const c = ctx;
    if(c && dingBuf){
      if(c.state !== "running") c.resume().catch(() => {});
      try{ const s0 = c.createBufferSource(), g = c.createGain(); g.gain.value = .9; s0.buffer = dingBuf; s0.connect(g); g.connect(c.destination); s0.start(0); return; }catch(e){}
    }
    try{ dingEl.currentTime = 0; dingEl.play()?.catch?.(() => {}); }catch(e){}
  }
  // Petites musiques de fin de jeu (synthétisées, aucun fichier) : « victoire » (fanfare qui monte), « defaite » (wah-wah
  // doux, un peu comique, jamais méchant), « nul » (petit air en balancier). Même contexte Web Audio que le carillon
  // (débloqué au premier toucher, mode « lecture »). Renvoie la durée en secondes (0 si le son n'a pas pu partir).
  function musique(nom){
    const c = ctxOk(); if(!c) return 0;
    if(c.state !== "running") c.resume().catch(() => {});
    const t0 = c.currentTime + .05, sortie = c.createGain(), filtre = c.createBiquadFilter();
    filtre.type = "lowpass"; filtre.frequency.value = 3800; sortie.gain.value = .32;
    sortie.connect(filtre); filtre.connect(c.destination);
    const f = n => 440 * Math.pow(2, (n - 69) / 12);   // numéro MIDI → fréquence
    // une note : deux oscillateurs (timbre doux), attaque courte, extinction ; glisse = vers une autre note
    function note(n, t, d, o = {}){
      const g = c.createGain(), v = o.vol ?? .5, a = t0 + t;
      g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(v, a + .015);
      g.gain.setValueAtTime(v * .8, a + d * .6); g.gain.exponentialRampToValueAtTime(.001, a + d);
      g.connect(sortie);
      [[o.type || "triangle", 1, 1], ["sine", 2, .25]].forEach(([type, mul, amp]) => {
        const os = c.createOscillator(), ga = c.createGain(); os.type = type; ga.gain.value = amp;
        os.frequency.setValueAtTime(f(n) * mul, a);
        if(o.glisse != null) os.frequency.linearRampToValueAtTime(f(o.glisse) * mul, a + d * .9);
        if(o.vibrato){ const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 6; lg.gain.value = f(n) * mul * .02; l.connect(lg); lg.connect(os.frequency); l.start(a + d * .3); l.stop(a + d); }
        os.connect(ga); ga.connect(g); os.start(a); os.stop(a + d + .05);
      });
    }
    let duree = 0;
    if(nom === "victoire"){
      [72, 76, 79, 84].forEach((n, i) => note(n, i * .1, .32, { vol: .45 }));        // do mi sol do, qui montent
      [72, 76, 79, 84].forEach(n => note(n, .46, 1.3, { vol: .28 }));                // l'accord tenu
      [88, 91, 96].forEach((n, i) => note(n, .55 + i * .12, .5, { type: "sine", vol: .18 }));   // étincelles
      note(48, .46, 1.1, { type: "sine", vol: .4 });                                 // la basse
      duree = 1.9;
    } else if(nom === "defaite"){
      [[67, .0, .38], [66, .42, .38], [65, .84, .38]].forEach(([n, t, d]) => note(n, t, d, { type: "sawtooth", vol: .22 }));
      note(64, 1.26, 1.0, { type: "sawtooth", vol: .22, vibrato: true, glisse: 63 }); // le « wah » final qui tremble
      duree = 2.3;
    } else {   // nul
      [[76, 0], [72, .2], [76, .4], [72, .6]].forEach(([n, t]) => note(n, t, .22, { vol: .38 }));   // balancier
      [72, 77, 81].forEach(n => note(n, .86, .9, { vol: .24 }));                     // accord suspendu, pas résolu
      note(53, .86, .8, { type: "sine", vol: .3 });
      duree = 1.8;
    }
    return c.state === "running" ? duree : 0;
  }
  const isUnlocked = () => relais() ? relais().unlocked() : WA ? !!ctx && ctx.state === "running" : unlocked;
  const duree = () => { const R = relais(); if(R) return R.duree(); const d = WA ? src?.buffer?.duration : player.duration; return isFinite(d) ? d : 0; };
  const stop = () => { const R = relais(); if(R) R.stop(); stopWA(); try{ player.pause(); }catch(e){} };
  const icon = (p, s = 56) => p.icon ? `<div class="ic" style="--s:${s}px;background-image:url('/${p.icon[0]}');--i:${p.icon[1]}"></div>` : "";
  function toast(m){ let t = document.querySelector(".toast"); if(!t){ t = document.createElement("div"); t.className = "toast"; document.body.append(t); }
    t.textContent = m; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 1800); }
  // menu de choix du thème, commun à toutes les activités
  function themeSelect(el, onChange){
    el.innerHTML = `<option value="">Todo el guía</option>` + themes().map(t => `<option value="${t.key}">${t.label} (${t.n})</option>`).join("");
    el.onchange = () => onChange(el.value);
  }
  // icône haut-parleur, la même que dans le guide
  const SPK = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
  // ---------- Mode parcours commun (activités de Compréhension, Mémorisation, Pratique) ----------
  // Lab.parcours(act, recevoir) : si la page est ouverte avec ?parcours=1, cache l'en-tête et le choix du thème,
  // annonce {pret:true} au parcours, puis appelle recevoir({mot, lot}) quand le mot arrive (une fois le guide chargé).
  // Renvoie false hors parcours (l'activité démarre alors normalement). ?demo=1 (un mot) ou ?demo=lot (4 mots) pour tester seul.
  // Lab.renvoyer(act, r) : r = {id, resultat, essais} (un mot) ou [{id, resultat}, …] (activité de groupe).
  const Q0 = new URLSearchParams(location.search);
  const enParcours = Q0.get("parcours") === "1";
  const idDe = p => p.audio ? p.audio[1] : p.fr;
  const cible = () => window.parent !== window ? window.parent : window;
  function parcours(act, recevoir){
    if(!enParcours) return false;
    document.body.classList.add("parcours");
    addEventListener("message", e => {
      const d = e.data; if(!d || typeof d !== "object" || d.source === "evolab") return;
      const lot = d.lot?.length ? d.lot : d.mot ? [d.mot] : null; if(!lot) return;
      load().then(() => recevoir({ mot: d.mot || lot[0], lot, difficulte: d.difficulte || 1 }));
    });
    cible().postMessage({ source: "evolab", act, pret: true }, "*");
    const demo = Q0.get("demo");
    if(demo) load().then(() => {
      const ph = phrases("").filter(p => p.fr && p.es && p.icon && p.audio && !/…|\.\.\./.test(p.fr));
      recevoir({ mot: ph[0], lot: ph.slice(0, demo === "lot" ? 4 : 1), difficulte: 1 });
    });
    return true;
  }
  function renvoyer(act, r){
    const arr = Array.isArray(r) ? r : [r];
    const msg = Array.isArray(r) ? { source: "evolab", act, resultats: arr } : { source: "evolab", act, ...r };
    cible().postMessage(msg, "*");
    if(Q0.get("demo")) console.log(`[${act}] résultat`, JSON.stringify(msg));
    const z = document.getElementById("zone") || document.querySelector(".wrap, .page");
    if(z) z.innerHTML = `<div class="card end"><img src="/img/ui/evo-happy.png" alt=""><h2>✓</h2></div>`;
  }
  return { load, themes, phrases, voisins, play, stop, duree, ding, musique, tampon, morceau, vitesse, webAudio, unlocked: isUnlocked, playToEnd, icon, shuffle, toast, themeSelect, SPK,
    parcours, renvoyer, enParcours, idDe };
})();
window.Lab = Lab;   // visible depuis les activités du parcours (relais audio)
