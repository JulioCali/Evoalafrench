// Aperçus des activités : un mini schéma de l'écran de chaque activité, dessiné en SVG (pas d'image à maintenir).
// Apercu(nom) renvoie le SVG ; le nom vient du champ « apercu » de chaque activité dans acts.js.
const Apercu = (() => {
  const V = "#6C4FE0", L = "#EDE9FF", M = "#C4BAF4", G = "#D9D6E3", W = "#fff", OK = "#3DBE7E", OKF = "#E6F6EE", R = "#E5484D", RF = "#FDECEF", T = "#B9B4C9";
  const r = (x, y, w, h, f, rx = 4, s = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${s}/>`;
  const c = (x, y, rr, f) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${f}"/>`;
  const ligne = (x, y, w, f = T, h = 4) => r(x, y, w, h, f, h / 2);
  const carte = (x, y, w, h, f = W, b = "#E6E2F0") => r(x, y, w, h, f, 6, `stroke="${b}" stroke-width="1.2"`);
  // petit haut-parleur
  const hp = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 -3h3l4-3.5v13L-2 3h-3z" fill="${V}"/><path d="M4.5 -3.5a5 5 0 0 1 0 7" stroke="${V}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
  // petite image (paysage stylisé)
  const img = (x, y, w, h) => r(x, y, w, h, "#FFF4E2", 5) + c(x + w * .3, y + h * .35, Math.min(w, h) * .12, "#F5B946") + `<path d="M${x + w * .1} ${y + h * .85}L${x + w * .45} ${y + h * .45}L${x + w * .65} ${y + h * .65}L${x + w * .75} ${y + h * .55}L${x + w * .9} ${y + h * .85}Z" fill="#9C8FE0"/>`;
  const S = {
    memory: () => {
      let s = "";
      [[0, 0, 1], [1, 0, 0], [2, 0, 2], [0, 1, 0], [1, 1, 1], [2, 1, 0]].forEach(([i, j, t]) => {
        const x = 14 + i * 32, y = 12 + j * 34;
        s += t === 0 ? r(x, y, 28, 30, V, 5) + c(x + 14, y + 15, 4, M) : carte(x, y, 28, 30, t === 1 ? OKF : W, t === 1 ? OK : "#E6E2F0") + ligne(x + 6, y + 13, 16, t === 1 ? OK : T);
      });
      return s;
    },
    escucha: () => c(60, 18, 11, M) + hp(60, 18) + [0, 1, 2, 3].map(i => carte(18, 36 + i * 12.5, 84, 10, i === 1 ? OKF : W, i === 1 ? OK : "#E6E2F0") + ligne(26, 39 + i * 12.5, i % 2 ? 40 : 52, i === 1 ? OK : T)).join(""),
    asocia: () => {
      const col = ["#F5B946", "#3E9BD6", "#D9659B"];
      let s = "";
      [0, 1, 2, 3].forEach(i => {
        const y = 12 + i * 17, f = i < 3 ? col[i] : null;
        s += carte(14, y, 38, 13, f ? f + "33" : W, f || "#E6E2F0") + ligne(21, y + 4.5, 22, f || T);
        const j = [2, 0, 3, 1][i], yy = 12 + j * 17, ff = j < 3 ? col[j] : null;
        s += carte(68, yy, 38, 13, ff ? ff + "33" : W, ff || "#E6E2F0") + ligne(75, yy + 4.5, 20, ff || T);
      });
      return s;
    },
    audios: () => img(46, 8, 28, 22) + ligne(36, 35, 48, "#3B3550", 5) + [0, 1, 2].map(i => { const x = 30 + i * 30; return c(x, 58, 9, M) + hp(x, 58, .8) + c(x, 77, 4.5, i === 1 ? V : W) + `<circle cx="${x}" cy="77" r="4.5" fill="none" stroke="${i === 1 ? V : G}" stroke-width="1.4"/>`; }).join(""),
    // la carte qui se remplit en haut, une piste avec un petit personnage qui saute sous un cube « ? »
    saltador: () => carte(32, 4, 56, 44) + ligne(42, 10, 36, "#3B3550", 5) + img(50, 17, 20, 14) + `<rect x="44" y="36" width="32" height="5" rx="2.5" fill="none" stroke="${M}" stroke-width="1.2" stroke-dasharray="2 2"/>`
      + r(20, 52, 80, 34, L, 6) + r(20, 80, 80, 6, V, 0) + r(62, 56, 12, 12, V, 2) + `<text x="68" y="65.5" text-anchor="middle" font-size="9" font-weight="700" fill="#FFC93C" font-family="Poppins, sans-serif">?</text>`
      + c(48, 72, 6, "#F5A35C") + `<path d="M48 66c1-3 3-4 5-4" stroke="#3DBE7E" stroke-width="2" fill="none" stroke-linecap="round"/>` + `<path d="M48 80v-2M40 74l2 1M56 74l-2 1" stroke="${T}" stroke-width="1" stroke-linecap="round"/>`,
    // une carte avec des bulles de couleur (une par syllabe), la 2e plus grosse, la 1re déjà éclatée en syllabe
    burbujas: () => carte(22, 10, 76, 70) + img(48, 16, 24, 18) + ligne(40, 40, 40, "#3B3550", 5)
      + ligne(30, 56, 14, "#5B5670", 4) + c(58, 57, 9, "#3E9BD6") + c(80, 57, 6.5, "#D9659B") + c(55, 54, 2.2, W) + c(78, 55, 1.6, W) + ligne(44, 70, 32, T),
    // un mur de briques de couleur avec un trou qui laisse voir la carte, un petit personnage dessous qui tire
    ladrillos: () => [0, 1, 2, 3, 4, 5].map(rg => [0, 1, 2, 3].map(co => { const x = 24 + co * 18 + (rg % 2 ? 9 : 0), y = 8 + rg * 9;
        return (rg >= 2 && rg <= 4 && co >= 1 && co <= 2) || x > 92 ? "" : r(x, y, 17, 8, ["#7B66D9", "#3E9BD6", "#D9659B", "#E0962A", "#3DBE7E", "#9C8AF0"][rg], 1); }).join("")).join("")
      + ligne(46, 30, 28, "#3B3550", 4) + ligne(50, 40, 20, T) + r(58, 66, 3, 6, "#FFC93C", 1.5) + c(60, 80, 6, "#F5A35C") + `<path d="M60 74c1-3 3-4 5-4" stroke="#3DBE7E" stroke-width="2" fill="none" stroke-linecap="round"/>` + ligne(34, 88, 52, L, 3),
    // un mur de briques avec un grand trou rond, un lance-pierre dessous avec un petit personnage
    tirachinas: () => [0, 1, 2, 3, 4, 5].map(rg => [0, 1, 2, 3].map(co => { const x = 24 + co * 18 + (rg % 2 ? 9 : 0), y = 6 + rg * 9, d = Math.hypot(x + 8 - 62, y + 4 - 26);
        return d < 17 || x > 92 ? "" : r(x, y, 17, 8, ["#7B66D9", "#3E9BD6", "#D9659B", "#E0962A", "#3DBE7E", "#9C8AF0"][rg], 1); }).join("")).join("")
      + `<path d="M56 92V80l-6-10M64 92V80l6-10" stroke="#8A5A3C" stroke-width="3.5" fill="none" stroke-linecap="round"/>` + c(60, 72, 5.5, "#F5A35C") + `<path d="M50 70l10 4 10-4" stroke="${V}" stroke-width="1.5" fill="none"/>`,
    // une carte avec une image et un mot à trou, 3 tuiles de lettres dessous (la bonne en violet)
    completa: () => carte(24, 6, 72, 60) + img(48, 12, 24, 20) + ligne(36, 40, 48, T, 3) + ligne(30, 52, 22, "#3B3550", 5) + r(54, 49, 8, 2.5, V, 1) + ligne(64, 52, 26, "#3B3550", 5)
      + r(28, 74, 16, 16, W, 4) + r(52, 74, 16, 16, "#ECE8FC", 4) + r(76, 74, 16, 16, W, 4),
    // une carte avec un mot à deux cases (la 1re remplie en violet), 2 tuiles de syllabes mélangées dessous
    ordena: () => carte(24, 6, 72, 60) + img(48, 12, 24, 20) + ligne(36, 40, 48, T, 3) + ligne(30, 53, 14, "#3B3550", 5) + ligne(47, 53, 12, V, 5) + r(62, 55, 14, 2.5, V, 1)
      + r(30, 74, 26, 15, W, 4) + ligne(36, 82, 14, "#3B3550", 4) + r(62, 74, 22, 15, W, 4) + ligne(67, 82, 12, "#3B3550", 4),
    // une carte (image + traduction) et deux étiquettes de mots dessous, la bonne en violet
    cual: () => carte(24, 6, 72, 46) + img(48, 12, 24, 20) + ligne(36, 42, 48, T, 3)
      + r(22, 58, 76, 14, "#ECE8FC", 4) + ligne(38, 65, 44, V, 4) + r(22, 77, 76, 14, W, 4) + ligne(34, 84, 52, "#3B3550", 4),
    // une carte avec un emplacement en pointillés, une étiquette qui monte vers lui (flèche), une autre en dessous
    arrastra: () => carte(24, 4, 72, 52) + img(48, 9, 24, 18) + ligne(38, 33, 44, T, 3) + `<rect x="30" y="40" width="60" height="11" rx="4" fill="none" stroke="#C4BAF4" stroke-width="1.5" stroke-dasharray="3 2"/>`
      + r(26, 62, 68, 13, "#ECE8FC", 4) + ligne(40, 68.5, 40, V, 4) + `<path d="M60 60v-6m-3 3l3-3 3 3" stroke="${V}" stroke-width="1.5" fill="none" stroke-linecap="round"/>` + r(26, 80, 68, 13, W, 4) + ligne(38, 86.5, 44, "#3B3550", 4),
    // une carte avec un mot à 4 cases (2 remplies), 4 petites tuiles de lettres dessous
    letras: () => carte(24, 6, 72, 60) + img(48, 12, 24, 20) + ligne(36, 40, 48, T, 3) + [0, 1, 2, 3].map(i => r(37 + i * 12, 54, 9, 2.5, i < 2 ? V : "#C4BAF4", 1)).join("") + ligne(38, 50, 7, V, 4) + ligne(50, 50, 7, V, 4)
      + [0, 1, 2, 3].map(i => r(25 + i * 18, 74, 14, 14, i === 1 ? "#ECE8FC" : W, 3.5)).join(""),
    // une carte en haut, une zone lavande dessous où deux étiquettes tombent (flèches vers le bas)
    atrapa: () => carte(24, 4, 72, 40) + img(50, 8, 20, 16) + ligne(40, 30, 40, T, 3) + r(32, 35, 56, 6, "none", 3)
      + r(22, 50, 76, 44, "#EDE9FB", 6) + r(28, 56, 28, 11, W, 3) + ligne(33, 61.5, 18, "#3B3550", 3.5) + r(64, 70, 28, 11, W, 3) + ligne(69, 75.5, 18, V, 3.5)
      + `<path d="M42 72v8m-3-3l3 3 3-3M78 85v6m-3-3l3 3 3-3" stroke="#B3AACB" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
    // une carte avec le mot, une traduction proposée en pointillés, deux boutons Sí (vert) / No (rose)
    correcta: () => hp(60, 12, 1) + ligne(30, 24, 60, "#3B3550", 5) + r(36, 40, 48, 20, "#EEEAFB", 6) + carte(28, 34, 64, 22) + ligne(40, 44, 40)
      + r(22, 68, 36, 13, RF, 6.5) + r(62, 68, 36, 13, OKF, 6.5),
    correcta2: () => c(60, 16, 10, L) + hp(60, 16, 1.1) + r(36, 40, 48, 20, "#EEEAFB", 6) + carte(28, 34, 64, 22) + ligne(40, 44, 40)
      + r(22, 68, 36, 13, RF, 6.5) + r(62, 68, 36, 13, OKF, 6.5),
    quien: () => carte(26, 6, 68, 30) + hp(60, 15, .9) + ligne(36, 26, 48, "#3B3550", 4) + carte(16, 46, 40, 38) + c(36, 61, 9, "#E4F2FB") + ligne(26, 75, 20) + carte(64, 46, 40, 38) + c(84, 61, 9, "#FBE6F0") + ligne(74, 75, 20),
    quien2: () => carte(26, 6, 68, 30) + c(60, 21, 10, L) + hp(60, 21, 1.1) + carte(16, 46, 40, 38) + c(36, 61, 9, "#E4F2FB") + ligne(26, 75, 20) + carte(64, 46, 40, 38) + c(84, 61, 9, "#FBE6F0") + ligne(74, 75, 20),
    raya: () => { let g = r(24, 4, 72, 72, M, 8); for(let i = 0; i < 9; i++){ const x = 28 + (i % 3) * 22.7, y = 8 + Math.floor(i / 3) * 22.7, q = [0, 4, 8].includes(i) ? 1 : [2, 6].includes(i) ? 2 : 0;
        g += r(x, y, 19.5, 19.5, q === 1 ? L : q === 2 ? RF : W, 4) + (q === 1 ? `<path d="M${x + 6} ${y + 6}l7.5 7.5M${x + 13.5} ${y + 6}l-7.5 7.5" stroke="${V}" stroke-width="2.4" stroke-linecap="round"/>` : q === 2 ? `<circle cx="${x + 9.75}" cy="${y + 9.75}" r="5" fill="none" stroke="#D9659B" stroke-width="2.2"/>` : ligne(x + 4, y + 8, 11.5)); }
      return g + c(100, 80, 7, V); },
    raya2: () => S.raya(),
    piedra: () => carte(14, 6, 38, 34) + carte(68, 6, 38, 34) + c(33, 23, 9, "#F9CFA6") + c(87, 23, 9, "#F9CFA6") + ligne(54, 22, 12, "#B3AACB", 3)
      + [8, 46, 84].map(x => carte(x, 50, 30, 30) + c(x + 15, 60, 6, "#F9CFA6") + ligne(x + 6, 72, 18)).join("") + c(100, 92, 0, V),
    piedra2: () => S.piedra(),
    penaltis: () => r(0, 0, 120, 92, "#C7EDD2", 0) + r(0, 0, 120, 44, "#EEF0FF", 0) + `<path d="M12 50V8h96v42" fill="rgba(255,255,255,.6)" stroke="#fff" stroke-width="4"/>`
      + ligne(18, 16, 22) + ligne(50, 16, 22) + ligne(82, 16, 22) + c(60, 40, 9, "#F6C9A0") + r(45, 30, 8, 9, "#B8F05A", 3) + r(67, 30, 8, 9, "#B8F05A", 3)
      + `<circle cx="60" cy="78" r="6" fill="#fff" stroke="#2C2740" stroke-width="1.6"/>`,
    penaltis2: () => S.penaltis(),
    topos: () => r(0, 0, 120, 92, "#C7EDD2", 0) + [[20, 34], [60, 34], [100, 34], [20, 76], [60, 76], [100, 76]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="5" fill="#3B2A22"/>` + (i === 1 || i === 5 ? `<path d="M${x - 9} ${y} C${x - 9} ${y - 18} ${x + 9} ${y - 18} ${x + 9} ${y}Z" fill="#7A6458"/><circle cx="${x}" cy="${y - 8}" r="2.2" fill="#E98AA8"/>` + r(x - 14, y - 30, 28, 8, W, 3) : "")).join(""),
    topos2: () => S.topos(),
    caracoles: () => carte(14, 4, 92, 18) + ligne(30, 13, 60, "#3B3550", 4) + r(6, 28, 108, 26, "#E9DCC6", 6) + r(6, 60, 108, 26, "#E9DCC6", 6) + r(104, 28, 6, 58, "#2C2740", 1)
      + c(40, 40, 8, "#F4A259") + r(30, 46, 26, 5, "#F3D9B1", 2.5) + c(66, 72, 8, "#7B61E8") + r(56, 78, 26, 5, "#F3D9B1", 2.5),
    caracoles2: () => S.caracoles(),
    conecta: () => { let g = [0, 1, 2, 3, 4, 5].map(i => r(10 + i * 17, 4, 15, 9, W, 3)).join("") + r(8, 16, 104, 72, "#534AB7", 8);
      const J = { "4-1": "#FFC93C", "4-2": "#E8709F", "4-3": "#FFC93C", "3-2": "#FFC93C", "3-3": "#E8709F", "2-3": "#FFC93C", "4-4": "#E8709F" };
      for(let y = 0; y < 5; y++) for(let x = 0; x < 6; x++) g += c(17.5 + x * 17, 23 + y * 13.6, 5.6, J[y + "-" + x] || "#F6F3FF"); return g; },
    conecta2: () => S.conecta(),
    traduccion: () => carte(24, 4, 72, 46) + img(48, 9, 24, 18) + ligne(34, 38, 52, "#3B3550", 5)
      + `<rect x="24" y="56" width="72" height="13" rx="4" fill="#fff" stroke="#C4BAF4" stroke-width="1.5" stroke-dasharray="3 2"/>` + ligne(38, 62.5, 44, T, 3.5)
      + r(24, 76, 34, 14, "#E8F6EC", 4) + r(62, 76, 34, 14, "#FBE6F0", 4) + ligne(36, 83, 10, "#2F8A4A", 4) + ligne(74, 83, 10, "#C24D82", 4),
    // une carte qui sort par le haut d'une imprimante violette, manivelle jaune sur le côté
    manivela: () => r(32, 10, 44, 50, W, 5) + img(42, 15, 24, 16) + ligne(38, 38, 32, "#3B3550", 4) + ligne(42, 46, 24, T, 3)
      + r(22, 58, 66, 26, V, 7) + r(26, 60, 58, 3.5, "#3A2894", 1.5) + ligne(32, 72, 30, "#8A73EA", 4)
      + c(94, 70, 11, "#E4DEFA") + `<path d="M94 70l5-8" stroke="#4A33B0" stroke-width="3" stroke-linecap="round"/>` + c(99, 62, 3.8, "#FFC93C") + c(94, 70, 2.6, "#4A33B0"),
    // 3 gobelets rouges sur une table, celui du milieu soulevé sur la carte retournée « ? »
    vasos: () => r(20, 74, 80, 4, L, 2) + `<rect x="54" y="52" width="12" height="16" rx="2" fill="${V}"/><text x="60" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#FFC93C" font-family="Poppins, sans-serif">?</text>`
      + [[33, 52], [60, 20], [87, 52]].map(([x, y]) => `<path d="M${x - 11} ${y}h22l-3 22h-16z" fill="#E5484D"/><rect x="${x - 12.5}" y="${y - 2}" width="25" height="4" rx="2" fill="#C4313A"/>`).join(""),
    // un sachet violet, la bande du haut à moitié déchirée qui se soulève, la ligne de découpe en pointillés, un doigt
    paquete: () => `<rect x="34" y="24" width="52" height="58" rx="5" fill="${V}"/><path d="M38 24l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2" fill="none"/>`
      + c(60, 54, 12, W) + `<text x="60" y="59" text-anchor="middle" font-size="15" font-weight="700" fill="${V}" font-family="Poppins, sans-serif">?</text>`
      + `<path d="M34 24h22v-10l-22 4z" fill="#9C8AF0" transform="rotate(-8 56 24)"/>` + r(58, 14, 28, 10, V, 2)
      + `<line x1="37" y1="24" x2="83" y2="24" stroke="${W}" stroke-width="1.4" stroke-dasharray="3 2"/>` + c(80, 30, 4, W) + c(80, 30, 2.2, "#C4BAF4"),
    // le mot en haut, un cadre de 4 cases dont 2 remplies, 2 morceaux penchés dans le bac
    puzzle: () => carte(32, 4, 56, 58) + ligne(42, 10, 36, "#3B3550", 5)
      + `<rect x="46" y="20" width="13" height="13" rx="2" fill="#FFF4E2"/><rect x="61" y="35" width="13" height="13" rx="2" fill="#FFF4E2"/>` + c(53, 27, 3.5, "#F5B946") + `<path d="M61 47l6-8 7 8z" fill="#9C8FE0"/>`
      + `<rect x="61" y="20" width="13" height="13" rx="2" fill="none" stroke="${M}" stroke-width="1.2" stroke-dasharray="2 2"/><rect x="46" y="35" width="13" height="13" rx="2" fill="none" stroke="${M}" stroke-width="1.2" stroke-dasharray="2 2"/>`
      + r(34, 68, 52, 18, L, 5) + `<g transform="rotate(-8 50 77)">${r(43, 70, 13, 13, "#FFF4E2", 2)}</g><g transform="rotate(7 70 77)">${r(64, 70, 13, 13, "#FFF4E2", 2)}<path d="M64 83l6-7 7 7z" fill="#9C8FE0"/></g>`,
    // le mot en haut, une loupe ronde avec une image floue très agrandie, 4 points dont 2 remplis
    zoom: () => carte(30, 4, 60, 82) + ligne(42, 11, 36, "#3B3550", 5) + `<defs><filter id="flouZ"><feGaussianBlur stdDeviation="2.2"/></filter><clipPath id="loupeZ"><circle cx="58" cy="42" r="17"/></clipPath></defs>`
      + `<rect x="68" y="50" width="6" height="18" rx="3" fill="${V}" transform="rotate(-45 71 59)"/>` + c(58, 42, 20, V) + c(58, 42, 17, "#FFF4E2")
      + `<g clip-path="url(#loupeZ)" filter="url(#flouZ)">${c(52, 36, 12, "#7CC36B")}${r(60, 28, 16, 28, "#F5B946", 3)}</g>`
      + [0, 1, 2, 3].map(i => c(51 + i * 6, 70, 2, i < 2 ? V : L)).join(""),
    // la carte se remplit (mot, image, traduction déjà là ; le son encore en pointillés), 4 cadeaux dessous dont 3 ouverts
    boites: () => carte(32, 4, 56, 56) + ligne(42, 10, 36, "#3B3550", 5) + img(48, 18, 24, 18) + r(40, 40, 40, 6, L, 3) + `<rect x="44" y="49" width="32" height="7" rx="3.5" fill="none" stroke="${M}" stroke-width="1.2" stroke-dasharray="2 2"/>`
      + [0, 1, 2, 3].map(i => { const x = 22 + i * 21, col = ["#7B66D9", "#3E9BD6", "#D9659B", "#E0962A"][i], o = i < 3 ? .35 : 1;
          return `<g opacity="${o}">${r(x, 72, 14, 12, col, 2)}${i === 3 ? r(x - 1.5, 67, 17, 5, col, 1.5) + r(x + 6, 67, 2, 17, "#FFC93C", 0) : ""}</g>`; }).join(""),
    // carte à moitié grattée : le contenu apparaît là où le doigt est passé, le reste est encore sous la couche lavande
    gratte: () => carte(30, 6, 60, 78) + img(44, 13, 32, 26) + ligne(38, 46, 44, "#3B3550", 5) + ligne(46, 54, 28) + r(40, 62, 40, 9, L, 4.5)
      + `<path d="M30 12a6 6 0 0 1 6-6h54v30c-10 6-18-4-30 4s-20-2-30 6z" fill="${M}"/><path d="M30 60c10-6 18 4 30-2s20 2 30-4v24a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6z" fill="${M}"/>`
      + c(98, 40, 7, "#FFC93C") + c(98, 40, 4.5, "#E8A317") + `<path d="M93 18l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5zM18 62l1.2 2.4 2.4 1.2-2.4 1.2-1.2 2.4-1.2-2.4-2.4-1.2 2.4-1.2z" fill="#FFC93C"/>`,
    repite: () => r(42, 6, 36, 9, L, 4.5) + hp(48, 10.5, .55) + img(44, 19, 32, 26) + ligne(34, 50, 52, "#3B3550", 5) + ligne(44, 58, 32) + c(60, 75, 10, R) + `<rect x="57.5" y="69" width="5" height="8" rx="2.5" fill="${W}"/><path d="M55 74.5a5 5 0 0 0 10 0M60 79.5v2.5" stroke="${W}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`,
    escribe: () => img(46, 6, 28, 22) + ligne(42, 32, 36) + r(12, 40, 96, 16, "#EFEDF5", 5) + r(16, 43, 16, 10, W, 3) + ["g", "i", "r"].map((t, i) => `<text x="${40 + i * 8}" y="52" font-size="10" font-weight="700" fill="#3B3550" font-family="sans-serif">${t}</text>`).join("") + r(66, 43, 1.5, 10, V, 1) + r(94, 43, 11, 10, W, 3) + [0, 1, 2, 3, 4].map(i => carte(17 + i * 18, 64, 14, 15) + (i === 1 ? "" : ligne(21 + i * 18, 70, 6, "#3B3550", 3))).join(""),
    imagen: () => c(20, 14, 7, M) + hp(20, 14, .6) + ligne(32, 12, 48, "#3B3550", 5) + [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => { const x = 14 + i * 48, y = 26 + j * 31, ok = i === 0 && j === 0; return carte(x, y, 44, 28, ok ? OKF : W, ok ? OK : "#E6E2F0") + img(x + 15, y + 4, 14, 11) + ligne(x + 10, y + 19, 24, ok ? OK : T); }).join(""),
    oyes: () => c(60, 24, 15, M) + hp(60, 24, 1.3) + [0, 1].map(i => carte(16, 48 + i * 18, 88, 14, i === 0 ? OKF : W, i === 0 ? OK : "#E6E2F0") + ligne(36, 53 + i * 18, 48, i === 0 ? OK : "#3B3550")).join(""),
    oyesTrad: () => c(60, 20, 13, M) + hp(60, 20, 1.15) + [0, 1].map(i => carte(16, 40 + i * 22, 88, 19, i === 0 ? OKF : W, i === 0 ? OK : "#E6E2F0") + ligne(36, 44 + i * 22, 48, i === 0 ? OK : "#3B3550") + ligne(42, 52 + i * 22, 36, T, 3)).join("")
  };
  // Desliza : une carte sur une pile, ce qui est donné en haut, ce qu'on juge en bas, et les boutons ✗ / ✓
  const desliza = n => () => {
    let s = r(32, 9, 56, 62, "#E9E4FB", 7) + r(29, 6, 62, 62, "#F1EDFD", 7) + carte(26, 3, 68, 64, W);
    const sep = y => `<path d="M32 ${y}h56" stroke="#E1DCF0" stroke-width="1.2" stroke-dasharray="3 2"/>`;
    const lect = y => r(40, y, 40, 10, L, 5) + c(45, y + 5, 3.6, V) + [0, 1, 2, 3, 4].map(i => r(52 + i * 4, y + 5 - (2 + (i % 3) * 1.3), 2, 4 + (i % 3) * 2.6, V, 1)).join("");
    if(n === 1) s += img(50, 8, 20, 16) + ligne(46, 28, 28, "#3B3550", 4.5) + sep(39) + ligne(43, 47, 34, V, 5);
    if(n === 2) s += img(51, 7, 18, 14) + r(40, 24, 40, 15, "#F6F3FF", 4) + ligne(46, 27, 28, "#3B3550", 4) + ligne(50, 33, 20, T, 3) + sep(44) + lect(50);
    if(n === 3) s += img(50, 8, 20, 16) + r(40, 28, 40, 10, "#F6F3FF", 4) + ligne(46, 31, 28, "#3B3550", 4) + sep(44) + lect(50);
    if(n === 4) s += c(60, 20, 11, L) + c(60, 20, 8, V) + `<g transform="translate(60 20) scale(.7)"><path d="M-5 -3h3l4-3.5v13L-2 3h-3z" fill="${W}"/></g>` + sep(39) + ligne(43, 47, 34, V, 5);
    s += c(45, 80, 7, W) + `<path d="M42.5 77.5l5 5m0-5l-5 5" stroke="${R}" stroke-width="1.8" stroke-linecap="round"/>` + c(75, 80, 7, W) + `<path d="M72 80.2l2 2 4-4.2" stroke="${OK}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    return s;
  };
  [1, 2, 3, 4].forEach(n => S["desliza" + n] = desliza(n));
  // Memory parlante : grille 3 × 4, une carte sélectionnée (bleu-vert), une paire d'Evo trouvée, micro rouge
  // Dictado : gros haut-parleur, zone de réponse avec des mots, tuiles de mots
  S.dictee = () => c(60, 18, 13, M) + `<g transform="translate(60 18) scale(1.15)"><path d="M-5 -3h3l4-3.5v13L-2 3h-3z" fill="${V}"/><path d="M4.5 -3.5a5 5 0 0 1 0 7" stroke="${V}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`
    + r(14, 38, 92, 16, "#EFEDF5", 5) + [0, 1].map(i => r(18 + i * 24, 41, 20, 10, W, 3) + ligne(22 + i * 24, 44.5, 12, "#3B3550", 3)).join("")
    + [[14, 62, 22], [40, 62, 18], [62, 62, 26], [92, 62, 14], [24, 76, 26], [54, 76, 20], [78, 76, 20]].map(([x, y, w], i) => i === 0 || i === 2 ? r(x, y, w, 11, "#EFEDF5", 3) : carte(x, y, w, 11) + ligne(x + 4, y + 4, w - 8, "#3B3550", 3)).join("");
  // Traduce la frase : image + haut-parleur + phrase française, zone de réponse, tuiles en espagnol
  S.clasifica = () => {
    const A = "#3E9BD6", AF = "#E4F2FB", B = "#E0962A", BF = "#FDF0DB", puce = (x, y, w, rot) => `<g transform="rotate(${rot} ${x + w / 2} ${y + 6})">${carte(x, y, w, 12)}${ligne(x + 5, y + 4.5, w - 10, "#3B3550", 3)}</g>`;
    return puce(14, 8, 30, -4) + puce(50, 6, 24, 3) + puce(80, 10, 26, -2) + r(30, 24, 26, 12, "#ECE9F4", 6, 'stroke="#D9D4E8" stroke-dasharray="2 2"') + puce(62, 25, 30, 2)
      + r(8, 46, 50, 38, AF, 8, `stroke="${A}" stroke-width="1.4" stroke-dasharray="3 2"`) + r(62, 46, 50, 38, BF, 8, `stroke="${B}" stroke-width="1.4" stroke-dasharray="3 2"`)
      + ligne(18, 56, 30, A) + ligne(72, 56, 30, B) + r(16, 68, 34, 9, W, 4.5) + r(70, 68, 22, 9, W, 4.5);
  };
  S.traduce = () => img(38, 4, 22, 18) + c(72, 13, 8, M) + `<g transform="translate(72 13) scale(.7)"><path d="M-5 -3h3l4-3.5v13L-2 3h-3z" fill="${V}"/></g>` + ligne(34, 27, 52, "#3B3550", 4)
    + r(14, 36, 92, 16, "#EFEDF5", 5) + [0, 1].map(i => r(18 + i * 24, 39, 20, 10, W, 3) + ligne(22 + i * 24, 42.5, 12, V, 3)).join("")
    + [[14, 60, 22], [40, 60, 18], [62, 60, 26], [92, 60, 14], [24, 74, 26], [54, 74, 20], [78, 74, 20]].map(([x, y, w], i) => i === 0 || i === 2 ? r(x, y, w, 11, "#EFEDF5", 3) : carte(x, y, w, 11) + ligne(x + 4, y + 4, w - 8, V, 3)).join("");
  // version 4 paires : grille 2 × 4
  S.memoria4 = () => {
    let s = "";
    for(let j = 0; j < 4; j++) for(let i = 0; i < 2; i++){
      const x = 36 + i * 25, y = 4 + j * 16, k = j * 2 + i;
      if(k === 1 || k === 6) s += carte(x, y, 22, 14, OKF, OK) + c(x + 11, y + 7.5, 4.5, "#F2B27A") + `<path d="M${x + 6.5} ${y + 8}q4.5 5 9 0v2.5q-4.5 3-9 0z" fill="#8B5CF6"/>`;
      else if(k === 2) s += r(x, y, 22, 14, "#D2EEF1", 4, 'stroke="#1E8C9A" stroke-width="1.6"') + ligne(x + 5, y + 5, 12, "#3B3550", 2.5) + ligne(x + 6, y + 9, 10, T, 2);
      else s += carte(x, y, 22, 14) + ligne(x + 5, y + 5, 12, "#3B3550", 2.5) + ligne(x + 6, y + 9, 10, T, 2);
    }
    return s + r(30, 72, 42, 12, W, 6) + ligne(35, 76.5, 26, T, 3) + c(84, 78, 7, R) + `<rect x="82.4" y="74" width="3.2" height="5.5" rx="1.6" fill="${W}"/>`;
  };
  S.memoria = () => {
    let s = "";
    for(let j = 0; j < 4; j++) for(let i = 0; i < 3; i++){
      const x = 30 + i * 21, y = 4 + j * 16, k = j * 3 + i;
      if(k === 1 || k === 8) s += carte(x, y, 18, 14, OKF, OK) + c(x + 9, y + 7.5, 4.5, "#F2B27A") + `<path d="M${x + 4.5} ${y + 8}q4.5 5 9 0v2.5q-4.5 3-9 0z" fill="#8B5CF6"/>`;
      else if(k === 4) s += r(x, y, 18, 14, "#D2EEF1", 4, 'stroke="#1E8C9A" stroke-width="1.6"') + ligne(x + 4, y + 5, 10, "#3B3550", 2.5) + ligne(x + 5, y + 9, 8, T, 2);
      else s += carte(x, y, 18, 14) + ligne(x + 4, y + 5, 10, "#3B3550", 2.5) + ligne(x + 5, y + 9, 8, T, 2);
    }
    return s + r(30, 72, 42, 12, W, 6) + ligne(35, 76.5, 26, T, 3) + c(84, 78, 7, R) + `<rect x="82.4" y="74" width="3.2" height="5.5" rx="1.6" fill="${W}"/>`;
  };
  // Dilo de memoria : la carte (image, traduction), le mot remplacé par un trou en pointillés « ? », dessous l'anneau du compte
  // à rebours autour du micro (paramètre mente : autour d'un cerveau)
  const memoriza = mente => () => carte(26, 4, 68, 56) + img(48, 9, 24, 19) + `<rect x="38" y="32" width="44" height="11" rx="4" fill="#F8F6FE" stroke="${M}" stroke-width="1.2" stroke-dasharray="2.5 2"/>`
    + `<text x="60" y="40.5" text-anchor="middle" font-size="8" font-weight="700" fill="${V}" font-family="Poppins, sans-serif">?</text>` + ligne(44, 49, 32)
    + `<circle cx="60" cy="76" r="11" fill="none" stroke="${L}" stroke-width="2.4"/><path d="M60 65a11 11 0 1 1 -10.4 7.4" fill="none" stroke="#7B66D9" stroke-width="2.4" stroke-linecap="round"/>`
    + (mente ? c(60, 76, 7.5, "#ECE8FC") + `<text x="60" y="79.5" text-anchor="middle" font-size="9">🧠</text>`
             : c(60, 76, 7.5, V) + `<rect x="58.4" y="71.5" width="3.2" height="5.5" rx="1.6" fill="${W}"/><path d="M56.5 75.8a3.5 3.5 0 0 0 7 0M60 79.3v1.6" stroke="${W}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`);
  S.memoriza = memoriza(false);
  // Frase por partes : la carte, la phrase en 3 cadres (le 1er retrouvé en violet, le 2e en trou « ? », le 3e vide), le micro
  S.frase = () => carte(18, 4, 84, 56) + img(48, 9, 24, 17) + r(22, 31, 22, 11, L, 4) + ligne(25, 34.5, 16, V, 4)
    + `<rect x="47" y="31" width="26" height="11" rx="4" fill="#F8F6FE" stroke="${M}" stroke-width="1.2" stroke-dasharray="2.5 2"/><text x="60" y="39.5" text-anchor="middle" font-size="8" font-weight="700" fill="${V}" font-family="Poppins, sans-serif">?</text>`
    + `<rect x="76" y="31" width="22" height="11" rx="4" fill="#FBFAFF" stroke="#E4DEFA" stroke-width="1.2" stroke-dasharray="2.5 2"/>` + ligne(42, 49, 36)
    + `<circle cx="60" cy="76" r="11" fill="none" stroke="${L}" stroke-width="2.4"/><path d="M60 65a11 11 0 1 1 -10.4 7.4" fill="none" stroke="#7B66D9" stroke-width="2.4" stroke-linecap="round"/>`
    + c(60, 76, 7.5, V) + `<rect x="58.4" y="71.5" width="3.2" height="5.5" rx="1.6" fill="${W}"/><path d="M56.5 75.8a3.5 3.5 0 0 0 7 0M60 79.3v1.6" stroke="${W}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
  // Palabra a palabra : la carte, un mot au centre qui « pop », les points du rythme, la barre « ¡Repite! »
  S.ritmo = () => carte(18, 4, 84, 62) + img(48, 9, 24, 17) + ligne(40, 31, 40) + `<text x="60" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="#2C2740" font-family="Poppins, sans-serif">sac</text>`
    + c(53, 59, 1.8, "#C4BAF4") + c(60, 59, 2.3, M) + c(67, 59, 1.8, L)
    + r(40, 74, 40, 4, L, 2) + r(40, 74, 22, 4, M, 2) + `<text x="60" y="88" text-anchor="middle" font-size="9">🗣️</text>`;
  // La espiral : la rangée des vignettes (2 vues, la 1re soulignée, 2 vides), la carte avec le mot caché « ? », le micro
  S.espiral = () => r(26, 6, 14, 14, W, 4) + `<rect x="26" y="6" width="14" height="14" rx="4" fill="none" stroke="${M}" stroke-width="1.4"/>` + c(33, 13, 4, "#F08C6E")
    + r(44, 6, 14, 14, W, 4) + c(51, 13, 4, "#FFC93C") + r(62, 6, 14, 14, L, 4) + r(80, 6, 14, 14, L, 4)
    + carte(26, 26, 68, 40) + img(50, 30, 20, 14) + `<rect x="42" y="47" width="36" height="9" rx="3" fill="#F8F6FE" stroke="${M}" stroke-width="1.1" stroke-dasharray="2.5 2"/><text x="60" y="54" text-anchor="middle" font-size="7" font-weight="700" fill="${V}" font-family="Poppins, sans-serif">?</text>`
    + ligne(46, 60, 28) + c(60, 80, 8, V) + `<rect x="58.4" y="75.5" width="3.2" height="5.5" rx="1.6" fill="${W}"/><path d="M56.5 79.8a3.5 3.5 0 0 0 7 0" stroke="${W}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
  // La frase que se borra : la carte, la phrase avec 2 mots effacés (un trou souligné), l'éponge, deux choix dessous
  S.borra = () => carte(18, 6, 84, 52) + img(48, 10, 24, 16) + ligne(22, 36, 18, "#2C2740", 5)
    + `<rect x="44" y="32" width="20" height="9" rx="3" fill="#ECE8FC" stroke="${M}" stroke-width="1.2" stroke-dasharray="2.5 2"/><rect x="68" y="32" width="30" height="9" rx="3" fill="#F8F6FE" stroke="#C9C0F2" stroke-width="1.1" stroke-dasharray="2.5 2"/>`
    + `<text x="92" y="31" font-size="9">🧽</text>` + ligne(40, 49, 40) + r(40, 53, 40, 3, L, 1.5) + r(40, 53, 20, 3, M, 1.5)
    + r(18, 66, 40, 16, W, 6) + ligne(28, 74, 20, "#2C2740", 4) + r(62, 66, 40, 16, W, 6) + ligne(72, 74, 20, "#2C2740", 4);
  // Reconstruye : la carte avec la ligne de cadres (2 remplis, 1 à remplir), dessous les tuiles mélangées
  S.reconstruye = () => carte(18, 6, 84, 50) + img(48, 10, 24, 16) + ligne(26, 37, 16, V, 5) + ligne(46, 37, 12, V, 5)
    + `<rect x="62" y="32" width="14" height="10" rx="3" fill="#ECE8FC" stroke="${M}" stroke-width="1.2" stroke-dasharray="2.5 2"/><rect x="80" y="32" width="14" height="10" rx="3" fill="#FBFAFF" stroke="#E4DEFA" stroke-width="1.1" stroke-dasharray="2.5 2"/>`
    + ligne(42, 48, 36) + r(20, 64, 24, 14, W, 4) + ligne(25, 71, 14, "#2C2740", 4) + r(48, 68, 24, 14, W, 4) + ligne(53, 75, 14, "#2C2740", 4) + r(76, 63, 24, 14, W, 4) + ligne(81, 70, 14, "#2C2740", 4);
  // ¿Dónde estaba? : le mot en haut, 4 cartes dont 3 retournées (violettes « ? ») et 1 montrée en vert
  S.donde = () => r(28, 4, 64, 14, W, 5) + ligne(40, 11, 30, "#2C2740", 4)
    + [[24, 24], [62, 24], [24, 60]].map(([x, y]) => r(x, y, 34, 32, V, 6) + `<text x="${x + 17}" y="${y + 20}" text-anchor="middle" font-size="11" font-weight="700" fill="rgba(255,255,255,.9)" font-family="Poppins, sans-serif">?</text>`).join("")
    + r(62, 60, 34, 32, W, 6) + `<rect x="62" y="60" width="34" height="32" rx="6" fill="none" stroke="#7CCB93" stroke-width="1.6"/>` + img(70, 64, 18, 14) + ligne(68, 84, 22);
  // Asocia · Audio y palabra / Audio y traducción : une colonne de cartes-audio (haut-parleur), une colonne de texte
  const asoAud = audGauche => () => {
    const col = ["#F5B946", "#3E9BD6", "#D9659B"]; let s = "";
    [0, 1, 2, 3].forEach(i => {
      const y = 12 + i * 17, f = i < 3 ? col[i] : null, j = [2, 0, 3, 1][i], yy = 12 + j * 17, ff = j < 3 ? col[j] : null;
      const aud = (x, yv, c) => carte(x, yv, 38, 13, c ? c + "33" : W, c || "#E6E2F0") + c_(x + 19, yv + 6.5, 4.2, "#ECE8FC") + `<path d="M${x + 17.2} ${yv + 5}h1.4l2-1.6v6.2l-2-1.6h-1.4z" fill="${V}"/>`;
      const txt = (x, yv, c) => carte(x, yv, 38, 13, c ? c + "33" : W, c || "#E6E2F0") + ligne(x + 7, yv + 4.5, 22, c || T);
      s += audGauche ? aud(14, y, f) + txt(68, yy, ff) : txt(14, y, f) + aud(68, yy, ff);
    });
    return s;
  };
  const c_ = (x, y, r, f) => c(x, y, r, f);
  S.asociaSon = asoAud(true); S.asociaTrad = asoAud(true);
  // Rompe los muros : 4 murs de briques colorés (un déjà cassé → fiche blanche), le lance-pierre et Evo
  S.muros = () => {
    const mur = (x, y, f) => { let s = r(x, y, 40, 26, f, 2); for(let k = 1; k < 4; k++) s += `<line x1="${x}" y1="${y + k * 6.5}" x2="${x + 40}" y2="${y + k * 6.5}" stroke="#fff" stroke-width=".8"/>`; return s + r(x + 6, y + 16, 28, 6, W, 2); };
    return mur(16, 6, "#8C78E8") + r(64, 6, 40, 26, W, 4) + ligne(70, 15, 28, "#2C2740", 3) + ligne(74, 22, 20, "#3DBE7E", 3)
      + mur(16, 38, "#F2836B") + mur(64, 38, "#F4BD4F")
      + `<path d="M60 98 L60 84 M60 86 L50 70 M60 86 L70 70" stroke="#8B5A3C" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M50 70 Q60 80 70 70" stroke="${V}" stroke-width="2" fill="none"/>` + c(60, 72, 6, "#F7A85A");
  };
  return nom => S[nom] ? `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${S[nom]()}</svg>` : "";
})();
