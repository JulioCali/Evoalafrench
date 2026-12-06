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
  // Mon gardien en pied (flat design adulte, 7 déc. : l'ancien buste faisait trop enfantin) : pose « prêt » et pose « plongeon »
  const GK = (() => {
  const C = { peau: "#E2A97E", peauF: "#C98B62", chev: "#2E2433", maillot: "#6C4FE0", maillotF: "#4E35C2", col: "#C4BAF4",
              short: "#2C2740", chaus: "#6C4FE0", chausF: "#4E35C2", crampon: "#1E1A2B", gant: "#FFC93C", gantF: "#E8A91F" };
  const membre = (d, coul, w) => `<path d="${d}" fill="none" stroke="${coul}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const gant = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-6.5" y="-8" width="13" height="15" rx="5.5" fill="${C.gant}"/><rect x="-6.5" y="3" width="13" height="5" rx="2" fill="${C.gantF}"/><rect x="5" y="-4" width="5" height="8" rx="2.5" fill="${C.gant}" transform="rotate(25 7 0)"/></g>`;
  // Prêt : de face, jambes fléchies et écartées, bras ouverts, gants à hauteur des épaules
  const pret = (h = 130) => `<svg viewBox="0 0 120 160" height="${h}" width="${h * 120 / 160}" aria-hidden="true">
    ${membre("M52 104 L40 126 L42 143", C.peau, 10)}${membre("M68 104 L80 126 L78 143", C.peau, 10)}
    ${membre("M40 128 L42 143", C.chaus, 10.5)}${membre("M80 128 L78 143", C.chaus, 10.5)}
    <path d="M36 142 h11 a3 3 0 0 1 3 3 v4 a2 2 0 0 1 -2 2 h-18 a2 2 0 0 1 -2 -2 v-1 a5 5 0 0 1 5 -5 h3z" fill="${C.crampon}"/><path d="M73 142 h11 h3 a5 5 0 0 1 5 5 v1 a2 2 0 0 1 -2 2 h-18 a2 2 0 0 1 -2 -2 v-4 a3 3 0 0 1 3 -3z" fill="${C.crampon}"/>
    <path d="M44 90 h32 l5 22 h-17 l-4-8 l-4 8 h-17z" fill="${C.short}"/>
    ${membre("M44 48 L28 62 L20 46", C.maillotF, 9.5)}${membre("M76 48 L92 62 L100 46", C.maillotF, 9.5)}
    ${gant(19, 40, -15)}${gant(101, 40, 15)}
    <path d="M42 44 C46 40 74 40 78 44 L76 92 C70 95 50 95 44 92 Z" fill="${C.maillot}"/>
    <path d="M42 44 C44 42 47 41 50 40 L48 92 C46 92 45 92 44 92 Z" fill="${C.maillotF}" opacity=".6"/>
    <path d="M53 40 L60 48 L67 40" fill="none" stroke="${C.col}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="55" y="31" width="10" height="10" rx="3" fill="${C.peauF}"/>
    <ellipse cx="60" cy="22" rx="10.5" ry="12" fill="${C.peau}"/>
    <path d="M49.5 21 C48 10 55 7 61 7 C68 7 72 12 70.5 21 C68 15 63 13 57 14 C54 15 51 17 49.5 21Z" fill="${C.chev}"/>
  </svg>`;
  // Plongeon : vers la droite, corps tendu, bras devant vers le ballon, jambes derrière
  const plonge = (h = 110) => `<svg viewBox="0 0 200 110" height="${h}" width="${h * 200 / 110}" aria-hidden="true">
    ${membre("M74 64 L46 66 L20 74", C.peau, 10)}${membre("M76 70 L52 82 L36 98", C.peau, 10)}
    ${membre("M44 66 L22 73", C.chaus, 10.5)}${membre("M52 82 L38 96", C.chaus, 10.5)}
    <path d="M10 70 l10 -2 l3 9 l-12 3 a3 3 0 0 1 -3 -3z" fill="${C.crampon}"/><path d="M28 98 l8 -7 l7 7 l-9 7 a3 3 0 0 1 -4 -1z" fill="${C.crampon}"/>
    <path d="M70 58 l20 -4 l6 20 l-22 6 l-8 -10z" fill="${C.short}"/>
    ${membre("M118 46 L146 34 L170 22", C.maillotF, 9.5)}${membre("M120 54 L150 50 L174 40", C.maillotF, 9.5)}
    ${gant(173, 20, 62)}${gant(177, 38, 70)}
    ${membre("M92 62 L119 48", C.maillot, 27)}
    <rect x="124" y="35" width="10" height="9" rx="3" fill="${C.peauF}" transform="rotate(-20 129 40)"/>
    <ellipse cx="139" cy="30" rx="11" ry="10" fill="${C.peau}" transform="rotate(-20 139 30)"/>
    <path d="M129 32 C126 22 133 17 140 17 C147 17 151 22 150 27 C145 24 140 24 135 26 C132 27 130 29 129 32Z" fill="${C.chev}"/>
  </svg>`;
  return { pret, plonge };
  })();
  return { gant, EVO, YO, BALLON, GK };
})();
