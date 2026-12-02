/* ===== Evoala · version « apprendre l'espagnol » (pour francophones) =====
   Active sur es.evoala.net, ou sur n'importe quelle adresse de l'appli avec ?es (le choix reste sur l'appareil ; ?fr pour revenir).
   Chargé avant app.js et dans juego.html : il pose window.ES_MODE.
   Sur une adresse partagée avec la version française (aperçu), les données de l'appareil
   (progression, listes, tutoriels) sont gardées à part, sous des clés « es:evoala-… ». */
(function(){
  var on = location.hostname.indexOf("es.") === 0;
  try{
    var q = new URLSearchParams(location.search);
    // le choix reste sur l'appareil : un lien avec ?es ouvre ensuite toujours la version espagnole
    if(q.has("es")) localStorage.setItem("evoala-es", "1");
    else if(q.has("fr")) localStorage.removeItem("evoala-es");
    if(localStorage.getItem("evoala-es") === "1") on = true;
  }catch(e){}
  window.ES_MODE = on;
  if(!on) return;
  /* iPhone : la voix du téléphone est coupée par le bouton silencieux et se bloque parfois.
     esSpeak() joue d'abord un son muet (l'iPhone passe alors en mode « lecture », comme pour les autres audios),
     relance la voix si elle est en pause, et n'annule la phrase précédente que s'il y en a une. */
  var SIL = "data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==", silent = null;
  window.esSpeak = function(u){
    try{ if(!silent){ silent = new Audio(SIL); silent.setAttribute("playsinline", ""); } silent.currentTime = 0; var pr = silent.play(); if(pr && pr.catch) pr.catch(function(){}); }catch(e){}
    try{ if(speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); }catch(e){}
    try{ speechSynthesis.resume(); }catch(e){}
    speechSynthesis.speak(u);
  };
  document.documentElement.classList.add("es-mode");
  var S = Storage.prototype, g = S.getItem, s = S.setItem, r = S.removeItem;
  var k = function(x){ x = String(x); return x.indexOf("evoala-") === 0 && x !== "evoala-es" ? "es:" + x : x; };
  S.getItem = function(x){ return g.call(this, k(x)); };
  S.setItem = function(x, v){ return s.call(this, k(x), v); };
  S.removeItem = function(x){ return r.call(this, k(x)); };
})();
