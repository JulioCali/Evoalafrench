// Escargots de la course (flat design) : Escargot(couleurs, options) → SVG tourné vers la droite
const Escargot = (() => {
  const YO = { coq: "#7B61E8", coqF: "#5A41C9", spi: "#C4BAF4", corps: "#F3D9B1", corpsF: "#E2C091" };
  const EVO = { coq: "#F4A259", coqF: "#E07F2E", spi: "#FFD9A8", corps: "#F3D9B1", corpsF: "#E2C091" };
  function dessin(c, o = {}){
    const yeux = o.ko ? `<path d="M76 13l5 5M81 13l-5 5M88 9l5 5M93 9l-5 5" stroke="#231C26" stroke-width="2" stroke-linecap="round"/>`
      : `<circle cx="78.5" cy="15.5" r="4.4" fill="#fff"/><circle cx="90.5" cy="11.5" r="4.4" fill="#fff"/><circle cx="79.5" cy="15.5" r="2.2" fill="#231C26"/><circle cx="91.5" cy="11.5" r="2.2" fill="#231C26"/>`;
    const extra = o.feuille ? `<path d="M40 8 C46 0 56 0 58 4 C52 10 44 11 40 8Z" fill="#5DBB63"/><path d="M40 8 C46 6 51 5 56 4" stroke="#3F9A48" stroke-width="1.2" fill="none"/><path d="M40 9 L40 14" stroke="#7A5A3A" stroke-width="2" stroke-linecap="round"/>`
      : o.fanion ? `<path d="M36 18 V-2" stroke="#4A4360" stroke-width="2" stroke-linecap="round"/><path d="M36 -2 L52 3 L36 8Z" fill="#FFC93C"/><text x="40.5" y="5.4" font-size="5.2" font-weight="800" fill="#4A33B0" font-family="system-ui,sans-serif">Yo</text>` : "";
    return `<svg viewBox="0 -6 104 66" width="100%" height="100%" aria-hidden="true" overflow="visible">
      <path d="M8 56 C8 50 14 48 22 48 L78 48 C86 48 90 40 88 28 L84 22 C90 22 98 28 98 40 C98 52 90 58 80 58 L14 58 C10 58 8 58 8 56Z" fill="${c.corps}"/>
      <path d="M10 57 C24 56 60 56 82 56 C88 55 93 51 96 46 C94 54 88 58 80 58 L14 58 C11 58 9 58 10 57Z" fill="${c.corpsF}"/>
      <path d="M80 26 L77 16 M88 24 L89 12" stroke="${c.corps}" stroke-width="3.2" stroke-linecap="round"/>
      ${yeux}
      <path d="M86 40 q4 3 8 0" stroke="#B07A55" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <circle cx="44" cy="32" r="23" fill="${c.coq}"/>
      <path d="M21 34 A23 23 0 0 0 67 34 A23 23 0 0 1 21 34Z" fill="${c.coqF}" opacity=".5"/>
      <path d="M44 32 m0 -3 a3 3 0 1 1 -3 3 a6 6 0 0 1 6 -6 a9 9 0 0 1 9 9 a12 12 0 0 1 -12 12 a15 15 0 0 1 -15 -15 a18 18 0 0 1 18 -18" fill="none" stroke="${c.spi}" stroke-width="3" stroke-linecap="round"/>
      ${extra}
    </svg>`;
  }
  return { YO, EVO, dessin };
})();
