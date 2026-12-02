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
  document.documentElement.classList.add("es-mode");
  var S = Storage.prototype, g = S.getItem, s = S.setItem, r = S.removeItem;
  var k = function(x){ x = String(x); return x.indexOf("evoala-") === 0 && x !== "evoala-es" ? "es:" + x : x; };
  S.getItem = function(x){ return g.call(this, k(x)); };
  S.setItem = function(x, v){ return s.call(this, k(x), v); };
  S.removeItem = function(x){ return r.call(this, k(x)); };
})();
