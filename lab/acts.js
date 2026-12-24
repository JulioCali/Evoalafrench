// Liste des activités du laboratoire, partagée par l'accueil et la grille UX.
// Pour en ajouter une : un fichier dans act/ et une ligne ici.
// statut : "proto" (prototype), "test" (en test), "ok" (prête pour l'appli)
// apercu : nom du mini schéma de l'écran (apercus.js)
// etape : l'une des 5 étapes de la méthode (decouverte, comprehension, memorisation, pratique, utilisation)
// section (Découverte seulement) : « d1 » = découverte sans aucune connaissance du mot (mini-jeux) ;
//   « d2 » = confirmation très facile sur un seul mot, proposée juste après une activité d1 (ex. compléter le mot)

// Les 5 étapes de la méthode Evoala, qui organisent le labo
const ETAPES = [
  { id: "decouverte",    lettre: "D", nom: "Découverte",    em: "🥚", couleur: "#3E9BD6", fond: "#E4F2FB",
    desc: "Un nouveau mot est entendu ou lu pour la première fois. La découverte doit être naturelle et agréable.",
    sections: [
      { id: "d1", nom: "Découverte 1 · Sans connaissance", desc: "L'apprenant ne connaît pas encore le mot : il le découvre en jouant. Aucun échec possible." },
      { id: "d2", nom: "Découverte 2 · Confirmation", desc: "Juste après une activité de Découverte 1 : une activité très facile, sur le même mot, pour confirmer ce qu'il vient de voir (ex. compléter le mot, il manque une lettre)." }
    ] },
  { id: "comprehension", lettre: "C", nom: "Compréhension", em: "💡", couleur: "#D9659B", fond: "#FBE6F0",
    desc: "L'apprenant comprend le mot en le reliant à sa langue (traduction) ou à une situation de la vie réelle." },
  { id: "memorisation",  lettre: "M", nom: "Mémorisation",  em: "🧠", couleur: "#7B66D9", fond: "#ECE8FC",
    desc: "L'apprenant garde le mot en mémoire, pour l'utiliser sans avoir à l'étudier de nouveau." },
  { id: "pratique",      lettre: "P", nom: "Pratique",      em: "🛠️", couleur: "#E0962A", fond: "#FDF0DB",
    desc: "L'apprenant répète avec les dynamiques pour garder le contenu en mémoire et l'utiliser au bon moment." },
  { id: "utilisation",   lettre: "U", nom: "Utilisation",   em: "🗣️", couleur: "#4FA65A", fond: "#E5F4E6",
    desc: "L'apprenant se sert de ce qu'il a appris dans de vrais contextes, selon ses besoins." }
];

const ACTS = [
  { href: "act/puzzle.html", etape: "decouverte", section: "d1", em: "🧩", title: "Puzzle exprés", desc: "La tarjeta entera cortada en 4 piezas de puzzle: las colocas en su lugar y, al terminar, la tarjeta brilla y oyes la palabra.", apercu: "puzzle", status: "proto" },
  { href: "act/paquete.html", etape: "decouverte", section: "d1", em: "📦", title: "Abre el paquete", desc: "La tarjeta está en un sobre: lo rasgas deslizando el dedo por la línea de arriba y la tarjeta sale.", apercu: "paquete", status: "proto" },
  { href: "act/vasos.html", etape: "decouverte", section: "d1", em: "🥤", title: "Los vasos", desc: "La tarjeta se esconde bajo un vaso y los vasos se mezclan: sigue el vaso, tócalo y la tarjeta sale.", apercu: "vasos", status: "proto" },
  { href: "act/saltador.html", etape: "decouverte", section: "d1", em: "🦘", title: "Salta y descubre", desc: "Evo camina solo: toca la pantalla para que salte y golpee los 4 cubos; cada cubo da una parte de la tarjeta.", apercu: "saltador", status: "proto" },
  { href: "act/burbujas.html", etape: "decouverte", section: "d1", em: "🫧", title: "Las burbujas", desc: "Una burbuja por sílaba: las explotas una por una y aparece la palabra en francés, sílaba por sílaba, con su pronunciación debajo; luego la oyes con su ritmo.", apercu: "burbujas", status: "proto" },
  { href: "act/ladrillos.html", etape: "decouverte", section: "d1", em: "🧱", title: "Rompe los ladrillos", desc: "La tarjeta está detrás de un muro de ladrillos: mueve a Evo con el dedo, dispara mientras lo tocas y rompe el muro.", apercu: "ladrillos", status: "proto" },
  { href: "act/tirachinas.html", etape: "decouverte", section: "d1", em: "🎯", title: "El tirachinas", desc: "La tarjeta está detrás de un muro de ladrillos: estira el tirachinas, apunta y lanza a Evo; dos o tres tiros derrumban el muro.", apercu: "tirachinas", status: "proto" },
  { href: "act/manivela.html", etape: "decouverte", section: "d1", em: "🖨️", title: "La impresora", desc: "Giras la manivela de una pequeña impresora y la tarjeta de una palabra nueva sale imprimida, poco a poco.", apercu: "manivela", status: "proto" },
  { href: "act/cual.html", etape: "decouverte", section: "d2", em: "☝️", title: "¿Cuál es?", desc: "Justo después de descubrir la palabra: la tarjeta (imagen, traducción y audio) y dos palabras escritas muy diferentes; tocas la buena.", apercu: "cual", status: "proto" },
  { href: "act/arrastra.html", etape: "decouverte", section: "d2", em: "👆", title: "Arrastra la palabra", desc: "Justo después de descubrir la palabra: la tarjeta y dos palabras escritas muy diferentes; arrastras la buena hasta la tarjeta.", apercu: "arrastra", status: "proto" },
  { href: "act/atrapa.html", etape: "decouverte", section: "d2", em: "🪂", title: "Atrapa la palabra", desc: "Justo después de descubrir la palabra: dos palabras caen despacio bajo la tarjeta; atrapas la buena tocándola.", apercu: "atrapa", status: "proto" },
  { href: "act/traduccion.html", etape: "decouverte", section: "d2", em: "✅", title: "¿Es esta la traducción?", desc: "Justo después de descubrir la palabra: la tarjeta en francés y una traducción; ¿sí o no? Si no es, aparece la buena.", apercu: "traduccion", status: "proto" },
  { href: "act/completa.html", etape: "decouverte", section: "d2", em: "🔤", title: "Completa la palabra", desc: "Justo después de descubrir la palabra: falta una letra, oyes la palabra y tocas la letra que falta entre 3.", apercu: "completa", status: "proto" },
  { href: "act/ordena.html", etape: "decouverte", section: "d2", em: "🧩", title: "Ordena las sílabas", desc: "Justo después de descubrir la palabra: sus sílabas están mezcladas, oyes la palabra y las tocas en orden (o las palabras de la frase).", apercu: "ordena", status: "proto" },
  { href: "act/letras.html", etape: "decouverte", section: "d2", em: "🔡", title: "Letras mezcladas", desc: "Justo después de descubrir la palabra: las letras de una palabra corta (3 a 6 letras) están mezcladas; oyes la palabra y las tocas en orden.", apercu: "letras", status: "proto" },
  { href: "act/memory.html", etape: "comprehension", em: "🃏", title: "Memory", desc: "Encuentra las parejas francés / español, con audio al voltear.", apercu: "memory", status: "proto" },
  { href: "act/escucha.html", etape: "memorisation", em: "🎧", title: "Escucha y elige", desc: "Oyes la frase en francés y eliges la traducción correcta.", apercu: "escucha", status: "proto" },
  { href: "act/asocia.html", etape: "memorisation", em: "🔗", title: "Asocia las palabras", desc: "Une cada palabra en francés con su traducción: cada pareja toma un color.", apercu: "asocia", status: "proto" },
  { href: "act/audios.html", etape: "memorisation", em: "🔉", title: "¿Cuál es el audio?", desc: "Una frase en español y 3 audios en francés: elige el que corresponde.", apercu: "audios", status: "proto" },
  { href: "act/repite.html", etape: "decouverte", section: "d1", em: "🎙️", title: "Escucha y repite", desc: "Una palabra con su imagen y su traducción: la escuchas y la repites en voz alta.", apercu: "repite", status: "proto" },
  { href: "act/escribe.html", etape: "pratique", em: "✍️", title: "Memoriza y escribe", desc: "Mira la palabra unos segundos, desaparece y la escribes con letras (o la frase con palabras).", apercu: "escribe", status: "proto" },
  { href: "act/imagen.html", etape: "comprehension", em: "🖼️", title: "Elige la imagen correcta", desc: "Escuchas una frase en francés y eliges, entre 4 imágenes, la que corresponde.", apercu: "imagen", status: "proto" },
  { href: "act/oyes.html", etape: "comprehension", em: "👂", title: "¿Qué oyes?", desc: "Escuchas una frase sin verla y eliges, entre 2 frases escritas, la que oíste.", apercu: "oyes", status: "proto" },
  { href: "act/gratte.html", etape: "decouverte", section: "d1", em: "🎟️", title: "Rasca y descubre", desc: "Una tarjeta escondida: la rascas con el dedo y aparece entera, con la palabra, su traducción y su pronunciación.", apercu: "gratte", status: "proto" },
  { href: "act/boites.html", etape: "decouverte", section: "d1", em: "🎁", title: "Regalos sorpresa", desc: "Cuatro regalos que abres en orden: la palabra, la imagen, la traducción y por fin el sonido. La tarjeta se completa poco a poco.", apercu: "boites", status: "proto" },
  { href: "act/zoom.html", etape: "decouverte", section: "d1", em: "🔍", title: "Zoom misterio", desc: "La palabra y una lupa con la imagen muy ampliada y borrosa: cada toque la aleja un poco, hasta descubrirla entera.", apercu: "zoom", status: "proto" },
  { href: "act/limpia.html", etape: "decouverte", section: "d1", em: "🧽", title: "Limpia el cristal", desc: "La tarjeta está detrás de un cristal sucio: lo limpias con el trapo y la tarjeta aparece.", apercu: "gratte", status: "proto" },
  { href: "act/oyes.html?trad=1", etape: "comprehension", em: "👂", title: "¿Qué oyes? (con traducción)", desc: "Escuchas una frase y eliges, entre 2 frases escritas con su traducción, la que oíste.", apercu: "oyesTrad", status: "proto" },
  { href: "act/desliza.html?nivel=1", etape: "comprehension", em: "👆", title: "Desliza · Traducción", desc: "Una palabra con su imagen y una traducción: desliza a la derecha si es correcta, a la izquierda si no.", apercu: "desliza1", status: "proto" },
  { href: "act/desliza.html?nivel=2", etape: "comprehension", em: "👆", title: "Desliza · Traducción y audio", desc: "La palabra, su imagen y su traducción: ¿el audio corresponde? Desliza sí o no.", apercu: "desliza2", status: "proto" },
  { href: "act/correcta.html", etape: "comprehension", em: "✔️", title: "¿Es la traducción correcta?", desc: "Lees y oyes una frase en francés; debajo, una traducción: ¿es correcta? Si dices que no, llega la siguiente.", apercu: "correcta", status: "proto" },
  { href: "act/correcta.html?nivel=2", etape: "comprehension", em: "✔️", title: "¿Es la traducción correcta? · Solo audio", desc: "Solo oyes una frase en francés; debajo, una traducción: ¿es correcta? Si dices que no, llega la siguiente.", apercu: "correcta2", status: "proto" },
  { href: "act/quien.html", etape: "comprehension", em: "🙋", title: "¿Quién lo dice?", desc: "Lees y oyes una frase de una situación (restaurante, taxi, hotel…): ¿la digo yo o la otra persona?", apercu: "quien", status: "proto" },
  { href: "act/quien.html?nivel=2", etape: "comprehension", em: "🙋", title: "¿Quién lo dice? · Solo audio", desc: "Solo oyes una frase de una situación (restaurante, taxi, hotel…): ¿la digo yo o la otra persona?", apercu: "quien2", status: "proto" },
  { href: "act/asocia.html?mode=son", etape: "comprehension", em: "🔗", title: "Asocia · Audio y palabra", desc: "A la izquierda, audios en francés; a la derecha, las palabras escritas en francés: une cada audio con su palabra.", apercu: "asociaSon", status: "proto" },
  { href: "act/asocia.html?mode=sontrad", etape: "comprehension", em: "🔗", title: "Asocia · Audio y traducción", desc: "A la izquierda, audios en francés; a la derecha, las traducciones: une cada audio con su traducción.", apercu: "asociaTrad", status: "proto" },
  { href: "act/desliza.html?nivel=3", etape: "memorisation", em: "👆", title: "Desliza · Palabra, imagen y audio", desc: "La palabra y su imagen, sin traducción: ¿el audio corresponde? Desliza sí o no.", apercu: "desliza3", status: "proto" },
  { href: "act/desliza.html?nivel=4", etape: "memorisation", em: "👆", title: "Desliza · Solo audio", desc: "Solo el audio y una traducción: ¿es lo que oyes? Desliza sí o no.", apercu: "desliza4", status: "proto" },
  { href: "act/memoria.html", etape: "pratique", em: "🗣️", title: "Memory parlante", desc: "Encuentra las parejas de Evo: para voltear una carta, pronuncia la palabra escrita en ella.", apercu: "memoria", status: "proto" },
  { href: "act/memoria.html?paires=4", etape: "pratique", em: "🗣️", title: "Memory parlante · 4 parejas", desc: "La misma actividad, más corta: 8 cartas y 4 parejas de Evo.", apercu: "memoria4", status: "proto" },
  { href: "act/raya.html", etape: "pratique", em: "⭕", title: "Tres en raya", desc: "Un tres en raya contra Evo con una frase en cada casilla: para jugar una casilla, dices su frase en voz alta. ¡Ganes o pierdas, sumas puntos!", apercu: "raya", status: "proto" },
  { href: "act/raya.html?nivel=2", etape: "pratique", em: "⭕", title: "Tres en raya · Solo traducción", desc: "El mismo juego, pero cada casilla muestra solo la traducción: dices la frase en francés de memoria.", apercu: "raya2", status: "proto" },
  { href: "act/piedra.html", etape: "pratique", em: "✊", title: "Piedra, papel o tijera", desc: "Contra Evo: cada mano tiene una frase; para jugarla, dices su frase en voz alta. Gana quien llegue a 3. ¡Ganes o pierdas, sumas puntos!", apercu: "piedra", status: "proto" },
  { href: "act/piedra.html?nivel=2", etape: "pratique", em: "✊", title: "Piedra, papel o tijera · Solo traducción", desc: "El mismo juego, pero cada mano muestra solo la traducción: dices la frase en francés de memoria.", apercu: "piedra2", status: "proto" },
  { href: "act/penaltis.html", etape: "pratique", em: "⚽", title: "Penaltis", desc: "Una tanda de penaltis contra Evo portero: cada zona de la portería tiene una frase; la dices para tirar o para lanzarte. ¡Ganes o pierdas, sumas puntos!", apercu: "penaltis", status: "proto" },
  { href: "act/penaltis.html?nivel=2", etape: "pratique", em: "⚽", title: "Penaltis · Solo traducción", desc: "La misma tanda, pero cada zona muestra solo la traducción: dices la frase en francés de memoria.", apercu: "penaltis2", status: "proto" },
  { href: "act/topos.html", etape: "pratique", em: "🐹", title: "Los topos", desc: "Los topos salen con una frase: dila en voz alta antes de que se escondan y ¡pum! El micrófono se queda abierto todo el juego.", apercu: "topos", status: "proto" },
  { href: "act/topos.html?nivel=2", etape: "pratique", em: "🐹", title: "Los topos · Solo traducción", desc: "El mismo juego, pero cada topo muestra solo la traducción: dices la frase en francés de memoria.", apercu: "topos2", status: "proto" },
  { href: "act/caracoles.html", etape: "pratique", em: "🐌", title: "La carrera de caracoles", desc: "Tu caracol contra el de Evo: cada vez que dices la frase, tu caracol da un salto. El micrófono se queda abierto toda la carrera.", apercu: "caracoles", status: "proto" },
  { href: "act/caracoles.html?nivel=2", etape: "pratique", em: "🐌", title: "La carrera de caracoles · Solo traducción", desc: "La misma carrera, pero ves solo la traducción: dices la frase en francés de memoria.", apercu: "caracoles2", status: "proto" },
  { href: "act/conecta.html", etape: "pratique", em: "🟣", title: "Conecta 4", desc: "Contra Evo, en 6 columnas: cada columna tiene una frase; la dices para dejar caer tu ficha. ¡Alinea 4! ¡Ganes o pierdas, sumas puntos!", apercu: "conecta", status: "proto" },
  { href: "act/conecta.html?nivel=2", etape: "pratique", em: "🟣", title: "Conecta 4 · Solo traducción", desc: "El mismo juego, pero cada columna muestra solo la traducción: dices la frase en francés de memoria.", apercu: "conecta2", status: "proto" },
  { href: "act/muros.html", etape: "pratique", em: "🎯", title: "Rompe los muros", desc: "4 muros con la traducción. ¿Dónde está… merci? Tira de Evo en el tirachinas con el dedo: la trayectoria te muestra adónde irá. ¡Rompe el muro correcto!", apercu: "muros", status: "proto" },
  { href: "act/dictee.html", etape: "pratique", em: "🎧", title: "Dictado", desc: "Escuchas una frase en francés y la escribes con las palabras, como un dictado.", apercu: "dictee", status: "proto" },
  { href: "act/dictee.html?mode=traduce", etape: "pratique", em: "🔤", title: "Traduce la frase", desc: "Una frase en francés con su imagen y su audio: la traduces con las palabras en español.", apercu: "traduce", status: "proto" },
  { href: "act/memoriza.html", etape: "memorisation", em: "🧠", title: "Dilo de memoria", desc: "Miras la palabra 4 segundos; desaparece y la dices de memoria. A los 5 segundos, una pista: la primera sílaba. Sin micrófono: la dices en tu cabeza y compruebas.", apercu: "memoriza", status: "proto" },
  { href: "act/frase.html", etape: "memorisation", em: "🧩", title: "Frase por partes", desc: "Una frase en 2 o 3 partes: memorizas cada parte y la dices de memoria, luego dices la frase entera. Pista a los 5 segundos. Sin micrófono: en tu cabeza.", apercu: "frase", status: "proto" },
  { href: "act/ritmo.html", etape: "memorisation", em: "🥁", title: "Palabra a palabra", desc: "Al ritmo: cada palabra aparece, desaparece y la repites; luego dices la frase entera de memoria. Sin micrófono: en tu cabeza.", apercu: "ritmo", status: "proto" },
  { href: "act/espiral.html", etape: "memorisation", em: "🌀", title: "La espiral", desc: "4 palabras: una nueva, luego las anteriores otra vez, en desorden; al final, todas. Las dices de memoria (sin micrófono: tocas la buena).", apercu: "espiral", status: "proto" },
  { href: "act/borra.html", etape: "memorisation", em: "🧽", title: "La frase que se borra", desc: "En cada vuelta una esponja borra una palabra: tocas la que falta (2 opciones). Al final la frase desaparece entera y la reconstruyes. Sin micrófono.", apercu: "borra", status: "proto" },
  { href: "act/reconstruye.html", etape: "memorisation", em: "🧱", title: "Reconstruye", desc: "La palabra o la frase se queda 4 segundos y explota en piezas: ponlas en orden. Palabra: piezas-sílabas y una pieza trampa. Sin micrófono.", apercu: "reconstruye", status: "proto" },
  { href: "act/donde.html", etape: "memorisation", em: "🃏", title: "¿Dónde estaba?", desc: "4 cartas (imagen y palabra) unos segundos; se dan la vuelta. Aparece una palabra: toca la carta donde estaba. Sin micrófono.", apercu: "donde", status: "proto" },
  { href: "act/clasifica.html", etape: "memorisation", em: "🗂️", title: "Clasifica las palabras", desc: "Dos temas y las palabras (o frases) mezcladas: arrastras cada una a su caja.", apercu: "clasifica", status: "proto" }
];
