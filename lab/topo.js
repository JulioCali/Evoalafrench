// Dessins du jeu Los topos : la taupe (flat design), le trou, le maillet
const Topo = (() => {
  const C = { corps: "#7A6458", corpsF: "#5E4A40", ventre: "#C9AE9C", nez: "#E98AA8", patte: "#F2B8C6", oeil: "#231C26" };
  // la taupe qui sort du trou (le bas est caché par le bord du trou)
  const taupe = (etat = "") => `<svg viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path d="M18 100 C18 52 30 26 50 26 C70 26 82 52 82 100Z" fill="${C.corps}"/>
    <path d="M18 100 C18 60 24 40 34 32 C28 46 26 70 28 100Z" fill="${C.corpsF}" opacity=".6"/>
    <ellipse cx="50" cy="78" rx="20" ry="22" fill="${C.ventre}"/>
    <ellipse cx="31" cy="34" rx="6" ry="5" fill="${C.corpsF}"/><ellipse cx="69" cy="34" rx="6" ry="5" fill="${C.corpsF}"/>
    ${etat === "ko"
      ? `<path d="M36 46l7 6M43 46l-7 6M57 46l7 6M64 46l-7 6" stroke="${C.oeil}" stroke-width="2.6" stroke-linecap="round"/>`
      : `<circle cx="40" cy="48" r="3.6" fill="${C.oeil}"/><circle cx="60" cy="48" r="3.6" fill="${C.oeil}"/><circle cx="41.2" cy="46.8" r="1.2" fill="#fff"/><circle cx="61.2" cy="46.8" r="1.2" fill="#fff"/>`}
    <ellipse cx="50" cy="58" rx="9" ry="6.5" fill="${C.nez}"/><ellipse cx="47" cy="56" rx="2.6" ry="1.6" fill="#fff" opacity=".55"/>
    <path d="M36 60 h-12 M36 64 h-11 M64 60 h12 M64 64 h11" stroke="${C.corpsF}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M46 66 q4 4 8 0" fill="none" stroke="${C.corpsF}" stroke-width="2" stroke-linecap="round"/>
    <g fill="${C.patte}"><ellipse cx="34" cy="92" rx="8" ry="5"/><ellipse cx="66" cy="92" rx="8" ry="5"/></g>
    <path d="M29 90v4M34 89v5M39 90v4M61 90v4M66 89v5M71 90v4" stroke="#D99AAA" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`;
  // le trou : terre sombre et bord de terre
  const trou = () => `<svg viewBox="0 0 100 40" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true">
    <ellipse cx="50" cy="20" rx="48" ry="17" fill="#8C6A52"/><ellipse cx="50" cy="19" rx="40" ry="12" fill="#3B2A22"/></svg>`;
  const bord = () => `<svg viewBox="0 0 100 40" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true">
    <path d="M2 20 A48 17 0 0 0 98 20 L98 22 A48 17 0 0 1 2 22Z" fill="#7A5A44"/>
    <path d="M10 22 A40 12 0 0 0 90 22 A48 17 0 0 1 98 20 A48 17 0 0 1 2 20 A48 17 0 0 1 10 22Z" fill="#8C6A52"/></svg>`;
  // le maillet, dessiné droit : la poignée en bas (c'est là qu'on le tient, et le pivot du coup), la tête en haut
  const maillet = () => `<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
    <rect x="46" y="34" width="8" height="62" rx="4" fill="#C9965F"/>
    <rect x="45" y="76" width="10" height="20" rx="4" fill="#9C6B3C"/>
    <rect x="18" y="12" width="64" height="28" rx="9" fill="#6C4FE0"/>
    <rect x="18" y="12" width="11" height="28" rx="5" fill="#4E35C2"/><rect x="71" y="12" width="11" height="28" rx="5" fill="#4E35C2"/>
    <rect x="31" y="16" width="38" height="5" rx="2.5" fill="#fff" opacity=".25"/></svg>`;
  return { taupe, trou, bord, maillet };
})();
