// Personnages en flat design (SVG, pas d'image à maintenir), pour les activités où des gens parlent (¿Quién lo dice?…).
// Perso(id, taille) renvoie le SVG d'un buste dans un rond. id : yo, camarero, taxista, empleado, agente, panadera,
// recepcionista, anfitrion, farmaceutico, medico, vendedor (sinon : un personnage neutre).
const Perso = (() => {
  const PEAU = { a: "#F6C9A0", b: "#E3A57A", c: "#B9774E", d: "#8A5434" };
  const CHEV = { brun: "#4A3426", noir: "#2C2230", roux: "#B5532E", blond: "#D9A441", gris: "#A9A3B5" };
  // le corps : épaules (vêtement), cou, tête, visage
  function base(o){
    const p = PEAU[o.peau || "a"], cou = o.cou || shade(p);
    return `<path d="M12 104 C12 78 28 68 50 68 C72 68 88 78 88 104Z" fill="${o.habit}"/>
      <path d="M43 56h14v14c-2 3-12 3-14 0z" fill="${cou}"/>
      ${o.dessous || ""}
      <circle cx="50" cy="42" r="18" fill="${p}"/>
      <circle cx="32.5" cy="44" r="3.4" fill="${p}"/><circle cx="67.5" cy="44" r="3.4" fill="${p}"/>
      ${cheveux(o)}
      <circle cx="43" cy="44" r="2.2" fill="#2C2740"/><circle cx="57" cy="44" r="2.2" fill="#2C2740"/>
      <circle cx="39" cy="50" r="2.6" fill="#F49A9A" opacity=".55"/><circle cx="61" cy="50" r="2.6" fill="#F49A9A" opacity=".55"/>
      <path d="M45.5 51.5 Q50 55 54.5 51.5" stroke="#2C2740" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  }
  function shade(hex){ const n = parseInt(hex.slice(1), 16), f = x => Math.max(0, Math.round(x * .88)); return "#" + [n >> 16, n >> 8 & 255, n & 255].map(f).map(x => x.toString(16).padStart(2, "0")).join(""); }
  function cheveux(o){
    const c = CHEV[o.chev || "brun"];
    if(o.coupe === "aucune") return "";
    if(o.coupe === "long") return `<path d="M31 46 C28 22 44 18 52 19 C64 20 72 28 69 46 C68 38 66 33 62 30 C54 34 42 34 36 31 C33 35 32 40 31 46Z" fill="${c}"/>
      <path d="M31 40 C29 52 30 62 34 66 L38 64 C35 58 34 50 34 42Z M69 40 C71 52 70 62 66 66 L62 64 C65 58 66 50 66 42Z" fill="${c}"/>`;
    if(o.coupe === "chignon") return `<circle cx="50" cy="20" r="7" fill="${c}"/><path d="M32 42 C31 26 42 22 50 22 C60 22 69 27 68 42 C64 33 57 30 50 30 C43 30 36 33 32 42Z" fill="${c}"/>`;
    return `<path d="M32 42 C30 25 41 21 50 21 C61 21 70 26 68 42 C65 33 58 29 51 30 C44 31 38 34 32 42Z" fill="${c}"/>`;
  }
  const P = {
    // l'apprenant : le voyageur, avec son sac à dos
    yo: () => base({ habit: "#3E9BD6", peau: "a", chev: "brun",
      dessous: `<path d="M30 78 L33 104 M70 78 L67 104" stroke="#E0962A" stroke-width="6" stroke-linecap="round"/><path d="M42 69 L50 78 L58 69" fill="#2E86C1"/>` }),
    // serveur : chemise blanche, gilet noir, nœud papillon
    camarero: () => base({ habit: "#2C2740", peau: "b", chev: "noir",
      dessous: `<path d="M40 69 L50 104 L60 69 C56 68 44 68 40 69Z" fill="#fff"/><path d="M42 72l8 4 8-4v8l-8-4-8 4z" fill="#D9659B"/><circle cx="50" cy="76" r="2" fill="#B84E80"/>` }),
    // taxiste : polo jaune et casquette
    taxista: () => base({ habit: "#F2C14E", peau: "c", chev: "noir", coupe: "court",
      dessous: `<path d="M43 69 L50 76 L57 69" fill="#E0A92E"/>` })
      + `<path d="M31 37 C31 22 69 22 69 37Z" fill="#2C2740"/><path d="M58 35 C66 34 74 36 78 39 C72 40 64 39 58 38Z" fill="#2C2740"/><rect x="45" y="27" width="10" height="5" rx="2" fill="#F2C14E"/>`,
    // employé (gare, musée) : uniforme bleu, badge, foulard
    empleado: () => base({ habit: "#3D4F8F", peau: "a", chev: "roux", coupe: "long",
      dessous: `<path d="M42 69 L50 78 L58 69Z" fill="#D9659B"/><rect x="62" y="82" width="12" height="8" rx="2" fill="#fff"/><rect x="64" y="85" width="8" height="2" rx="1" fill="#3D4F8F"/>` }),
    // agent (contrôle des passeports) : uniforme, casquette à visière
    agente: () => base({ habit: "#2F3E6B", peau: "d", chev: "noir", coupe: "aucune",
      dessous: `<path d="M42 69 L50 78 L58 69Z" fill="#DCE3F5"/><circle cx="68" cy="84" r="4" fill="#F2C14E"/>` })
      + `<path d="M30 36 C30 20 70 20 70 36Z" fill="#2F3E6B"/><rect x="28" y="34" width="44" height="5" rx="2.5" fill="#1F2A4D"/><circle cx="50" cy="28" r="3.5" fill="#F2C14E"/>`,
    // boulangère : tablier blanc, toque
    panadera: () => base({ habit: "#E0962A", peau: "a", chev: "blond", coupe: "aucune",
      dessous: `<path d="M34 76 C40 70 60 70 66 76 L68 104 L32 104Z" fill="#fff"/>` })
      + `<path d="M34 34 C28 34 28 22 36 22 C36 14 46 12 50 17 C54 12 64 14 64 22 C72 22 72 34 66 34Z" fill="#fff" stroke="#EEEAFB" stroke-width="1.5"/><rect x="34" y="31" width="32" height="6" rx="2" fill="#fff" stroke="#EEEAFB" stroke-width="1.5"/>`,
    // réceptionniste : veste, cravate, badge
    recepcionista: () => base({ habit: "#6C4FE0", peau: "b", chev: "brun", coupe: "chignon",
      dessous: `<path d="M41 69 L50 104 L59 69 C55 68 45 68 41 69Z" fill="#fff"/><path d="M48 72h4l1 14-3 4-3-4z" fill="#2C2740"/><rect x="62" y="80" width="12" height="7" rx="2" fill="#F2C14E"/>` }),
    // hôte Airbnb : pull décontracté, une clé
    anfitrion: () => base({ habit: "#4FA65A", peau: "c", chev: "gris",
      dessous: `<path d="M40 69 C44 74 56 74 60 69" stroke="#3E8A48" stroke-width="3" fill="none"/>` })
      + `<g transform="translate(64 80) rotate(-30)"><circle cx="0" cy="0" r="5" fill="none" stroke="#F2C14E" stroke-width="3"/><rect x="4" y="-1.5" width="12" height="3" rx="1.5" fill="#F2C14E"/><rect x="12" y="1" width="2.5" height="4" fill="#F2C14E"/></g>`,
    // pharmacien : blouse blanche, croix verte
    farmaceutico: () => base({ habit: "#fff", peau: "a", chev: "noir", coupe: "long",
      dessous: `<path d="M41 69 L50 90 L59 69 C55 68 45 68 41 69Z" fill="#3E9BD6"/><path d="M41 69 L50 90 L46 104 M59 69 L50 90 L54 104" stroke="#E4DEFA" stroke-width="2" fill="none"/><path d="M64 80h4v4h4v4h-4v4h-4v-4h-4v-4h4z" fill="#3DBE7E"/>` }),
    // médecin : blouse blanche, stéthoscope
    medico: () => base({ habit: "#fff", peau: "d", chev: "noir",
      dessous: `<path d="M41 69 L50 90 L59 69 C55 68 45 68 41 69Z" fill="#6FC3C9"/><path d="M41 69 L50 90 L46 104 M59 69 L50 90 L54 104" stroke="#E4DEFA" stroke-width="2" fill="none"/>
        <path d="M40 70 C34 82 38 92 46 94 M60 70 C66 82 62 92 54 94" stroke="#5B5470" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="50" cy="95" r="4.5" fill="#5B5470"/><circle cx="50" cy="95" r="2" fill="#C4BAF4"/>` }),
    // vendeur : tablier coloré, étiquette
    vendedor: () => base({ habit: "#F4F1FB", peau: "b", chev: "brun",
      dessous: `<path d="M36 74 C42 71 58 71 64 74 L66 104 L34 104Z" fill="#D9659B"/><path d="M38 74 L44 69 M62 74 L56 69" stroke="#D9659B" stroke-width="3"/><rect x="44" y="84" width="12" height="7" rx="2" fill="#fff"/>` })
  };
  const FOND = { yo: "#E4F2FB" };
  let n = 0;
  return (id, taille = 86, fond) => {
    const f = fond || FOND[id] || "#FBE6F0", k = "pc" + (++n);
    const corps = (P[id] || (() => base({ habit: "#9C8FE0", peau: "b" })))();
    return `<svg viewBox="0 0 100 100" width="${taille}" height="${taille}" aria-hidden="true"><defs><clipPath id="${k}"><circle cx="50" cy="50" r="50"/></clipPath></defs>
      <g clip-path="url(#${k})"><rect width="100" height="100" fill="${f}"/>${corps}</g></svg>`;
  };
})();
