// Mains en flat design pour Piedra, papel o tijera : Main(nom, taille) → SVG. nom : piedra, papel, tijera.
const Main = (() => {
  const P = "#F9CFA6", T = "#D9956A", L = 'stroke="' + T + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const doigt = (x, y, w, h, r = 0, cx = x + w / 2, cy = y + h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="${P}" ${L} transform="rotate(${r} ${cx} ${cy})"/>`;
  const D = {
    piedra: () => `<rect x="20" y="28" width="62" height="54" rx="20" fill="${P}" ${L}/>
      <path d="M36 30v14M51 29v15M66 31v13" ${L} fill="none"/>
      <rect x="18" y="54" width="46" height="17" rx="8.5" fill="${P}" ${L}/>`,
    papel: () => doigt(26, 14, 11, 46, -8) + doigt(39, 6, 11, 52, -2) + doigt(52, 8, 11, 50, 4) + doigt(64, 18, 10, 42, 10)
      + doigt(6, 60, 34, 13, 32, 36, 66)
      + `<rect x="24" y="42" width="52" height="48" rx="18" fill="${P}" ${L}/>`,
    tijera: () => doigt(31, 6, 12, 52, -14) + doigt(52, 6, 12, 52, 14)
      + `<rect x="22" y="46" width="58" height="44" rx="18" fill="${P}" ${L}/>
      <path d="M62 50v10M72 54v8" ${L} fill="none"/>
      <rect x="20" y="66" width="38" height="14" rx="7" fill="${P}" ${L}/>`
  };
  return (nom, taille = 64) => `<svg viewBox="0 0 100 100" width="${taille}" height="${taille}" aria-hidden="true">${(D[nom] || D.piedra)()}</svg>`;
})();
