// Dessins du jeu Penaltis : gants de gardien, ballon (flat design)
const Foot = (() => {
  // un gant : la main (doigts arrondis), le pouce, la manchette à scratch ; cote = 1 (droite) ou -1 (gauche)
  function gant(c, cote = 1, taille = 44){
    const { main, fonce, band } = c, L = `stroke="${fonce}" stroke-width="2.4" stroke-linejoin="round"`;
    const doigt = (x, y, h) => `<rect x="${x}" y="${y}" width="8.6" height="${h}" rx="4.3" fill="${main}" ${L}/>`;
    return `<svg viewBox="0 0 48 60" width="${taille}" height="${taille * 60 / 48}" style="transform:scaleX(${cote})" aria-hidden="true">
      ${doigt(13, 6, 22)}${doigt(21.5, 2, 26)}${doigt(30, 3, 25)}${doigt(38.4, 8, 20)}
      <path d="M12 30 C4 28 1 18 6 15 C10 13 13 18 15 22 Z" fill="${main}" ${L}/>
      <rect x="12" y="18" width="35" height="22" rx="7" fill="${main}" ${L}/>
      <rect x="13.5" y="27" width="32" height="6" rx="3" fill="${band}" opacity=".95"/>
      <rect x="12" y="38" width="35" height="18" rx="6" fill="${fonce}"/>
      <rect x="16" y="43" width="27" height="5" rx="2.5" fill="${band}"/>
    </svg>`;
  }
  const EVO = { main: "#B8F05A", fonce: "#2C2740", band: "#FFFFFF" };   // gants fluo de gardien
  const YO = { main: "#8C74F0", fonce: "#3A2A8C", band: "#FFC93C" };
  // ballon classique : pentagone central noir, morceaux de pentagones sur les bords, coutures
  const BALLON = (() => {
    const pt = (r, a) => [20 + r * Math.cos(a), 20 + r * Math.sin(a)];
    const pent = (cx, cy, r, rot) => Array.from({ length: 5 }, (_, k) => { const a = rot + k * 2 * Math.PI / 5; return (cx + r * Math.cos(a)).toFixed(2) + "," + (cy + r * Math.sin(a)).toFixed(2); }).join(" ");
    const haut = -Math.PI / 2, centre = pent(20, 20, 6.2, haut);
    let bords = "", lignes = "";
    for(let k = 0; k < 5; k++){
      const a = haut + k * 2 * Math.PI / 5, v = pt(6.2, a), e = pt(13.5, a), [ex, ey] = pt(18.2, a);
      bords += `<polygon points="${pent(ex, ey, 5.6, a + Math.PI)}" fill="#2C2740"/>`;
      lignes += `<path d="M${v[0].toFixed(2)} ${v[1].toFixed(2)}L${e[0].toFixed(2)} ${e[1].toFixed(2)}" stroke="#2C2740" stroke-width="1.6"/>`;
    }
    return `<svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden="true"><defs><clipPath id="bal"><circle cx="20" cy="20" r="17.6"/></clipPath></defs>
      <circle cx="20" cy="20" r="18" fill="#fff"/><g clip-path="url(#bal)">${bords}${lignes}<polygon points="${centre}" fill="#2C2740"/></g>
      <circle cx="20" cy="20" r="18" fill="none" stroke="#2C2740" stroke-width="2.2"/><ellipse cx="13" cy="11" rx="4" ry="2.4" fill="#fff" opacity=".5" transform="rotate(-30 13 11)"/></svg>`;
  })();
  // Mon gardien (inspiré du modèle envoyé par Julien) : maillot bleu à col en V jaune, mains gantées levées, l'air concentré
  const GARDIEN_YO = (taille = 120) => {
    const peau = "#F6C9A0", ombre = "#E3A57A", gant = "#FFD66B", gantF = "#F5B547", maillot = "#3E9BD6", maillotF = "#2E86C1";
    const main = (x, sens) => `<g transform="translate(${x} 58) scale(${sens} 1)">
        <rect x="-15" y="-4" width="30" height="36" rx="11" fill="${gant}"/>
        <rect x="-15" y="-4" width="9" height="36" rx="4.5" fill="${gantF}" opacity=".55"/>
        <path d="M-7 -2v16M0 -3v17M7 -2v16" stroke="${gantF}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M14 18 C22 14 26 18 24 22 L16 30" fill="${gant}" stroke="${gant}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="-13" y="28" width="26" height="9" rx="3" fill="${gantF}"/></g>`;
    return `<svg viewBox="0 0 120 112" width="${taille}" height="${taille * 112 / 120}" aria-hidden="true">
      <path d="M14 112 C14 84 34 74 60 74 C86 74 106 84 106 112Z" fill="${maillot}"/>
      <path d="M14 112 C14 92 22 82 34 78 L40 112Z" fill="${maillotF}"/>
      <path d="M50 62h20v14c-3 4-17 4-20 0z" fill="${ombre}"/>
      <path d="M44 75 L60 92 L76 75 C70 73 50 73 44 75Z" fill="#FFD66B"/>
      <path d="M49 76 L60 87 L71 76Z" fill="${peau}"/>
      <ellipse cx="38" cy="42" rx="5" ry="7" fill="${ombre}"/><ellipse cx="82" cy="42" rx="5" ry="7" fill="${ombre}"/>
      <rect x="39" y="14" width="42" height="54" rx="20" fill="${peau}"/>
      <path d="M38 34 C36 16 46 8 60 8 C74 8 84 15 82 32 C78 24 72 21 66 22 L64 15 C58 22 48 24 38 34Z" fill="#4A3426"/>
      <path d="M48 36l8 2M72 36l-8 2" stroke="#8A5434" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="47" y="41" width="8" height="5" rx="2.5" fill="#2C2740"/><rect x="65" y="41" width="8" height="5" rx="2.5" fill="#2C2740"/>
      <path d="M53 56h14" stroke="#B5654A" stroke-width="3.4" stroke-linecap="round"/>
      ${main(24, 1)}${main(96, -1)}
    </svg>`;
  };
  return { gant, EVO, YO, BALLON, GARDIEN_YO };
})();
