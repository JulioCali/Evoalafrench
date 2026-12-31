import { EmailMessage } from "cloudflare:email";
/* Evoala · petit serveur Cloudflare
   - /api/stt      : reçoit un enregistrement audio et renvoie le texte entendu (Whisper, Workers AI)
   - /api/tts      : version espagnole — mp3 d'une phrase du guide (Deepgram Aura 2, Workers AI)
   - /api/hotmart  : Hotmart prévient ici d'un achat ou d'un remboursement -> on donne ou retire l'accès
   - /content*.json et /snd/pNN.json : contenu complet seulement pour les acheteurs ;
     les autres reçoivent la version gratuite (pages FREE + "Sobre París"), avec des cadenas
   - tout le reste : les fichiers de l'appli, tels quels

   Qui est acheteur ? Un document Firestore entitlements/{e-mail} avec survie = true.
   Il est écrit par /api/hotmart (ou à la main dans la console Firebase).

   Secrets à mettre dans Cloudflare (Worker > Settings > Variables and Secrets) :
   - HOTMART_HOTTOK      : le « hottok » affiché dans Hotmart > Herramientas > Webhook
   - FIREBASE_SA         : la clé de service Firebase (le fichier JSON en entier)
   - HOTMART_PRODUCT_ID  : (facultatif) l'ID du produit Hotmart, pour ignorer les autres produits
   - CONTACT_TO          : l'adresse qui reçoit les messages du formulaire « Escríbenos » (vérifiée dans Email Routing)
   - CONTACT_FROM        : (facultatif) l'expéditeur, sur evoala.net (par défaut app@evoala.net) */

// Protection du contenu : false = pause (tout le monde a le guide complet, comme avant la vente).
// Remettre true pour réactiver les cadenas ; le reste de la configuration (pages gratuites, Hotmart) ne change pas.
const LOCKS_ON = true;

const PROJECT = "evoalafrench-db460";
const FS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
// pages gratuites : section / onglet / sous-page, comme les adresses de l'appli (#s0t0, #s4t0p0…)
const FREE = new Set(["s0t0", "s2t1", "s4t0p0", "s6t0"]);
const FREE_SND = new Set(["p2", "p10", "p15", "p24"]);
const GRANT = new Set(["PURCHASE_APPROVED", "PURCHASE_COMPLETE"]);
const REVOKE = new Set(["PURCHASE_REFUNDED", "PURCHASE_CHARGEBACK"]);

const json = (o, status = 200, extra = {}) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra } });
function b64(buf){
  const u = new Uint8Array(buf); let s = "";
  for(let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
  return btoa(s);
}
const b64url = s => btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64url = s => atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));

/* ---------- Qui fait la demande ? ----------
   Le jeton Firebase arrive par le cookie evo_t (posé par auth.js) ou l'en-tête Authorization.
   On ne le vérifie pas nous-mêmes : on le présente à Firestore, qui le refuse s'il est faux ou expiré,
   et dont les règles ne laissent lire que le document de son propre e-mail (vérifié). */
function tokenOf(req){
  const h = req.headers.get("authorization") || "";
  if(h.startsWith("Bearer ")) return h.slice(7).trim();
  const m = (req.headers.get("cookie") || "").match(/(?:^|;\s*)evo_t=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : null;
}
function claims(tok){
  try{ return JSON.parse(new TextDecoder().decode(Uint8Array.from(unb64url(tok.split(".")[1]), c => c.charCodeAt(0)))); }catch(e){ return null; }
}
const seenTok = new Map();                                    // jeton -> { acc, until } (quelques minutes, pour ne pas interroger Firestore à chaque audio)
async function access(req){
  if(!LOCKS_ON) return { user: !!tokenOf(req), verified: true, pro: true, paused: true };
  const tok = tokenOf(req), none = { user: false, verified: false, pro: false };
  if(!tok) return none;
  const c = claims(tok);
  if(!c || !c.email || !c.exp || c.exp * 1000 < Date.now()) return none;
  const hit = seenTok.get(tok);
  if(hit && hit.until > Date.now()) return hit.acc;
  let acc;
  if(!c.email_verified) acc = { user: true, verified: false, pro: false };
  else{
    const r = await fetch(`${FS}/entitlements/${encodeURIComponent(c.email.toLowerCase())}`, { headers: { authorization: `Bearer ${tok}` } });
    if(r.status === 200){ const d = await r.json(); acc = { user: true, verified: true, pro: d.fields?.survie?.booleanValue === true }; }
    else if(r.status === 404) acc = { user: true, verified: true, pro: false };
    else return none;                                          // jeton refusé par Firestore
  }
  if(seenTok.size > 500) seenTok.clear();
  seenTok.set(tok, { acc, until: Date.now() + 3 * 60 * 1000 });
  return acc;
}

/* ---------- Version gratuite du contenu ---------- */
function lockView(v){
  const n = v.groups.reduce((a, g) => a + g.phrases.length, 0);
  return { name: v.name, intro: v.intro, locked: true, n, groups: v.groups.map(g => ({ label: g.label, phrases: [], n: g.phrases.length })), tips: [] };
}
function freeContent(C){
  C.sections.forEach((s, si) => s.tabs.forEach((tab, ti) => {
    if(tab.subs){ tab.subs = tab.subs.map((v, u) => FREE.has(`s${si}t${ti}`) || FREE.has(`s${si}t${ti}p${u}`) ? v : lockView(v)); tab.tips = []; }
    else if(!FREE.has(`s${si}t${ti}`)) Object.assign(tab, lockView(tab), { label: tab.label, name: tab.name });
  }));
  // Guía de Paris : en accès libre pour tout le monde (décision de Julien, 7 décembre 2026)
  return C;
}

/* ---------- Écrire dans Firestore avec la clé de service ---------- */
let gTok = null;
async function googleToken(env){
  if(gTok && gTok.until > Date.now()) return gTok.v;
  const sa = JSON.parse(env.FIREBASE_SA), now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const body = b64url(JSON.stringify({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/datastore", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const der = Uint8Array.from(atob(sa.private_key.replace(/-----[^-]+-----|\s/g, "")), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(`${head}.${body}`)));
  const jwt = `${head}.${body}.${b64url(String.fromCharCode(...sig))}`;
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: `grant_type=${encodeURIComponent("urn:ietf:params:oauth:grant-type:jwt-bearer")}&assertion=${jwt}` });
  const d = await r.json(); if(!r.ok) throw new Error("google token: " + JSON.stringify(d));
  gTok = { v: d.access_token, until: Date.now() + 50 * 60 * 1000 };
  return gTok.v;
}
async function setEntitlement(env, email, f){
  const fields = {
    survie: { booleanValue: f.survie }, status: { stringValue: f.status }, transaction: { stringValue: f.transaction || "" },
    product: { stringValue: f.product || "" }, name: { stringValue: f.name || "" }, updatedAt: { timestampValue: new Date().toISOString() }
  };
  const mask = Object.keys(fields).map(k => "updateMask.fieldPaths=" + k).join("&");
  const r = await fetch(`${FS}/entitlements/${encodeURIComponent(email)}?${mask}`, {
    method: "PATCH", headers: { authorization: `Bearer ${await googleToken(env)}`, "content-type": "application/json" }, body: JSON.stringify({ fields }) });
  if(!r.ok) throw new Error("firestore " + r.status + " " + await r.text());
}

/* ---------- Invitations des testeurs : un lien ?invite=… par personne, lié à son e-mail ----------
   Clé = SHA-256 du code du lien, valeur = SHA-256 de l'e-mail (aucun e-mail en clair dans le dépôt). */
const INVITES = {
  "2a1662f0f20d02fa52a0d04f7ea130871b715375e00d684ca07bebc4e07e4b63": "adaef0fa5b366500eeed508b966654f126978edec32bcca410fce333c8bb2cba",   // Elvin
  "6e1ca96a5d333de2c46cf1a64c0a6b8d8d96108f194dc2934d7360ccf95d6315": "aa45b021ee8042e4a5ae6a81d30f4ff11ed5da8f6ef925df8c8b77016576ddf7",   // Laura
  "8b832d9a2f68d3e15ef7bc439af38c9406219521b71e1aa1b1dd6ef48c372b26": "c6bfb1e11185afc88a04470522abb0a90abe0222979157cea4fcdb326cfa5264",   // Stephany
  "2e11a32f617db47a04a85311aa39a1f5a999a714e0f1feb599df33e06c0fb1c7": "0c7d17d4e8fc6c6e0b58cd61be25602b2446e6910d3191f380a00baa81d4483b",   // Valentina
  "036ab64f626033003ee5f0b2681fb92b9aca76ae69657c71dee0b1309861787d": "6dbcafe5a361fcf0eb366f34e1f845e93544d4dde1d045e3bbc13a0ace8b31fd",   // Patricia
  "e38f9207f16b044510eb0871f4b8eaba9c8cd37ba3fc94db81596ad0d55b9c5a": "2689ca581a6b8f5dedae88e465d55d88c5dae2c4a62755f7567d5c86c385174f",   // Beto
  "fbf154f33ab21fd829be378c1cbc26a795f1f681552d83c87c270288554aaeab": "15b17fa03cbbde340c1c971f6b427303923cf09c620e10ed9587777c490e455a",   // Julien
};
const sha256 = async s => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, "0")).join("");
async function invite(req, env){
  if(req.method !== "POST") return json({ error: "method" }, 405);
  let b; try{ b = await req.json(); }catch(e){ return json({ error: "json" }, 400); }
  const want = INVITES[await sha256(String(b.code || "").trim())];
  if(!want) return json({ error: "code" }, 404);
  const acc = await access(req);
  if(!acc.verified) return json({ error: "auth" }, 401);        // connecté, e-mail confirmé (jeton vérifié par Firestore)
  const tok = tokenOf(req), email = String(claims(tok).email).toLowerCase();
  if(await sha256(email) !== want) return json({ error: "email" }, 403);
  if(!acc.pro){
    try{ await setEntitlement(env, email, { survie: true, status: "INVITE" }); }
    catch(e){ return json({ error: "store", detail: String(e.message || e) }, 500); }
    seenTok.delete(tok);                                          // l'accès change tout de suite, sans attendre le cache
  }
  return json({ ok: true });
}

/* ---------- Formulaire de contact : un e-mail à Julien, « Répondre » va à l'utilisateur ---------- */
const utf8b64 = s => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const sentBy = new Map();   // shortcut: limite par instance du serveur (pas globale), à remplacer par un compteur Firestore si spam
async function contact(req, env){
  if(req.method !== "POST") return json({ error: "method" }, 405);
  if(!env.MAIL || !env.CONTACT_TO) return json({ error: "off" }, 503);
  const acc = await access(req);
  if(!acc.verified) return json({ error: "auth" }, 401);       // compte connecté et e-mail confirmé (jeton vérifié par Firestore)
  const email = String(claims(tokenOf(req)).email).toLowerCase();
  let b; try{ b = await req.json(); }catch(e){ return json({ error: "json" }, 400); }
  const subject = String(b.subject || "").replace(/[\r\n]+/g, " ").trim().slice(0, 120), msg = String(b.message || "").trim().slice(0, 3000);
  if(!subject || !msg) return json({ error: "empty" }, 400);
  const last = sentBy.get(email) || [], now = Date.now(), recent = last.filter(t => now - t < 3600e3);
  if(recent.length >= 5) return json({ error: "rate" }, 429);
  sentBy.set(email, [...recent, now]);
  const from = env.CONTACT_FROM || "app@evoala.net";
  const body = `${msg}\n\n—\nDe : ${email}\nCompte : ${acc.pro ? "PRO (acheteur)" : "gratuit"}\nLangue : ${b.lang === "en" ? "anglais" : "espagnol"}`;
  const raw = [`From: Evoala App <${from}>`, `To: ${env.CONTACT_TO}`, `Reply-To: ${email}`,
    `Subject: =?UTF-8?B?${utf8b64("[Evoala] " + subject)}?=`, `Message-ID: <${crypto.randomUUID()}@evoala.net>`, `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0", "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "",
    utf8b64(body).match(/.{1,76}/g).join("\r\n")].join("\r\n");
  try{ await env.MAIL.send(new EmailMessage(from, env.CONTACT_TO, raw)); }
  catch(e){ return json({ error: "send", detail: String(e.message || e) }, 502); }
  return json({ ok: true });
}

/* ---------- Hotmart ---------- */
async function hotmart(req, env){
  if(req.method !== "POST") return json({ error: "method" }, 405);
  let body; try{ body = await req.json(); }catch(e){ return json({ error: "json" }, 400); }
  const hottok = req.headers.get("x-hotmart-hottok") || body.hottok;
  if(!env.HOTMART_HOTTOK || hottok !== env.HOTMART_HOTTOK) return json({ error: "hottok" }, 401);
  const ev = body.event || "", d = body.data || {};
  const email = String(d.buyer?.email || body.email || "").trim().toLowerCase();
  const product = String(d.product?.id ?? body.prod ?? "");
  if(env.HOTMART_PRODUCT_ID && product !== String(env.HOTMART_PRODUCT_ID)) return json({ ok: true, ignored: "product" });
  if(!email) return json({ ok: true, ignored: "no email" });
  if(!GRANT.has(ev) && !REVOKE.has(ev)) return json({ ok: true, ignored: ev });
  try{
    await setEntitlement(env, email, { survie: GRANT.has(ev), status: ev, transaction: d.purchase?.transaction || body.transaction, product, name: d.buyer?.name });
  }catch(e){ return json({ error: "store", detail: String(e.message || e) }, 500); }   // Hotmart réessaiera
  return json({ ok: true, email, access: GRANT.has(ev) });
}

/* ---------- Routage ---------- */
// chemin « propre » : décodé, sans doubles barres ni « .. », en minuscules (pour qu'aucune variante n'échappe au contrôle)
function cleanPath(p){
  try{ p = decodeURIComponent(p); }catch(e){}
  const out = [];
  for(const seg of p.split("/")){ if(!seg || seg === ".") continue; if(seg === "..") out.pop(); else out.push(seg); }
  return "/" + out.join("/").toLowerCase();
}
async function stt(req, env){
  if(req.method !== "POST") return json({ error: "method" }, 405);
  const buf = await req.arrayBuffer();
  if(!buf.byteLength) return json({ error: "empty" }, 400);
  if(buf.byteLength > 3_000_000) return json({ error: "too_big" }, 413);   // ~1 min max : une phrase suffit
  try{
    const lang = new URL(req.url).searchParams.get("lang") === "es" ? "es" : "fr";   // version « apprendre l'espagnol » : ?lang=es
    const r = await env.AI.run("@cf/openai/whisper-large-v3-turbo", { audio: b64(buf), language: lang, task: "transcribe" });
    return json({ text: (r && r.text || "").trim(), model: "turbo" });
  }catch(e){
    try{
      const r = await env.AI.run("@cf/openai/whisper", { audio: [...new Uint8Array(buf)] });
      return json({ text: (r && r.text || "").trim(), model: "base" });
    }catch(e2){ return json({ error: "stt", detail: String(e2 && e2.message || e2) }, 502); }
  }
}
/* /api/tts?t=… : version « apprendre l'espagnol » — lit une phrase du guide en espagnol d'Espagne (Deepgram Aura 2, Workers AI)
   et renvoie un mp3, joué comme les autres audios (marche aussi sur iPhone en mode silencieux).
   Seules les phrases de content-es.json sont acceptées ; chaque mp3 est gardé en cache pour ne pas le refaire. */
let ES_PHRASES = null;
async function tts(req, env){
  const url = new URL(req.url), text = (url.searchParams.get("t") || "").trim();
  if(!text || text.length > 200) return json({ error: "text" }, 400);
  const cache = caches.default, key = new Request(new URL("/api/tts?v=1&t=" + encodeURIComponent(text), url.origin));
  const hit = await cache.match(key); if(hit) return hit;
  if(!ES_PHRASES){
    const c = await (await asset(req, env, "/content-es.json")).json();
    ES_PHRASES = new Set(); c.sections.forEach(s => s.tabs.forEach(t => (t.subs || [t]).forEach(v => v.groups.forEach(g => g.phrases.forEach(p => ES_PHRASES.add(p.fr.trim()))))));
  }
  if(!ES_PHRASES.has(text)) return json({ error: "unknown" }, 404);
  try{
    const say = text.replace(/\s*(…|\.\.\.)\s*/g, ", ").replace(/^[,\s]+|[,\s]+$/g, "");
    const r = await env.AI.run("@cf/deepgram/aura-2-es", { text: say, speaker: "carina", encoding: "mp3" });
    let body = r;
    if(r && !(r instanceof ReadableStream) && !(r instanceof ArrayBuffer) && !(r instanceof Uint8Array)){
      body = r.audio ? Uint8Array.from(atob(r.audio), c => c.charCodeAt(0)) : r.body || r;
    }
    const buf = await new Response(body).arrayBuffer();
    if(buf.byteLength < 200) throw new Error("audio vide");
    const res = new Response(buf, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=31536000, immutable" } });
    await cache.put(key, res.clone());
    return res;
  }catch(e){ return json({ error: "tts", detail: String(e && e.message || e) }, 502); }
}
const asset = (req, env, path) => env.ASSETS.fetch(new Request(new URL(path, req.url), { headers: req.headers }));

export default {
  async fetch(req, env){
    const url = new URL(req.url), path = cleanPath(url.pathname);
    // Laboratoire (dossier lab/) : servi seulement sur lab.evoala.net (et l'adresse workers.dev pour l'aperçu),
    // jamais sur app.evoala.net. Les pages du labo réutilisent /content.json, /snd/ et /img/ de l'appli.
    const host = url.hostname, isLab = host.startsWith("lab.");
    if(path === "/lab" || path.startsWith("/lab/")){
      if(!isLab && !host.endsWith(".workers.dev")) return json({ error: "not found" }, 404);
    } else if(isLab && !/^\/(content(-en|-es)?\.json|snd\/|img\/)/.test(path)){
      const r = await env.ASSETS.fetch(new Request(new URL("/lab" + (path === "/" ? "/" : path), req.url), { headers: req.headers }));
      const h = new Headers(r.headers); h.set("x-robots-tag", "noindex, nofollow");
      return new Response(r.body, { status: r.status, headers: h });
    }
    if(path === "/api/stt") return stt(req, env);
    if(path === "/api/tts") return tts(req, env);
    if(path === "/api/hotmart") return hotmart(req, env);
    if(path === "/api/contact") return contact(req, env);
    if(path === "/api/invite") return invite(req, env);

    if(path === "/content.json" || path === "/content-en.json" || path === "/content-es.json"){   // content-es.json : version « apprendre l'espagnol » (es.evoala.net)
      // toujours complet : le labo (usage privé de Julien) et la version « apprendre l'espagnol » (es.evoala.net, gratuite)
      const open = isLab || path === "/content-es.json";
      const acc = open ? { user: !!tokenOf(req), verified: true, pro: true, open: true } : await access(req);
      const r = await asset(req, env, path);
      if(!r.ok) return r;
      const C = await r.json();
      const out = acc.pro ? C : freeContent(C);
      out._acc = acc;
      return json(out, 200, { "cache-control": "private, no-store" });
    }
    let m;
    if((m = path.match(/^\/snd\/(p\d+)\.json$/))){
      if(!isLab && !FREE_SND.has(m[1]) && !(await access(req)).pro) return json({ error: "locked" }, 403);
      const r = await asset(req, env, path);
      const h = new Headers(r.headers); h.set("cache-control", "private, no-cache");   // le téléphone revalide : un audio ajouté arrive tout de suite
      return new Response(r.body, { status: r.status, headers: h });
    }
    // tout autre fichier JSON du contenu (copie, ancien nom…) : jamais servi tel quel
    if(/^\/(content|snd\/p\d)/.test(path) && path.endsWith(".json")) return json({ error: "not found" }, 404);
    return env.ASSETS.fetch(req);
  }
};
