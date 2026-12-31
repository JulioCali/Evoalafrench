/* ===== Evoala · Mode hors ligne (appli installée) =====
   Le réseau d'abord : en ligne, tout le monde a toujours la dernière version.
   Sans réseau (ou s'il met plus de 4 s), on ressort la copie gardée sur le téléphone.
   Gardés : l'appli, les textes, les images vues, et les audios des pages déjà ouvertes. */
const APP = "evoala-app", DATA = "evoala-data";      // DATA = textes et audios réservés aux acheteurs : effacé à la déconnexion (auth.js)
const SHELL = ["/", "/juego.html", "/app.css", "/locked.js", "/app.js", "/auth.js", "/es-mode.js", "/ui.json", "/img/ui/logo.webp", "/img/ui/evo.png"];
const CDN = /^(fonts\.googleapis\.com|fonts\.gstatic\.com|www\.gstatic\.com)$/;
const SLOW = 4000;

const isContent = p => /^\/content(-en|-es)?\.json$/.test(p);
// une seule copie par page : sans « ?… », et /juego.html = /juego (Cloudflare redirige de l'un vers l'autre)
function keyOf(u){ return u.origin === location.origin ? u.origin + (u.pathname.replace(/\.html$/, "").replace(/\/index$/, "/")) : u.href; }
function handled(u){
  if(u.origin !== location.origin) return CDN.test(u.hostname) && u.protocol === "https:";
  return !/^\/(api|lab)(\/|$)/.test(u.pathname) && u.pathname !== "/sw.js";
}
const storeOf = u => u.origin === location.origin && (isContent(u.pathname) || /^\/snd\/p\d+\.json$/.test(u.pathname)) ? DATA : APP;

async function keep(u, r){
  if(r.status !== 200) return;
  const c = await caches.open(storeOf(u)), k = keyOf(u);
  if(isContent(u.pathname)){
    // au démarrage, le compte n'est pas encore reconnu et le serveur envoie la version gratuite :
    // elle ne doit pas remplacer la version complète déjà gardée
    const acc = (await r.clone().json())._acc || {}, old = await c.match(k);
    if(!acc.user && !acc.pro && old && (await old.json())._acc?.pro) return;
  }
  await c.put(k, new Response(r.body, { status: 200, headers: r.headers }));   // nouvelle réponse : une réponse « redirigée » ne peut pas ouvrir une page
}
const saved = async u => (await caches.open(storeOf(u))).match(keyOf(u));

async function answer(e, u){
  const cdn = u.origin !== location.origin;
  if(cdn){ const hit = await saved(u); if(hit) return hit; }                    // polices et Firebase : adresses versionnées, elles ne changent pas
  const net = (cdn ? fetch(u.href, { credentials: "omit" }) : fetch(e.request)).then(r => { e.waitUntil(keep(u, r.clone()).catch(() => {})); return r; });
  let timer;
  const slow = new Promise(ok => { timer = setTimeout(async () => { const s = await saved(u); if(s) ok(s); }, SLOW); });
  try{ return await Promise.race([net, slow]); }
  catch(err){ const s = await saved(u); if(s) return s; throw err; }
  finally{ clearTimeout(timer); }
}

const grab = async href => { const u = new URL(href, location.origin); if(handled(u) && !(await saved(u))) await keep(u, await fetch(u.href, { credentials: u.origin === location.origin ? "same-origin" : "omit" })); };

self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(Promise.all(SHELL.map(grab))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if(e.request.method === "GET" && !e.request.headers.has("range") && handled(u)) e.respondWith(answer(e, u));
});
// première visite : la page envoie la liste de ce qu'elle a chargé avant que ce fichier soit actif
self.addEventListener("message", e => { if(Array.isArray(e.data)) e.waitUntil(Promise.all(e.data.map(h => grab(h).catch(() => {})))); });
