// Evolab · Mi recorrido — vue « Mundos » (chantier B, 13 décembre 2026)
// Le parcours en mondes horizontaux : un monde par catégorie du guide, Evo marche lui-même d'une série à l'autre.
// Ce fichier est chargé par index.html et utilise ses données (SECS, LOTS, S, SVG…).

// ---------- Décor : illustration flat « Paris », lumière venant de la gauche ----------
const rnd = (seed => () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; });
const f1 = v => Math.round(v * 10) / 10;
const DEFS = `<defs>
  <pattern id="rail" width="4.5" height="12" patternUnits="userSpaceOnUse"><rect width="1.3" height="12" fill="#2E2A3A"/><circle cx="2.6" cy="6" r="1.6" fill="none" stroke="#2E2A3A" stroke-width=".9"/></pattern>
  <pattern id="zinc" width="7" height="60" patternUnits="userSpaceOnUse"><rect width="7" height="60" fill="#7F8BA5"/><rect x="5.8" width="1.2" height="60" fill="#6D7893"/></pattern>
  <linearGradient id="vitre" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B9D3EC"/><stop offset=".55" stop-color="#8EADD4"/><stop offset="1" stop-color="#7895C2"/></linearGradient>
  <linearGradient id="vitrine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4D9"/><stop offset="1" stop-color="#F6D9A6"/></linearGradient>
  <linearGradient id="lumi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6C9"/><stop offset="1" stop-color="#FFD66B"/></linearGradient>
</defs>`;

// immeuble haussmannien au premier plan, avec sa boutique
function hauss(x, b, w, o, k){
  const gf = 50 * k, fh = 31 * k, nf = o.etages, top = b - gf - nf * fh, rh = 28 * k;
  const cols = Math.max(2, Math.round(w / (27 * k))), cw = w / cols;
  let s = "";
  // toit en zinc, cheminées, lucarnes
  for(let c = x + 12 * k; c < x + w - 16 * k; c += Math.max(46 * k, w / 2.3)){
    s += `<rect x="${f1(c)}" y="${f1(top - rh - 13 * k)}" width="${f1(12 * k)}" height="${f1(16 * k)}" fill="#C8735A"/><rect x="${f1(c + 8 * k)}" y="${f1(top - rh - 13 * k)}" width="${f1(4 * k)}" height="${f1(16 * k)}" fill="#AC5D45"/>`;
    s += `<rect x="${f1(c - 1.5)}" y="${f1(top - rh - 15 * k)}" width="${f1(12 * k + 3)}" height="${f1(3 * k)}" fill="#9E523C"/>`;
    for(let p = 0; p < 2; p++) s += `<rect x="${f1(c + 2 * k + p * 5 * k)}" y="${f1(top - rh - 20 * k)}" width="${f1(3 * k)}" height="${f1(5 * k)}" rx="1" fill="#D98A6C"/>`;
  }
  s += `<path d="M${f1(x - 2)} ${f1(top)} L${f1(x + 9 * k)} ${f1(top - rh)} H${f1(x + w - 9 * k)} L${f1(x + w + 2)} ${f1(top)}Z" fill="url(#zinc)"/>`;
  s += `<rect x="${f1(x + 8 * k)}" y="${f1(top - rh - 2)}" width="${f1(w - 16 * k)}" height="${f1(3 * k)}" fill="#5F6A84"/>`;
  for(let i = 0; i < cols; i++){
    const cx = x + cw * i + cw / 2;
    s += `<path d="M${f1(cx - 6 * k)} ${f1(top - 3 * k)} v${f1(-14 * k)} a${f1(6 * k)} ${f1(6 * k)} 0 0 1 ${f1(12 * k)} 0 v${f1(14 * k)}z" fill="#F6F0E4"/><path d="M${f1(cx - 3.6 * k)} ${f1(top - 5 * k)} v${f1(-11 * k)} a${f1(3.6 * k)} ${f1(3.6 * k)} 0 0 1 ${f1(7.2 * k)} 0 v${f1(11 * k)}z" fill="url(#vitre)"/>`;
  }
  // façade en pierre, ombre propre à droite, corniches
  s += `<rect x="${f1(x)}" y="${f1(top)}" width="${f1(w)}" height="${f1(nf * fh + gf)}" fill="${o.mur}"/>`;
  s += `<rect x="${f1(x + w - 7 * k)}" y="${f1(top)}" width="${f1(7 * k)}" height="${f1(nf * fh + gf)}" fill="${o.ombre}"/>`;
  s += `<rect x="${f1(x - 3)}" y="${f1(top - 2 * k)}" width="${f1(w + 6)}" height="${f1(5 * k)}" fill="#E7D7BA"/><rect x="${f1(x - 3)}" y="${f1(top + 3 * k)}" width="${f1(w + 6)}" height="${f1(2 * k)}" fill="${o.ombre}"/>`;
  for(let f = 0; f < nf; f++){
    const fy = top + f * fh, grand = f === 1 || f === nf - 1;
    for(let i = 0; i < cols; i++){
      const ww = 12 * k, wh = fh - 12 * k, wx = x + cw * i + cw / 2 - ww / 2, wy = fy + 6 * k;
      s += `<rect x="${f1(wx - 2 * k)}" y="${f1(wy - 2 * k)}" width="${f1(ww + 4 * k)}" height="${f1(wh + 2 * k)}" fill="#FBF6EC"/>`;
      s += `<rect x="${f1(wx)}" y="${f1(wy)}" width="${f1(ww)}" height="${f1(wh)}" fill="url(#vitre)"/>`;
      s += `<rect x="${f1(wx + ww / 2 - .6 * k)}" y="${f1(wy)}" width="${f1(1.2 * k)}" height="${f1(wh)}" fill="#FBF6EC"/><rect x="${f1(wx)}" y="${f1(wy + wh * .38)}" width="${f1(ww)}" height="${f1(1.1 * k)}" fill="#FBF6EC"/>`;
      s += `<rect x="${f1(wx - 3 * k)}" y="${f1(wy - 4.5 * k)}" width="${f1(ww + 6 * k)}" height="${f1(2.5 * k)}" fill="#E7D7BA"/>`;
      if(!grand) s += `<rect x="${f1(wx - 1.5 * k)}" y="${f1(wy + wh - 6 * k)}" width="${f1(ww + 3 * k)}" height="${f1(6 * k)}" fill="url(#rail)"/><rect x="${f1(wx - 1.5 * k)}" y="${f1(wy + wh - 6.5 * k)}" width="${f1(ww + 3 * k)}" height="${f1(1.3 * k)}" fill="#2E2A3A"/>`;
    }
    if(grand){   // balcon filant
      const by = fy + fh - 9 * k;
      s += `<rect x="${f1(x - 2)}" y="${f1(by + 7 * k)}" width="${f1(w + 4)}" height="${f1(3 * k)}" fill="#E7D7BA"/><rect x="${f1(x - 2)}" y="${f1(by + 10 * k)}" width="${f1(w + 4)}" height="${f1(1.6 * k)}" fill="${o.ombre}"/>`;
      s += `<rect x="${f1(x)}" y="${f1(by)}" width="${f1(w)}" height="${f1(7 * k)}" fill="url(#rail)"/><rect x="${f1(x)}" y="${f1(by - .5)}" width="${f1(w)}" height="${f1(1.5 * k)}" fill="#2E2A3A"/>`;
    }
  }
  // rez-de-chaussée et boutique
  const gy = b - gf;
  s += `<rect x="${f1(x)}" y="${f1(gy)}" width="${f1(w)}" height="${f1(gf)}" fill="${o.rdc}"/>`;
  for(let j = 1; j < 5; j++) s += `<rect x="${f1(x)}" y="${f1(gy + j * 10 * k)}" width="${f1(w)}" height="1" fill="#000" opacity=".06"/>`;
  s += `<rect x="${f1(x - 2)}" y="${f1(gy - 2 * k)}" width="${f1(w + 4)}" height="${f1(4 * k)}" fill="#E7D7BA"/>`;
  const sx = x + 6 * k, sw = w - 12 * k;
  s += `<rect x="${f1(sx)}" y="${f1(gy + 5 * k)}" width="${f1(sw)}" height="${f1(gf - 5 * k)}" fill="${o.devanture}"/>`;
  s += `<text x="${f1(x + w / 2)}" y="${f1(gy + 14.5 * k)}" fill="#F7E3A8" font-size="${f1(8.2 * k)}" font-weight="700" text-anchor="middle" font-family="Georgia,serif" letter-spacing="${f1(1.2 * k)}">${o.nom}</text>`;
  // store bombé à rayures
  const ay = gy + 19 * k, n = Math.max(4, Math.round(sw / (11 * k))), st = sw / n;
  s += `<rect x="${f1(sx)}" y="${f1(ay + 11 * k)}" width="${f1(sw)}" height="${f1(5 * k)}" fill="#000" opacity=".12"/>`;
  for(let i = 0; i < n; i++) s += `<path d="M${f1(sx + i * st)} ${f1(ay)} h${f1(st)} v${f1(8 * k)} a${f1(st / 2)} ${f1(4 * k)} 0 0 1 ${f1(-st)} 0z" fill="${i % 2 ? "#FFFDF7" : o.store}"/>`;
  // vitrine éclairée et porte
  const vx = sx + 4 * k, vy = ay + 14 * k, vw = sw * .58, vh = b - vy - 3 * k;
  s += `<rect x="${f1(vx)}" y="${f1(vy)}" width="${f1(vw)}" height="${f1(vh)}" fill="url(#vitrine)"/>`;
  s += articles(o.type, vx, vy, vw, vh, k);
  s += `<path d="M${f1(vx + vw * .55)} ${f1(vy)} h${f1(vw * .14)} l${f1(-vw * .3)} ${f1(vh)} h${f1(-vw * .14)}z" fill="#fff" opacity=".35"/>`;
  s += `<rect x="${f1(vx)}" y="${f1(vy + vh - 2 * k)}" width="${f1(vw)}" height="${f1(3 * k)}" fill="#000" opacity=".15"/>`;
  const px = vx + vw + 6 * k, pw = sx + sw - 4 * k - px;
  s += `<rect x="${f1(px)}" y="${f1(vy - 2 * k)}" width="${f1(pw)}" height="${f1(b - vy + 2 * k)}" fill="#4A3529"/><rect x="${f1(px + 3 * k)}" y="${f1(vy + 2 * k)}" width="${f1(pw - 6 * k)}" height="${f1(vh * .5)}" fill="url(#vitrine)" opacity=".85"/><circle cx="${f1(px + pw - 5 * k)}" cy="${f1(vy + vh * .68)}" r="${f1(1.5 * k)}" fill="#F2C75C"/>`;
  return s;
}
// ce qu'on voit dans la vitrine
function articles(t, x, y, w, h, k){
  let s = "", n = Math.max(2, Math.floor(w / (13 * k)));
  const pas = w / n, sol = y + h - 4 * k;
  s += `<rect x="${f1(x + 2)}" y="${f1(y + h * .52)}" width="${f1(w - 4)}" height="${f1(1.6 * k)}" fill="#C9A26B"/>`;
  for(let i = 0; i < n; i++){
    const cx = x + pas * i + pas / 2;
    if(t === "pain") s += `<ellipse cx="${f1(cx)}" cy="${f1(sol - 4 * k)}" rx="${f1(5.5 * k)}" ry="${f1(3.6 * k)}" fill="#D38B45"/><path d="M${f1(cx - 3 * k)} ${f1(sol - 5 * k)} l${f1(2 * k)} ${f1(-1.5 * k)} M${f1(cx)} ${f1(sol - 5.5 * k)} l${f1(2 * k)} ${f1(-1.5 * k)}" stroke="#F3C27E" stroke-width="${f1(1 * k)}"/><ellipse cx="${f1(cx)}" cy="${f1(y + h * .52 - 3 * k)}" rx="${f1(4 * k)}" ry="${f1(3 * k)}" fill="#E8A65A"/>`;
    else if(t === "livres") for(let j = 0; j < 3; j++) s += `<rect x="${f1(cx - 4.5 * k + j * 3 * k)}" y="${f1(sol - (9 + j % 2 * 2) * k)}" width="${f1(2.6 * k)}" height="${f1((9 + j % 2 * 2) * k)}" fill="${["#E85D5D", "#3BA7E8", "#2FA37A", "#7B66D9"][(i + j) % 4]}"/>`;
    else if(t === "mode") s += `<path d="M${f1(cx - 5 * k)} ${f1(y + 7 * k)} l${f1(3 * k)} ${f1(-2 * k)} h${f1(4 * k)} l${f1(3 * k)} ${f1(2 * k)} l${f1(-1.5 * k)} ${f1(3 * k)} v${f1(10 * k)} h${f1(-7 * k)} v${f1(-10 * k)}z" fill="${["#E85D5D", "#7B66D9", "#F2A541"][i % 3]}"/>`;
    else if(t === "pharma") s += `<rect x="${f1(cx - 3 * k)}" y="${f1(sol - 8 * k)}" width="${f1(6 * k)}" height="${f1(8 * k)}" rx="1" fill="${i % 2 ? "#fff" : "#CFEFE0"}"/><rect x="${f1(cx - 2 * k)}" y="${f1(y + h * .52 - 6 * k)}" width="${f1(4 * k)}" height="${f1(6 * k)}" fill="#9AD8BC"/>`;
    else if(t === "cafe") s += `<path d="M${f1(cx - 3.5 * k)} ${f1(sol - 6 * k)} h${f1(7 * k)} l${f1(-1 * k)} ${f1(6 * k)} h${f1(-5 * k)}z" fill="#fff"/><rect x="${f1(cx - 4.5 * k)}" y="${f1(y + h * .52 - 7 * k)}" width="${f1(9 * k)}" height="${f1(7 * k)}" fill="#8B5E3C"/>`;
    else s += `<circle cx="${f1(cx)}" cy="${f1(sol - 3.5 * k)}" r="${f1(3.5 * k)}" fill="${["#E85D5D", "#F2A541", "#7CC36B"][i % 3]}"/><rect x="${f1(cx - 4 * k)}" y="${f1(y + h * .52 - 6 * k)}" width="${f1(8 * k)}" height="${f1(6 * k)}" rx="1" fill="${["#F7D046", "#FFFFFF", "#F4A6C6"][i % 3]}"/>`;
  }
  return s;
}
// immeubles du second plan : même silhouette, simplifiée et voilée par l'air
function fondImm(x, b, w, h, c, c2, k){
  let s = `<path d="M${f1(x - 1)} ${f1(b - h)} L${f1(x + 7 * k)} ${f1(b - h - 20 * k)} H${f1(x + w - 7 * k)} L${f1(x + w + 1)} ${f1(b - h)}z" fill="${c2}"/><rect x="${f1(x)}" y="${f1(b - h)}" width="${f1(w)}" height="${f1(h)}" fill="${c}"/>`;
  s += `<rect x="${f1(x + w * .3)}" y="${f1(b - h - 28 * k)}" width="${f1(7 * k)}" height="${f1(10 * k)}" fill="${c2}"/>`;
  const cols = Math.max(2, Math.round(w / (20 * k))), cw = w / cols;
  for(let y = b - h + 8 * k; y < b - 14 * k; y += 22 * k) for(let i = 0; i < cols; i++) s += `<rect x="${f1(x + cw * i + cw / 2 - 3.5 * k)}" y="${f1(y)}" width="${f1(7 * k)}" height="${f1(12 * k)}" fill="#fff" opacity=".35"/>`;
  return s;
}
// monuments lointains
function eiffel(x, b, h, c){
  const l = `<path d="M${f1(x - h * .27)} ${b} L${f1(x - h * .075)} ${f1(b - h * .58)} L${f1(x - h * .035)} ${f1(b - h * .9)} L${f1(x)} ${f1(b - h)} L${f1(x + h * .035)} ${f1(b - h * .9)} L${f1(x + h * .075)} ${f1(b - h * .58)} L${f1(x + h * .27)} ${b} H${f1(x + h * .17)} Q${x} ${f1(b - h * .36)} ${f1(x - h * .17)} ${b}z" fill="${c}"/>`;
  let s = l + `<rect x="${f1(x - h * .2)}" y="${f1(b - h * .3)}" width="${f1(h * .4)}" height="${f1(h * .035)}" fill="${c}"/><rect x="${f1(x - h * .1)}" y="${f1(b - h * .6)}" width="${f1(h * .2)}" height="${f1(h * .03)}" fill="${c}"/><rect x="${f1(x - h * .05)}" y="${f1(b - h * .9)}" width="${f1(h * .1)}" height="${f1(h * .025)}" fill="${c}"/>`;
  for(let i = 0; i < 6; i++){ const y = b - h * (.06 + i * .1), dx = h * (.23 - i * .028);   // treillis
    s += `<path d="M${f1(x - dx)} ${f1(y)} L${f1(x - dx + h * .05)} ${f1(y - h * .08)} M${f1(x + dx)} ${f1(y)} L${f1(x + dx - h * .05)} ${f1(y - h * .08)}" stroke="#fff" stroke-width="1" opacity=".35"/>`; }
  return s;
}
function sacreCoeur(x, b, h, c, c2){
  return `<rect x="${f1(x - h * .5)}" y="${f1(b - h * .38)}" width="${f1(h)}" height="${f1(h * .38)}" fill="${c}"/>
    <path d="M${f1(x - h * .2)} ${f1(b - h * .38)} v${f1(-h * .22)} q${f1(h * .2)} ${f1(-h * .35)} ${f1(h * .4)} 0 v${f1(h * .22)}z" fill="${c2}"/>
    <rect x="${f1(x - h * .025)}" y="${f1(b - h * 1.02)}" width="${f1(h * .05)}" height="${f1(h * .1)}" fill="${c2}"/><circle cx="${x}" cy="${f1(b - h * 1.04)}" r="${f1(h * .03)}" fill="${c2}"/>
    <path d="M${f1(x - h * .48)} ${f1(b - h * .38)} v${f1(-h * .1)} q${f1(h * .1)} ${f1(-h * .18)} ${f1(h * .2)} 0 v${f1(h * .1)}z M${f1(x + h * .28)} ${f1(b - h * .38)} v${f1(-h * .1)} q${f1(h * .1)} ${f1(-h * .18)} ${f1(h * .2)} 0 v${f1(h * .1)}z" fill="${c2}"/>`;
}
function grandMagasin(x, b, h, c, c2){
  return `<rect x="${f1(x - h * .7)}" y="${f1(b - h * .55)}" width="${f1(h * 1.4)}" height="${f1(h * .55)}" fill="${c}"/>
    <path d="M${f1(x - h * .22)} ${f1(b - h * .55)} a${f1(h * .22)} ${f1(h * .3)} 0 0 1 ${f1(h * .44)} 0z" fill="${c2}"/><rect x="${f1(x - h * .02)}" y="${f1(b - h * .95)}" width="${f1(h * .04)}" height="${f1(h * .12)}" fill="${c2}"/>
    <path d="M${f1(x - h * .7)} ${f1(b - h * .55)} l${f1(h * .1)} ${f1(-h * .12)} h${f1(h * .25)} l${f1(h * .05)} ${f1(h * .12)}z M${f1(x + h * .7)} ${f1(b - h * .55)} l${f1(-h * .1)} ${f1(-h * .12)} h${f1(-h * .25)} l${f1(-h * .05)} ${f1(h * .12)}z" fill="${c2}"/>`;
}
function gare(x, b, h, c, c2){
  return `<path d="M${f1(x - h * .8)} ${b} v${f1(-h * .35)} a${f1(h * .8)} ${f1(h * .4)} 0 0 1 ${f1(h * 1.6)} 0 v${f1(h * .35)}z" fill="${c2}"/>
    <rect x="${f1(x + h * .85)}" y="${f1(b - h)}" width="${f1(h * .18)}" height="${f1(h)}" fill="${c}"/><path d="M${f1(x + h * .83)} ${f1(b - h)} l${f1(h * .11)} ${f1(-h * .14)} l${f1(h * .11)} ${f1(h * .14)}z" fill="${c2}"/>
    <circle cx="${f1(x + h * .94)}" cy="${f1(b - h * .8)}" r="${f1(h * .06)}" fill="#fff" opacity=".7"/>`;
}
function arcTriomphe(x, b, h, c, c2){
  return `<rect x="${f1(x - h * .5)}" y="${f1(b - h)}" width="${f1(h)}" height="${f1(h)}" fill="${c}"/><rect x="${f1(x - h * .54)}" y="${f1(b - h * 1.02)}" width="${f1(h * 1.08)}" height="${f1(h * .12)}" fill="${c2}"/>
    <path d="M${f1(x - h * .17)} ${b} v${f1(-h * .5)} a${f1(h * .17)} ${f1(h * .17)} 0 0 1 ${f1(h * .34)} 0 v${f1(h * .5)}z" fill="${c2}" opacity=".9"/>`;
}
function notreDame(x, b, h, c, c2){
  return `<rect x="${f1(x - h * .55)}" y="${f1(b - h)}" width="${f1(h * .35)}" height="${f1(h)}" fill="${c}"/><rect x="${f1(x + h * .2)}" y="${f1(b - h)}" width="${f1(h * .35)}" height="${f1(h)}" fill="${c}"/>
    <rect x="${f1(x - h * .2)}" y="${f1(b - h * .7)}" width="${f1(h * .4)}" height="${f1(h * .7)}" fill="${c2}"/><circle cx="${x}" cy="${f1(b - h * .5)}" r="${f1(h * .1)}" fill="#fff" opacity=".45"/>
    <path d="M${f1(x - h * .15)} ${b} v${f1(-h * .2)} a${f1(h * .15)} ${f1(h * .15)} 0 0 1 ${f1(h * .3)} 0 v${f1(h * .2)}z" fill="${c}"/>
    <path d="M${f1(x)} ${f1(b - h * 1.25)} l${f1(h * .04)} ${f1(h * .55)} h${f1(-h * .08)}z" fill="${c2}"/>`;
}
function nuage(x, y, s){
  return `<g opacity=".95"><circle cx="${f1(x)}" cy="${f1(y - 10 * s)}" r="${f1(10 * s)}" fill="#fff"/><circle cx="${f1(x + 16 * s)}" cy="${f1(y - 16 * s)}" r="${f1(16 * s)}" fill="#fff"/><circle cx="${f1(x + 36 * s)}" cy="${f1(y - 11 * s)}" r="${f1(11 * s)}" fill="#fff"/>
    <rect x="${f1(x)}" y="${f1(y - 10 * s)}" width="${f1(36 * s)}" height="${f1(10 * s)}" fill="#fff"/><rect x="${f1(x)}" y="${f1(y - 2.5 * s)}" width="${f1(36 * s)}" height="${f1(2.5 * s)}" fill="#DCE8F7"/></g>`;
}
// mobilier parisien (posé sur le trottoir)
function platane(x, b, k){
  const t = `<ellipse cx="${f1(x + 4 * k)}" cy="${f1(b + 2)}" rx="${f1(22 * k)}" ry="${f1(4 * k)}" fill="#000" opacity=".12"/>
    <path d="M${f1(x - 3 * k)} ${b} l${f1(1 * k)} ${f1(-40 * k)} l${f1(-9 * k)} ${f1(-14 * k)} l${f1(3 * k)} ${f1(-1 * k)} l${f1(8 * k)} ${f1(11 * k)} l${f1(5 * k)} ${f1(-16 * k)} l${f1(3 * k)} ${f1(1 * k)} l${f1(-4 * k)} ${f1(19 * k)} l${f1(1 * k)} ${f1(40 * k)}z" fill="#B49A7E"/>
    <path d="M${f1(x + 1 * k)} ${f1(b - 18 * k)} q${f1(2 * k)} ${f1(-4 * k)} ${f1(-1 * k)} ${f1(-8 * k)}" stroke="#9C8166" stroke-width="${f1(2 * k)}" fill="none"/>`;
  const c = [[-16, -62, 17, "#5E9E5A"], [14, -60, 16, "#5E9E5A"], [0, -54, 18, "#5E9E5A"], [-10, -76, 17, "#76B465"], [10, -78, 16, "#76B465"], [-1, -88, 14, "#76B465"], [-12, -84, 7, "#97CE7C"], [-4, -94, 6, "#97CE7C"]];
  return t + c.map(([dx, dy, r, f]) => `<circle cx="${f1(x + dx * k)}" cy="${f1(b + dy * k)}" r="${f1(r * k)}" fill="${f}"/>`).join("");
}
function reverbere(x, b, k){
  return `<rect x="${f1(x - 4 * k)}" y="${f1(b - 9 * k)}" width="${f1(8 * k)}" height="${f1(9 * k)}" rx="${f1(1.5 * k)}" fill="#2F3B4C"/><rect x="${f1(x - 1.3 * k)}" y="${f1(b - 66 * k)}" width="${f1(2.6 * k)}" height="${f1(58 * k)}" fill="#2F3B4C"/>
    <rect x="${f1(x - 3 * k)}" y="${f1(b - 40 * k)}" width="${f1(6 * k)}" height="${f1(3 * k)}" rx="1" fill="#2F3B4C"/>
    <path d="M${f1(x - 6 * k)} ${f1(b - 68 * k)} h${f1(12 * k)} l${f1(-2 * k)} ${f1(-12 * k)} h${f1(-8 * k)}z" fill="url(#lumi)"/><path d="M${f1(x - 7 * k)} ${f1(b - 80 * k)} h${f1(14 * k)} l${f1(-7 * k)} ${f1(-6 * k)}z" fill="#2F3B4C"/><rect x="${f1(x - 6.5 * k)}" y="${f1(b - 69 * k)}" width="${f1(13 * k)}" height="${f1(2.5 * k)}" fill="#2F3B4C"/>`;
}
function morris(x, b, k){
  return `<ellipse cx="${f1(x + 3 * k)}" cy="${f1(b + 1)}" rx="${f1(14 * k)}" ry="${f1(3 * k)}" fill="#000" opacity=".12"/><rect x="${f1(x - 10 * k)}" y="${f1(b - 54 * k)}" width="${f1(20 * k)}" height="${f1(54 * k)}" fill="#2E6B4E"/>
    <rect x="${f1(x - 8 * k)}" y="${f1(b - 46 * k)}" width="${f1(7 * k)}" height="${f1(30 * k)}" fill="#F2A541"/><rect x="${f1(x)}" y="${f1(b - 46 * k)}" width="${f1(8 * k)}" height="${f1(30 * k)}" fill="#E85D5D"/><rect x="${f1(x + 1 * k)}" y="${f1(b - 40 * k)}" width="${f1(6 * k)}" height="${f1(6 * k)}" fill="#fff" opacity=".8"/>
    <rect x="${f1(x + 4 * k)}" y="${f1(b - 54 * k)}" width="${f1(6 * k)}" height="${f1(54 * k)}" fill="#000" opacity=".15"/>
    <path d="M${f1(x - 13 * k)} ${f1(b - 54 * k)} h${f1(26 * k)} q${f1(-2 * k)} ${f1(-13 * k)} ${f1(-13 * k)} ${f1(-14 * k)} q${f1(-11 * k)} ${f1(1 * k)} ${f1(-13 * k)} ${f1(14 * k)}z" fill="#2E6B4E"/><circle cx="${x}" cy="${f1(b - 70 * k)}" r="${f1(2.5 * k)}" fill="#2E6B4E"/>`;
}
function banc(x, b, k){
  return `<rect x="${f1(x - 15 * k)}" y="${f1(b - 16 * k)}" width="${f1(30 * k)}" height="${f1(3 * k)}" rx="1" fill="#2E6B4E"/><rect x="${f1(x - 15 * k)}" y="${f1(b - 21 * k)}" width="${f1(30 * k)}" height="${f1(3 * k)}" rx="1" fill="#2E6B4E"/>
    <rect x="${f1(x - 16 * k)}" y="${f1(b - 10 * k)}" width="${f1(32 * k)}" height="${f1(3 * k)}" rx="1" fill="#3E8562"/><path d="M${f1(x - 13 * k)} ${b} v${f1(-10 * k)} M${f1(x + 13 * k)} ${b} v${f1(-10 * k)}" stroke="#2F3B4C" stroke-width="${f1(2 * k)}"/>`;
}
function terrasse(x, b, k){
  let s = "";
  for(let i = 0; i < 2; i++){ const cx = x + i * 30 * k;
    s += `<path d="M${f1(cx - 13 * k)} ${b} l${f1(2 * k)} ${f1(-12 * k)} h${f1(6 * k)} M${f1(cx - 11 * k)} ${f1(b - 12 * k)} v${f1(-9 * k)}" stroke="#B5763F" stroke-width="${f1(2 * k)}" fill="none"/>
      <rect x="${f1(cx - 1 * k)}" y="${f1(b - 15 * k)}" width="${f1(2 * k)}" height="${f1(15 * k)}" fill="#2F3B4C"/><ellipse cx="${f1(cx)}" cy="${f1(b - 16 * k)}" rx="${f1(8 * k)}" ry="${f1(2.2 * k)}" fill="#F4F1EA"/><rect x="${f1(cx - 2 * k)}" y="${f1(b - 21 * k)}" width="${f1(4 * k)}" height="${f1(4 * k)}" rx="1" fill="#fff"/>
      <path d="M${f1(cx + 13 * k)} ${b} l${f1(-2 * k)} ${f1(-12 * k)} h${f1(-6 * k)} M${f1(cx + 11 * k)} ${f1(b - 12 * k)} v${f1(-9 * k)}" stroke="#B5763F" stroke-width="${f1(2 * k)}" fill="none"/>`; }
  return s;
}
function metro(x, b, k){
  return `<path d="M${f1(x - 16 * k)} ${b} v${f1(-40 * k)} q0 ${f1(-10 * k)} ${f1(8 * k)} ${f1(-12 * k)} h${f1(16 * k)} q${f1(8 * k)} ${f1(2 * k)} ${f1(8 * k)} ${f1(12 * k)} v${f1(40 * k)}" stroke="#2E6B4E" stroke-width="${f1(3 * k)}" fill="none"/>
    <rect x="${f1(x - 13 * k)}" y="${f1(b - 50 * k)}" width="${f1(26 * k)}" height="${f1(9 * k)}" rx="1" fill="#F5E9C8" stroke="#2E6B4E" stroke-width="${f1(1.4 * k)}"/><text x="${x}" y="${f1(b - 43.5 * k)}" font-size="${f1(6.5 * k)}" text-anchor="middle" fill="#2E6B4E" font-weight="700" font-family="Georgia,serif">METRO</text>
    <circle cx="${f1(x - 16 * k)}" cy="${f1(b - 44 * k)}" r="${f1(3 * k)}" fill="#F28C3C"/><circle cx="${f1(x + 16 * k)}" cy="${f1(b - 44 * k)}" r="${f1(3 * k)}" fill="#F28C3C"/>
    <path d="M${f1(x - 14 * k)} ${f1(b - 14 * k)} h${f1(28 * k)}" stroke="#2E6B4E" stroke-width="${f1(1.6 * k)}"/>`;
}
function arretBus(x, b, k){
  return `<rect x="${f1(x - 1.2 * k)}" y="${f1(b - 58 * k)}" width="${f1(2.4 * k)}" height="${f1(58 * k)}" fill="#59657A"/><rect x="${f1(x - 10 * k)}" y="${f1(b - 66 * k)}" width="${f1(20 * k)}" height="${f1(12 * k)}" rx="${f1(2 * k)}" fill="#3BA7E8"/><text x="${x}" y="${f1(b - 57.5 * k)}" font-size="${f1(7 * k)}" text-anchor="middle" fill="#fff" font-weight="800" font-family="Poppins,sans-serif">BUS</text>`;
}
function etal(x, b, k){
  let s = `<rect x="${f1(x - 22 * k)}" y="${f1(b - 44 * k)}" width="${f1(2 * k)}" height="${f1(44 * k)}" fill="#8B5E3C"/><rect x="${f1(x + 20 * k)}" y="${f1(b - 44 * k)}" width="${f1(2 * k)}" height="${f1(44 * k)}" fill="#8B5E3C"/>`;
  for(let i = 0; i < 6; i++) s += `<path d="M${f1(x - 25 * k + i * 8.3 * k)} ${f1(b - 46 * k)} h${f1(8.3 * k)} v${f1(6 * k)} a${f1(4.15 * k)} ${f1(3 * k)} 0 0 1 ${f1(-8.3 * k)} 0z" fill="${i % 2 ? "#fff" : "#2FA37A"}"/>`;
  s += `<rect x="${f1(x - 24 * k)}" y="${f1(b - 20 * k)}" width="${f1(48 * k)}" height="${f1(20 * k)}" fill="#C79A63"/><rect x="${f1(x - 24 * k)}" y="${f1(b - 20 * k)}" width="${f1(48 * k)}" height="${f1(3 * k)}" fill="#A87C49"/>`;
  for(let i = 0; i < 9; i++) s += `<circle cx="${f1(x - 20 * k + i * 5 * k)}" cy="${f1(b - 23 * k - (i % 2) * 2 * k)}" r="${f1(3 * k)}" fill="${["#E85D5D", "#F2A541", "#7CC36B", "#F7D046"][i % 4]}"/>`;
  return s;
}
function buisson(x, b, k, c1, c2){
  return `<ellipse cx="${f1(x)}" cy="${f1(b)}" rx="${f1(26 * k)}" ry="${f1(4 * k)}" fill="#000" opacity=".1"/><circle cx="${f1(x - 14 * k)}" cy="${f1(b - 8 * k)}" r="${f1(11 * k)}" fill="${c1}"/><circle cx="${f1(x + 12 * k)}" cy="${f1(b - 8 * k)}" r="${f1(12 * k)}" fill="${c1}"/><circle cx="${f1(x)}" cy="${f1(b - 14 * k)}" r="${f1(14 * k)}" fill="${c2}"/>
    <circle cx="${f1(x - 5 * k)}" cy="${f1(b - 19 * k)}" r="${f1(4 * k)}" fill="#fff" opacity=".18"/>
    ${[-16, -6, 6, 15].map((d, i) => `<circle cx="${f1(x + d * k)}" cy="${f1(b - (6 + i % 2 * 9) * k)}" r="${f1(2.4 * k)}" fill="${["#F4A6C6", "#FFF", "#F7D046", "#F4A6C6"][i]}"/>`).join("")}`;
}

const THEMES = {
  rue: { boutiques: [["PHARMACIE", "pharma", "#2FA37A"], ["BOULANGERIE", "pain", "#E85D5D"], ["CAFÉ DE FLORE", "cafe", "#2F6E58"], ["TABAC · PRESSE", "livres", "#C0392B"], ["LA POSTE", "cadeaux", "#F2A541"]], props: ["morris", "banc", "terrasse"], monument: "eiffel" },
  boutiques: { boutiques: [["SOUVENIRS", "cadeaux", "#3BA7E8"], ["LIBRAIRIE", "livres", "#2F6E58"], ["MODE", "mode", "#E85D5D"], ["PARFUMERIE", "pharma", "#7B66D9"], ["CADEAUX", "cadeaux", "#F2A541"]], props: ["banc", "morris"], monument: "magasin" },
  gare: { boutiques: [["BILLETS", "cadeaux", "#3BA7E8"], ["RELAY", "livres", "#E85D5D"], ["CAFÉ DE LA GARE", "cafe", "#2F6E58"], ["CONSIGNE", "cadeaux", "#7B66D9"], ["TAXIS", "cadeaux", "#F2A541"]], props: ["metro", "bus", "banc"], monument: "gare" },
  visitas: { boutiques: [["MUSÉE", "livres", "#7B66D9"], ["BILLETTERIE", "cadeaux", "#3BA7E8"], ["SOUVENIRS", "cadeaux", "#E85D5D"], ["GALERIE", "mode", "#2F6E58"], ["CAFÉ", "cafe", "#F2A541"]], props: ["morris", "banc", "bus"], monument: "arc" },
  cafes: { boutiques: [["BISTROT", "cafe", "#C0392B"], ["BOULANGERIE", "pain", "#F2A541"], ["CRÊPERIE", "pain", "#3BA7E8"], ["FROMAGERIE", "cadeaux", "#2FA37A"], ["BRASSERIE", "cafe", "#7B66D9"]], props: ["terrasse", "etal", "terrasse"], monument: "sacre" },
  hotel: { boutiques: [["HÔTEL DU NORD", "cadeaux", "#2F6E58"], ["RÉCEPTION", "livres", "#7B66D9"], ["PETIT-DÉJEUNER", "pain", "#F2A541"], ["LAVERIE", "mode", "#3BA7E8"], ["HÔTEL", "cadeaux", "#C0392B"]], props: ["banc", "terrasse", "morris"], monument: "eiffel" },
  urgences: { boutiques: [["PHARMACIE", "pharma", "#2FA37A"], ["LA POSTE", "cadeaux", "#F2A541"], ["BANQUE", "livres", "#3BA7E8"], ["OPTICIEN", "pharma", "#7B66D9"], ["TABAC", "livres", "#C0392B"]], props: ["bus", "morris", "banc"], monument: "notre" },
  sorties: { boutiques: [["CINÉMA", "cadeaux", "#C0392B"], ["THÉÂTRE", "mode", "#7B66D9"], ["CAFÉ", "cafe", "#2F6E58"], ["LIBRAIRIE", "livres", "#3BA7E8"], ["DISQUAIRE", "livres", "#F2A541"]], props: ["morris", "terrasse", "banc"], monument: "magasin" },
  bonus: { boutiques: [["BOULANGERIE", "pain", "#E85D5D"], ["SOUVENIRS", "cadeaux", "#3BA7E8"], ["CAFÉ", "cafe", "#2F6E58"], ["MARCHÉ", "cadeaux", "#F2A541"], ["LIBRAIRIE", "livres", "#7B66D9"]], props: ["metro", "etal", "terrasse"], monument: "sacre" }
};
const MURS = [["#F4E8D2", "#E2D1B1", "#E9DAC0"], ["#EFE1C8", "#DCC9A7", "#E4D3B6"], ["#F6ECDC", "#E5D6BC", "#ECDFC9"], ["#EDE0CB", "#D9C8AA", "#E2D3BA"]];
const DEVANTURES = ["#2B3A55", "#3D2B3F", "#1F4A3D", "#5A2E2E", "#2B2340"];

function decor(m, W, H){
  const r = rnd(m.deco.length * 131 + 7), k = Math.max(.85, Math.min(1.25, H / 520)), base = Math.round(H * .5), th = THEMES[m.deco];
  const trot = base + 16 * k;
  // ciel lointain : soleil, nuages, monuments, toits voilés
  let loin = `<circle cx="${f1(W * .18)}" cy="${f1(base * .28)}" r="${f1(42 * k)}" fill="#fff" opacity=".35"/><circle cx="${f1(W * .18)}" cy="${f1(base * .28)}" r="${f1(26 * k)}" fill="#FFF3C4"/>`;
  for(let x = 60; x < W * .4 + 300; x += 200 + r() * 180) loin += nuage(x, 30 * k + r() * base * .35, (.8 + r() * .6) * k);
  const voile = m.loin, voile2 = m.loin2;
  const LW = W * .35 + 420;
  for(let x = 260; x < LW; x += 620){
    const mb = base - 6 * k, mh = base * (.78 + r() * .1);
    loin += th.monument === "eiffel" ? eiffel(x, mb, mh, voile2) : th.monument === "sacre" ? sacreCoeur(x, mb, mh * .55, voile, voile2) : th.monument === "magasin" ? grandMagasin(x, mb, mh * .5, voile, voile2)
      : th.monument === "arc" ? arcTriomphe(x, mb, mh * .42, voile, voile2) : th.monument === "notre" ? notreDame(x, mb, mh * .45, voile, voile2) : gare(x, mb, mh * .45, voile, voile2);
  }
  let fond = "";
  for(let x = -30; x < W * .5 + 300; x += 0){ const w = (60 + r() * 50) * k; fond += fondImm(x, base, w, (110 + r() * 60) * k, m.fond, m.fond2, k); x += w + (r() < .3 ? 30 * k : 2); }
  // premier plan : les immeubles avec leurs boutiques, le trottoir, le mobilier
  let mil = "", x = 10, i = 0;
  while(x < W * .82 + 240){
    const w = (104 + r() * 40) * k, [mur, ombre, rdc] = MURS[i % 4], [nom, type, store] = th.boutiques[i % th.boutiques.length];
    mil += hauss(x, base, w, { etages: H > 560 ? 5 : 4, mur, ombre, rdc, nom, type, store, devanture: DEVANTURES[i % 5] }, k);
    x += w + (i % 3 === 2 ? 22 * k : 0); i++;
  }
  mil += `<rect x="0" y="${base}" width="${W}" height="${f1(16 * k)}" fill="#DAD3C8"/><rect x="0" y="${base}" width="${W}" height="${f1(2 * k)}" fill="#C8BFB2"/><rect x="0" y="${f1(trot - 3 * k)}" width="${W}" height="${f1(5 * k)}" fill="#B9AFA1"/>`;
  for(let xx = 0; xx < W; xx += 26 * k) mil += `<rect x="${f1(xx)}" y="${base}" width="1" height="${f1(13 * k)}" fill="#000" opacity=".05"/>`;
  let j = 0;
  for(let xx = 70; xx < W; xx += (120 + r() * 70) * k, j++){
    const p = j % 2 === 0 ? "platane" : th.props[(j >> 1) % th.props.length], y = trot - 1;
    mil += p === "platane" ? platane(xx, y, k) : p === "morris" ? morris(xx, y, k) : p === "banc" ? banc(xx, y, k) + reverbere(xx + 30 * k, y, k) : p === "terrasse" ? terrasse(xx, y, k) : p === "metro" ? metro(xx, y, k) : p === "bus" ? arretBus(xx, y, k) : etal(xx, y, k);
  }
  // devant le chemin : massifs fleuris en bas de l'écran
  let dev = "";
  for(let xx = 40 + r() * 60; xx < W; xx += (200 + r() * 160) * k) dev += buisson(xx, H - 4, k, m.herbe2, m.buisson);
  return { loin, fond, mil, dev, base: trot, k };
}

// ---------- Les mondes : une catégorie = un monde, avec son décor et ses couleurs ----------
const MONDE_DE = {   // par icône de catégorie (ICONES_SEC dans index.html)
  "h0": { deco: "rue", ciel: ["#A9D4F5", "#E3F2FC"], loin: "#BCCDE6", loin2: "#A9BCDA", fond: "#D4DCEC", fond2: "#BAC6DC" },
  "h1": { deco: "boutiques", ciel: ["#F9C9B5", "#FFEDE3"], loin: "#E6C3C6", loin2: "#D7AEB5", fond: "#EED7D3", fond2: "#DDBDBB" },
  "h2": { deco: "gare", ciel: ["#B6E2E6", "#EAF8F8"], loin: "#B5D3D8", loin2: "#9DC2C8", fond: "#CFE2E3", fond2: "#B5CED1" },
  "h-exploracion": { deco: "visitas", ciel: ["#C9D8F7", "#F0F4FD"], loin: "#C3CBE3", loin2: "#ADB7D6", fond: "#DCE0EE", fond2: "#C4CADF" },
  "h4": { deco: "cafes", ciel: ["#FBD9A0", "#FFF4DF"], loin: "#E7D1AA", loin2: "#D8BE92", fond: "#F0E1C5", fond2: "#E0CBA6" },
  "h8": { deco: "hotel", ciel: ["#D9C9F5", "#F5F0FD"], loin: "#CDC3E3", loin2: "#B8ACD6", fond: "#E2DCEF", fond2: "#CDC4E0" },
  "h5": { deco: "urgences", ciel: ["#BFE3D2", "#EEF8F3"], loin: "#B9D6C9", loin2: "#A2C5B5", fond: "#D2E5DC", fond2: "#B9D3C7" },
  "h-opiniones": { deco: "sorties", ciel: ["#F6C4D6", "#FDEEF4"], loin: "#E3C3D0", loin2: "#D4ABBE", fond: "#EED7E0", fond2: "#DDBFCC" },
  "h6": { deco: "bonus", ciel: ["#FFE29A", "#FFF8E1"], loin: "#E9D9A8", loin2: "#DAC78E", fond: "#F2E6C6", fond2: "#E2D2A6" }
};
const VERTS = { herbe: "#A9D98F", herbe2: "#7FBF6A", buisson: "#93CD78", route: "#F2E4C9", bord: "#D9C3A0" };
const monde = sec => ({ ...VERTS, ...(MONDE_DE[(ICONES_SEC[sec.si] || "h0")] || MONDE_DE.h0) });

const VUE = "evolab-vista";
const vueMondes = () => { try { return localStorage.getItem(VUE) !== "camino"; } catch(e) { return true; } };
const choisirVue = v => { try { localStorage.setItem(VUE, v); } catch(e) {} };

const MPAS = 160, MMARGE = 150, MECART = 120;   // écart en plus entre deux sous-thèmes
let MW = null, MG = null, M_OCC = false;          // MW : monde affiché ; MG : sa géométrie ; M_OCC : animation en cours
const ICO = {
  outils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/></svg>',
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>',
  cadenas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'
};
const titreLot = l => esc(l.titre) + (l.nparts > 1 ? ` ${l.parte}/${l.nparts}` : "");
const secFinie = sec => sec.tabs.every(t => t.lots.every(l => S.faits[l.id]));

// ---------- L'écran ----------
function hubMondes(anim){
  const cour = lotCourant(), lAnim = anim ? LOTS.find(l => l.id === anim) : null;
  const ici = lAnim || cour, si = ici ? ici.sec : SECS.length - 1, tousMots = Object.keys(MOTS), dues = aRevoir(), proch = prochainRepaso();
  const repaso = dues.length ? `<a class="m-gros m-rep" href="#repaso">${SVG.repaso}Repasar · ${dues.length} palabra${dues.length > 1 ? "s" : ""}</a>`
    : proch != null ? `<p class="m-info">Próximo repaso ${quand(proch)}</p>` : "";
  $("#app").innerHTML = `<div class="mw">
    <header class="m-hdr"><div class="l1"><a class="rond" href="../" aria-label="Volver al laboratorio">${SVG.back}</a>
      <span class="titre">Mi recorrido</span>
      <a class="rond" href="#stats" aria-label="Mis estadísticas">${SVG.stats}</a>
      <a class="coll" href="#coleccion/${si}">${SVG.libro}${appris(tousMots)} · ◆ ${domine(tousMots)}</a>
      <button class="rond" id="m-o" aria-label="Herramientas de prueba">${ICO.outils}</button></div>
      <nav class="m-mondes" id="m-mondes" aria-label="Mundos"></nav>
      <div class="m-pg"><b id="m-nom"></b><span class="m-barre"><i id="m-barre"></i></span><span id="m-cpt"></span></div>
      <div class="m-outils" id="m-outils" hidden><span>Test du moteur (chantier A) · vuelta ${S.vuelta} · progression enregistrée sur cet appareil.${S.jours ? ` Jour simulé : +${S.jours}.` : ""}</span>
        <div class="row"><button id="b-ult">Ir a la última actividad</button><button id="b-fin">Ver el final de serie</button><button id="b-jour">Avanzar 1 día</button><button id="b-passer">Saltar la serie</button><button id="b-reset">Reiniciar todo</button><button id="b-vista">Vista clásica (camino vertical)</button></div></div></header>
    <div class="m-scene" id="m-scene"><div class="m-ciel" id="m-ciel"></div><div class="m-vue" id="m-vue"><div class="m-monde" id="m-monde"></div></div>
      <div class="m-banniere" id="m-ban"></div>
      <button class="m-aevo" id="m-aevo"><img src="/img/ui/evo.png" alt="">Volver a Evo</button><div class="m-rideau" id="m-rideau"></div></div>
    <div class="m-pied">${repaso}<div class="m-carte" id="m-carte"></div>${cour
      ? `<a class="m-gros" href="#serie">Continuar<small>Serie ${S.nserie + 1} · ${2 * cour.mots.length + 12} actividades · ~${Math.round((2 * cour.mots.length + 12) * 17 / 60)} min</small></a>`
      : `<a class="m-gros vert" href="#coleccion/0">¡Vuelta terminada! Ver mi colección</a>`}</div></div>`;
  brancherOutils();
  $("#m-o").onclick = () => { const o = $("#m-outils"); o.hidden = !o.hidden; };
  $("#b-vista").onclick = () => { choisirVue("camino"); hub(); scrollTo(0, 0); };
  $("#m-vue").addEventListener("scroll", () => { mParallaxe(); mBoutonEvo(); }, { passive: true });
  $("#m-aevo").onclick = () => { const l = lotCourant(); const s2 = l ? l.sec : SECS.length - 1; if(MW !== s2) mVoir(s2); mCamera(parseFloat($("#m-evo").style.left), true); };
  M_OCC = false;
  mVoir(si, lAnim);
  const scene = $("#m-scene"); let hPrec = scene.clientHeight;
  new ResizeObserver(() => { const h = scene.clientHeight; if(Math.abs(h - hPrec) > 4 && !M_OCC && document.body.contains(scene)){ hPrec = h; mVoir(MW); } }).observe(scene);
  if(lAnim) setTimeout(() => mFinSerie(lAnim), 500);
}

// en-tête (mondes, progression) et carte de la série en cours
function mBandeau(){
  const cour = lotCourant();
  $("#m-mondes").innerHTML = SECS.map((s, i) => `<button class="${i === MW ? "on" : ""}" data-i="${i}"><img src="${s.icon}" alt="">${i + 1} · ${esc(s.name)}${secFinie(s) ? ICO.ok : ""}</button>`).join("");
  $("#m-mondes").querySelectorAll("button").forEach(b => b.onclick = () => { if(!M_OCC) mVoir(+b.dataset.i); });
  $("#m-mondes .on")?.scrollIntoView({ inline: "center", block: "nearest" });
  const sec = SECS[MW], lots = sec.tabs.flatMap(t => t.lots), f = lots.filter(l => S.faits[l.id]).length;
  $("#m-nom").textContent = sec.name; $("#m-barre").style.width = (f * 100 / lots.length) + "%"; $("#m-cpt").textContent = `${f} / ${lots.length} series`;
  const t = cour && SECS[cour.sec].tabs.find(x => x.lots.includes(cour));
  $("#m-carte").innerHTML = cour ? `<span class="ic">${SVG.play}</span><div><small>${esc(SECS[cour.sec].name)} · Tema: ${esc(t.name)}</small><b>${esc(cour.titre)}${cour.nparts > 1 ? ` · parte ${cour.parte} de ${cour.nparts}` : ""}</b></div>` : "";
}

// ---------- Construire un monde ----------
function mEtat(l, anim){
  const cour = lotCourant();
  if(anim && l === anim) return "cour";
  if(S.faits[l.id]) return "fait";
  if(l === cour && !anim) return "cour";
  return "futur";
}
function mConstruire(si, anim){
  const sec = SECS[si], m = monde(sec), sc = $("#m-scene"), H = sc.clientHeight, VW = $("#m-vue").clientWidth || 390;
  const AMPL = Math.min(28, H * .06), YC = Math.min(H * .74, H - 96 - AMPL);
  // positions : un rond tous les MPAS, un écart en plus quand on change de sous-thème
  const items = [], themes = []; let x = MMARGE + 70, n = 0;   // + 70 : la plaque du premier thème reste visible
  sec.tabs.forEach((t, ti) => {
    if(ti) x += MECART;
    themes.push({ t, ti, x });
    t.lots.forEach(l => { items.push({ l, t, ti, x, y: Math.round(YC + Math.sin(n++ * 1.25) * AMPL) }); x += MPAS; });
  });
  const der = items[items.length - 1], porte = { x: der.x + 150, y: Math.round(YC) + 8 };
  const W = porte.x + Math.max(300, VW * .8), d = decor(m, W, H);
  $("#m-ciel").style.background = `linear-gradient(${m.ciel[0]}, ${m.ciel[1]} 70%)`;
  const tous = [{ x: 0, y: items[0].y + 16 }, ...items, porte, { x: W, y: porte.y }];
  let dd = `M${tous[0].x} ${tous[0].y}`;
  for(let i = 0; i + 1 < tous.length; i++){
    const a = tous[i], b = tous[i + 1], p0 = tous[i - 1] || a, p3 = tous[i + 2] || b;
    dd += ` C${f1(a.x + (b.x - p0.x) / 6)} ${f1(a.y + (b.y - p0.y) / 6)} ${f1(b.x - (p3.x - a.x) / 6)} ${f1(b.y - (p3.y - a.y) / 6)} ${b.x} ${b.y}`;
  }
  let rayures = "";
  for(let y = d.base + 18; y < H; y += 36) rayures += `<rect x="0" y="${y}" width="${W}" height="18" fill="#fff" opacity=".07"/>`;
  // entre deux sous-thèmes : deux bornes de part et d'autre du chemin
  let bornes = "";
  themes.slice(1).forEach(th => {
    const bx = th.x - MECART / 2 - MPAS / 2 + 10, i = items.findIndex(it => it.ti === th.ti), y = (items[i - 1].y + items[i].y) / 2;
    [-30, 30].forEach(dy => { bornes += `<g transform="translate(${f1(bx)} ${f1(y + dy)})"><ellipse cx="2" cy="1" rx="8" ry="2.5" fill="#000" opacity=".12"/><rect x="-5" y="-16" width="10" height="17" rx="2" fill="#2E6B4E"/><circle cy="-17" r="5.5" fill="#2E6B4E"/><rect x="-5" y="-9" width="10" height="2.5" fill="#F2C75C"/><rect x="1" y="-16" width="4" height="17" fill="#000" opacity=".15"/></g>`; });
  });
  let h = `<div class="m-couche" data-p=".3" style="width:${W}px"><svg width="${W}" height="${H}">${d.loin}</svg></div>
    <div class="m-couche" data-p=".6" style="width:${W}px"><svg width="${W}" height="${H}">${d.fond}</svg></div>
    <div class="m-couche" data-p=".85" style="width:${W}px"><svg width="${W}" height="${H}">${DEFS}${d.mil}</svg></div>
    <svg class="m-route" width="${W}" height="${H}"><rect x="0" y="${d.base}" width="${W}" height="${H - d.base}" fill="${m.herbe}"/>
      <rect x="0" y="${d.base}" width="${W}" height="8" fill="#000" opacity=".07"/>${rayures}${d.herbe}
      <path d="${dd}" fill="none" stroke="#000" stroke-width="44" stroke-linecap="round" opacity=".08" transform="translate(0 5)"/>
      <path d="${dd}" fill="none" stroke="${m.bord}" stroke-width="44" stroke-linecap="round"/>
      <path id="m-chemin" d="${dd}" fill="none" stroke="${m.route}" stroke-width="34" stroke-linecap="round"/>
      <path d="${dd}" fill="none" stroke="${m.bord}" stroke-width="20" stroke-dasharray="3 15" opacity=".45"/>
      <path d="${dd}" fill="none" stroke="#fff" stroke-width="5" opacity=".35" transform="translate(0 -9)"/>
      ${bornes}<g>${d.dev}</g></svg>`;
  // plaque de rue au début de chaque sous-thème : « Tema 2 · Salvavidas »
  themes.forEach(th => {
    const it = items.find(i => i.ti === th.ti), fait = th.t.lots.every(l => S.faits[l.id]) && th.t.lots.every(l => l !== anim);
    h += `<div class="m-plaque${fait ? " fait" : ""}" data-ti="${th.ti}" style="left:${it.x - 136}px;top:${it.y - 116}px"><div class="pl"><small>TEMA ${th.ti + 1}</small><b>${esc(th.t.name)}</b>
      <em>${fait ? `${ICO.ok} completo` : `${appris(th.t.mots)} / ${th.t.mots.length} palabras`}</em></div><i></i></div>`;
  });
  items.forEach((it, i) => {
    const st = mEtat(it.l, anim);
    h += `<a class="m-noeud ${st}" data-i="${i}" ${st === "cour" && !anim ? 'href="#serie"' : ""} style="left:${it.x}px;top:${it.y}px" aria-label="${esc(it.l.titre)}">${st === "fait" ? SVG.flor : st === "cour" ? SVG.play : SVG.brote}</a>
      <span class="m-nom ${st}" data-i="${i}" style="left:${it.x}px;top:${it.y + 44}px">${titreLot(it.l)}</span>`;
  });
  const suiv = SECS[si + 1], txt = suiv ? suiv.name.toUpperCase() : "¡FIN!", fs = Math.min(10.5, 150 / Math.max(8, txt.length));
  h += `<div class="m-porte" style="left:${porte.x}px;top:${porte.y - 150}px"><svg width="132" height="160" viewBox="0 0 132 160">
    <ellipse cx="66" cy="156" rx="62" ry="5" fill="#000" opacity=".12"/>
    <path d="M14 156V58a52 52 0 0 1 104 0v98h-24V64a28 28 0 0 0-56 0v92z" fill="#EADCC2"/><path d="M104 156V58a52 52 0 0 0-6-24l-10 6a28 28 0 0 1 6 24v92z" fill="#D8C6A6"/>
    <path d="M14 70h24M94 70h24M14 100h24M94 100h24M14 130h24M94 130h24" stroke="#CDB998" stroke-width="2"/>
    <rect x="8" y="150" width="36" height="8" rx="2" fill="#D8C6A6"/><rect x="88" y="150" width="36" height="8" rx="2" fill="#D8C6A6"/>
    <path d="M14 20h104l-6 14H20z" fill="#6C4FE0"/><path d="M14 20l-8 7 8 7M118 20l8 7-8 7" fill="#5A3FC8"/>
    <text x="66" y="31" text-anchor="middle" font-size="${f1(fs)}" font-weight="800" fill="#fff" font-family="Poppins,sans-serif" letter-spacing=".6">${esc(txt)}</text>
    <rect x="22" y="40" width="8" height="12" rx="2" fill="#FFD66B"/><rect x="102" y="40" width="8" height="12" rx="2" fill="#FFD66B"/></svg></div>`;
  // au-delà de la porte : la brume se lève sur le monde suivant
  const ax = porte.x + Math.max(150, (W - porte.x) * .58), ay = Math.round(H * .4), ms = suiv && monde(suiv);
  h += `<div class="m-brume" style="left:${porte.x - 20}px;width:${W - porte.x + 20}px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.55) 35%,${ms ? ms.ciel[1] : "#FFF8E6"} 85%)"></div>`;
  h += suiv ? `<div class="m-apercu" style="left:${ax}px;top:${ay}px" data-i="${si + 1}"><img src="${suiv.icon}" alt=""><small>Próximo mundo</small><b>${esc(suiv.name)}</b><span>${suiv.tabs.reduce((a, t) => a + t.lots.length, 0)} series · ${suiv.tabs.length} temas</span>
      <span class="g">${secFinie(sec) ? "Toca para entrar" : `${ICO.cadenas}Termina ${esc(sec.name)}`}</span></div>`
    : `<div class="m-apercu fin" style="left:${ax}px;top:${ay}px"><img src="/img/ui/evo-happy.png" alt=""><small>Fin del recorrido</small><b>¡Bravo!</b><span>Ya sabes sobrevivir en Francia</span></div>`;
  h += `<div class="m-ombre" id="m-ombre"></div><div class="m-evo" id="m-evo"><img src="/img/ui/evo.png" alt="Evo"></div><div class="m-reg" id="m-reg">${SVG.regadera}</div>`;
  const mo = $("#m-monde"); mo.style.width = W + "px"; mo.innerHTML = h;
  mo.querySelector(".m-apercu[data-i]")?.addEventListener("click", e => { if(!M_OCC) mVoir(+e.currentTarget.dataset.i); });
  const ch = $("#m-chemin");
  const lAt = px => { let a = 0, b = ch.getTotalLength(); for(let k = 0; k < 30; k++){ const c = (a + b) / 2; ch.getPointAtLength(c).x < px ? a = c : b = c; } return (a + b) / 2; };
  MG = { si, W, H, items, porte, ch, lN: items.map(it => lAt(it.x) - 46), lP: lAt(porte.x) };
  mParallaxe();
}
// afficher un monde, Evo à sa place
function mVoir(si, anim){
  MW = si; mBandeau(); mConstruire(si, anim);
  const cour = lotCourant(), ici = anim || cour;
  const dans = ici && ici.sec === si, i = dans ? MG.items.findIndex(it => it.l === ici) : -1;
  const l = dans ? MG.lN[i] : (!cour && si === SECS.length - 1) ? MG.lP : null;
  $("#m-evo").style.display = $("#m-ombre").style.display = l == null ? "none" : "";
  if(l != null){ const p = mPlacer(l); mCamera(p.x); }
  else mCamera(cour && cour.sec > si ? MG.W : 0);
  mBoutonEvo();
}
function mPlacer(l, saut){
  const p = MG.ch.getPointAtLength(l), e = $("#m-evo"), o = $("#m-ombre");
  e.style.left = p.x + "px"; e.style.top = (p.y - 82 - (saut || 0)) + "px";
  o.style.left = p.x + "px"; o.style.top = (p.y - 8) + "px"; o.style.transform = `scale(${1 - (saut || 0) / 140})`;
  return p;
}
function mCamera(x, doux){ const v = $("#m-vue"); if(!v) return; const c = Math.max(0, Math.min(MG.W - v.clientWidth, x - v.clientWidth * .42)); v.scrollTo({ left: c, behavior: doux ? "smooth" : "auto" }); }
function mParallaxe(){ const v = $("#m-vue"); if(!v) return; const sl = v.scrollLeft; document.querySelectorAll(".m-couche").forEach(c => c.style.transform = `translateX(${sl * (1 - +c.dataset.p)}px)`); }
function mBoutonEvo(){
  const e = $("#m-evo"), v = $("#m-vue"), b = $("#m-aevo"); if(!e || !b) return;
  const x = parseFloat(e.style.left), vu = e.style.display !== "none" && x > v.scrollLeft && x < v.scrollLeft + v.clientWidth;
  b.classList.toggle("on", !vu && !M_OCC && !!lotCourant());
}

// ---------- Les mouvements ----------
const mAttendre = ms => new Promise(r => setTimeout(r, ms));
function mMarcher(l0, l1){
  return new Promise(fin => {
    const e = $("#m-evo"); e.classList.add("marche");
    const dur = Math.max(300, Math.abs(l1 - l0) / 150 * 1000), t0 = performance.now();
    const pas = t => {
      if(!document.body.contains(e)) return fin();
      const u = Math.min(1, (t - t0) / dur), k = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      const p = mPlacer(l0 + (l1 - l0) * k); mCamera(p.x); mParallaxe();
      u < 1 ? requestAnimationFrame(pas) : (e.classList.remove("marche"), fin());
    };
    requestAnimationFrame(pas);
  });
}
function mSauter(l, haut = 34, dur = 420){
  return new Promise(fin => { const t0 = performance.now();
    const pas = t => { if(!$("#m-evo")) return fin(); const u = Math.min(1, (t - t0) / dur); mPlacer(l, Math.sin(u * Math.PI) * haut); u < 1 ? requestAnimationFrame(pas) : fin(); };
    requestAnimationFrame(pas); });
}
function mEtincelles(x, y, n = 10){
  for(let i = 0; i < n; i++){ const s = document.createElement("span"); s.className = "m-etinc"; const a = i / n * Math.PI * 2;
    s.style.left = x + "px"; s.style.top = y + "px"; s.style.setProperty("--dx", Math.cos(a) * 44 + "px"); s.style.setProperty("--dy", Math.sin(a) * 44 + "px");
    $("#m-monde").appendChild(s); setTimeout(() => s.remove(), 800); }
}
async function mArroser(i){
  const it = MG.items[i], r = $("#m-reg"), n = $(`.m-noeud[data-i="${i}"]`);
  r.style.left = (it.x + 4) + "px"; r.style.top = (it.y - 92) + "px"; r.classList.add("on");
  await mAttendre(350); r.classList.add("verse");
  for(let k = 0; k < 14; k++){ const g = document.createElement("span"); g.className = "m-goutte"; g.innerHTML = SVG.drop;
    g.style.left = (it.x - 4) + "px"; g.style.top = (it.y - 40) + "px"; g.style.setProperty("--dx", (-30 + Math.random() * 26) + "px"); g.style.animationDelay = (k * 70) + "ms";
    $("#m-monde").appendChild(g); setTimeout(() => g.remove(), 1100 + k * 70); }
  await mAttendre(1300);
  n.className = "m-noeud fait fleurit"; n.innerHTML = SVG.flor; n.removeAttribute("href"); $(`.m-nom[data-i="${i}"]`).className = "m-nom fait"; mEtincelles(it.x, it.y);
  Lab.ding?.();
  r.classList.remove("verse"); await mAttendre(300); r.classList.remove("on");
}
// bannière « Nuevo tema » quand Evo entre dans un autre sous-thème
async function mBanniere(t, ti){
  const b = $("#m-ban"); if(!b) return;
  b.innerHTML = `<img src="${SECS[MW].icon}" alt=""><span><small>Nuevo tema · ${ti + 1} de ${SECS[MW].tabs.length}</small><b>${esc(t.name)}</b></span>`;
  b.classList.add("on"); await mAttendre(2200); b.classList.remove("on");
}
async function mFinSerie(lAnim){
  if(!$("#m-evo")) return;
  M_OCC = true; mBoutonEvo();
  const i = MG.items.findIndex(it => it.l === lAnim), cour = lotCourant();
  mCamera(MG.items[i].x, true); await mAttendre(500);
  await mArroser(i);
  const pl = $(`.m-plaque[data-ti="${MG.items[i].ti}"]`), t = MG.items[i].t;
  if(pl && t.lots.every(l => S.faits[l.id])){ pl.classList.add("fait", "fleurit"); pl.querySelector("em").innerHTML = `${ICO.ok} completo`; }
  $("#m-evo img").src = "/img/ui/evo-happy.png";
  await mSauter(MG.lN[i], 40);
  const j = cour ? MG.items.findIndex(it => it.l === cour) : -1;
  if(j > i){
    if(MG.items[j].ti !== MG.items[i].ti){ await mMarcher(MG.lN[i], MG.lN[j] - 140); mBanniere(MG.items[j].t, MG.items[j].ti); await mMarcher(MG.lN[j] - 140, MG.lN[j]); }
    else await mMarcher(MG.lN[i], MG.lN[j]);
    mOuvrir(j); await mSauter(MG.lN[j], 26, 360);
  } else {
    // fin du monde : Evo passe sous l'arche, rideau, il entre dans le monde suivant
    await mMarcher(MG.lN[i], MG.lP); await mSauter(MG.lP, 30);
    if(cour){
      const s = SECS[cour.sec], rd = $("#m-rideau");
      rd.innerHTML = `<div><img src="${s.icon}" alt=""><small>Mundo ${cour.sec + 1}</small><b>${esc(s.name)}</b><p>${s.tabs.length} temas · ¡Vamos, Evo!</p></div>`;
      rd.classList.add("on"); Lab.ding?.(); await mAttendre(1600);
      if(!$("#m-evo")) return;
      MW = cour.sec; mBandeau(); mConstruire(cour.sec, null);
      const k = MG.items.findIndex(it => it.l === cour);
      $(`.m-noeud[data-i="${k}"]`).className = "m-noeud futur"; $(`.m-noeud[data-i="${k}"]`).innerHTML = SVG.brote;
      mPlacer(0); mCamera(0);
      rd.classList.remove("on"); await mAttendre(450);
      $("#m-evo img").src = "/img/ui/evo.png";
      mBanniere(MG.items[k].t, MG.items[k].ti);
      await mMarcher(0, MG.lN[k]); mOuvrir(k); await mSauter(MG.lN[k], 26, 360);
    }
  }
  const e = $("#m-evo img"); if(e) e.src = "/img/ui/evo.png";
  M_OCC = false; mBoutonEvo();
}
function mOuvrir(j){
  const n = $(`.m-noeud[data-i="${j}"]`); if(!n) return;
  n.className = "m-noeud cour allume"; n.innerHTML = SVG.play; n.setAttribute("href", "#serie"); $(`.m-nom[data-i="${j}"]`).className = "m-nom";
}
