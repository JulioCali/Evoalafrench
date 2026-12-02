"""Construit content-es.json : la version « apprendre l'espagnol » (pour francophones) du guide.

- phrase à apprendre (champ fr, affiché en grand) : espagnol d'Espagne
- traduction (champ es) : la phrase française d'origine
- prononciation (champ pr) : écrite pour francophones (tools/pron_es.py)
- audio : voix du téléphone (marqueur ["tts", n]) au lieu des fichiers ElevenLabs
- menus, intros, sous-catégories : en français ; pas de Guía de Paris, pas d'astuces culturelles

On part de content.json (version hispanophone). Les phrases espagnoles d'origine sont en espagnol de Colombie :
OVR remplace celles qui se disent autrement en Espagne (n° = ordre des phrases dans content.json).
Une valeur (es, fr) change aussi la traduction française.

Relancer après une modification de content.json :  python3 tools/build_es.py
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from pron_es import pron

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

OVR = {
    0: "Buenos días", 5: "Que tenga un buen día", 6: "Adiós",
    17: ("No hablo español", "Je ne parle pas espagnol"), 18: ("¿Habla francés?", "Vous parlez français ?"),
    20: "Quizás", 22: "¿Qué hay de nuevo?", 23: "¿Qué tal?", 27: "¡Ya está!", 31: "Por supuesto", 32: "¡Claro!",
    33: "Así es", 34: "¡Bien visto!", 35: "Entonces…", 36: "Pues…", 37: "De hecho…", 41: "¿En serio?", 42: "¡Venga ya!",
    46: "¿Me da un vaso de agua?", 47: "¿Tiene fuego?", 50: "Me he perdido", 51: "¿Dónde está la parada del autobús?",
    53: "Quisiera información", 55: "¿Nos puede hacer una foto?", 57: "¿Puedo pagar con tarjeta?", 63: "Busco…",
    70: "Un jersey", 73: "Unos guantes", 75: "Unos zapatos", 76: "Unos calcetines", 77: "Unas medias", 79: "Unas bragas",
    80: "Unos calzoncillos", 82: "Le llamo si lo necesito", 84: "¿Dónde están los probadores?",
    85: "Me lo voy a probar en la S, M, L, XL…", 86: "¿Lo tiene en una talla más grande?", 89: "Uso la talla…",
    90: "Calzo un…", 94: "Es demasiado ajustado", 98: "Me lo llevo", 99: "Quisiera un tique regalo", 101: "Necesito…",
    109: "Un bolígrafo", 110: "Una caja de música", 114: "¿Me los puede dejar a…?",
    117: ("¿Está hecho en España?", "C'est fabriqué en Espagne ?"), 118: "¿Me lo puede envolver?",
    120: "¿Dónde está la sección de…?", 122: "¿En qué planta está?", 128: "Un CD", 129: "Un póster",
    130: "Una entrada de concierto", 131: "Unos auriculares", 133: "Un videojuego", 137: "Un termo",
    141: "Turismo, negocios, estudios", 142: "Bienvenidos a bordo", 144: "Está al fondo, a la derecha",
    145: "Está delante, a la izquierda", 149: "Ponga el móvil en modo avión", 150: "Ponga el respaldo en posición vertical",
    151: "Pliegue su mesita", 152: "Suba la persiana de la ventanilla", 154: "¿Me puede traer un café?",
    155: "¿Tendría unos auriculares?", 156: "No tengo manta", 157: "Mi pantalla no funciona", 159: "¿Adónde vamos?",
    162: "¿Está lejos?", 163: "¿Cuánto cuesta el trayecto?", 164: "¿Puede abrir el maletero?", 170: "Hay atasco",
    172: "Puede dejarme aquí", 173: "Ya hemos llegado", 177: "¿Tiene cambio de…?", 179: "Quisiera un billete para…",
    180: "Un billete de ida, por favor", 181: "Un billete de ida y vuelta, por favor", 184: "El próximo tren sale a las…",
    188: "¿De qué andén sale?", 189: "¿Un billete en primera clase?", 190: "¿Un billete en segunda clase?",
    191: "¿Puede ser de ventanilla?", 192: "¿Puede ser de pasillo?", 193: "No hay asientos asignados",
    198: "Perdone, señor", 201: "Busco…", 207: "Siga recto", 210: "Dé la vuelta", 211: "Cruce el puente",
    213: "Está justo enfrente", 216: "Gracias, es usted muy amable", 219: "¿Cómo se va a…?",
    220: "¿Qué línea tengo que coger?", 225: "El autobús", 227: "El tren de cercanías", 229: "Coja el autobús",
    230: "Coja el metro", 231: "Coja la línea…, dirección…", 232: "Vaya dirección…", 233: "Bájese en la estación…",
    234: "Haga transbordo en la estación…", 235: "Bájese en la parada…", 236: "Coja la salida…",
    239: "¿Cuánto dura la visita?", 240: ("¿En qué sala están Las Meninas?", "Dans quelle salle sont Les Ménines ?"),
    241: "¿En qué planta está la exposición?", 246: "La sesión empieza a las…", 248: "¿La película está subtitulada?",
    249: "Me gustaría sentarme al fondo", 253: "¿Es accesible en silla de ruedas?", 255: "¡El siguiente!",
    256: "El último acceso es a las cinco y media", 258: "Tengo una reserva a nombre de…",
    260: "¿Tiene mesa en la terraza?", 262: "Aquí tiene la carta", 264: "¿Ya han elegido?", 265: "Voy a tomar…",
    266: "Para mí, …", 267: "¿Cuál es el plato del día?", 268: "¿Cómo quiere la carne?",
    269: "¿Poco hecha, al punto o muy hecha?", 272: "¿Me trae un poco de pan?", 273: "¿Este plato lleva gluten?",
    276: "¿Pica?", 278: "Una jarra de agua, por favor", 279: "¿Puedo ver la carta de vinos?",
    281: "La carne está poco hecha", 283: "No he pedido esto", 285: "No me han traído la bebida",
    287: "Se lo traigo enseguida", 288: "¿Qué tal todo?", 289: "¿Van a tomar postre?", 291: "La cuenta, por favor",
    293: "Ahora le traigo la cuenta", 295: "Lo compruebo enseguida", 296: "¿Va a pagar con tarjeta?",
    298: "Claro, siéntese", 299: "Ahora les traigo la carta", 300: "Voy a tomar un café",
    301: "Quisiera un chocolate caliente", 302: "¿Algo más?", 304: "Ahora se lo traigo", 308: "Un zumo de naranja",
    310: "Una copa de vino", 311: "¿Tienen wifi?", 312: "Los servicios están en el sótano", 315: "Aquí tiene la cuenta",
    316: "¿Su tarjeta es sin contacto?", 317: "¿Le toca a usted?", 318: "¿Qué va a ser?", 319: "¿Qué le pongo?",
    320: "Póngame…", 321: "Una barra de pan, por favor", 322: "Voy a pedir un menú", 323: "¿Alguna cosa más?",
    324: "¿Eso es todo?", 326: "Una napolitana de chocolate", 327: "Un éclair de chocolate", 328: "Una porción de tarta",
    331: "Un bollo brioche", 332: "Una barra bien hecha", 333: "Una barra poco hecha", 334: "¿Se lo envuelvo?",
    335: "Es para comer ahora", 336: "¿Me da una servilleta?", 339: "Deme…", 342: "Una bandeja de…", 345: "Un plátano",
    349: "Unas uvas", 351: "Una patata", 354: "Un pimiento", 355: "Un champiñón", 357: "Tengo una reserva a nombre de…",
    360: "¿Puedo dejar mi equipaje aquí?", 361: "Déjelas en la consigna", 362: "Tiene la habitación…",
    363: "Está en la primera planta", 364: "Está en la segunda planta", 372: "Se me ha acabado el jabón",
    373: "La habitación no es como en las fotos", 374: "¿En qué puedo ayudarle?", 376: "Subimos enseguida",
    377: "¿Me podría dar…?", 381: "Un secador de pelo", 383: "¿Tiene un plano del barrio?", 384: "¿Hay… por aquí cerca?",
    385: "¿Sabe dónde puedo encontrar…?", 386: "¿Me puede recomendar…?", 388: "¿Cuál es la estación de metro más cercana?",
    389: "¿Hay un autobús al aeropuerto?", 390: "¿Qué autobús me lleva a…?", 391: "Quisiera quedarme una noche más",
    393: "Tengo que cancelar mi última noche", 394: "Tengo que irme hoy", 395: "Ya he llegado",
    399: "La llave está en la caja de seguridad", 400: "¿Cuál es el código?", 401: "El código es…", 402: "¿Todo bien?",
    404: "Todo perfecto", 407: "… está en el armario", 411: "¿Hay plancha?", 412: "¿Tiene secador de pelo?",
    413: "¿Dónde está el mando a distancia?", 414: "¿No hay sacacorchos?", 419: "¿Cómo se enciende la cafetera?",
    420: "¿Dónde se tira la basura?", 421: "Llego enseguida", 424: "¿Podemos invitar a unos amigos?",
    425: "¿Podemos aparcar delante?", 426: "¿Nos puede dar una llave más?", 427: "¿Podríamos quedarnos hasta mediodía?",
    431: "He dejado las llaves en la caja", 432: "Gracias por su hospitalidad", 437: "¡Llamen a los bomberos!",
    441: "¡Llamen a una ambulancia!", 443: "Me he hecho daño", 445: "He perdido el pasaporte",
    446: "Me han robado la cartera", 447: "Me han quitado el bolso", 448: "Me han robado el móvil",
    449: "Ayúdeme, por favor", 454: "El dolor de garganta", 455: "El dolor de cabeza", 460: "Un antidiarreico",
    461: "Pastillas para la garganta", 465: "Me duele el estómago", 469: "Tengo la nariz taponada", 471: "Tengo náuseas",
    473: "Tengo alergia al polen", 474: "Tengo anginas", 476: "Tiritas", 478: "Crema solar", 479: "Una venda",
    481: "Sí, es para mí", 484: "¿Desde cuándo le duele?", 497: "Me moquea la nariz", 498: "Vamos a tomarle la tensión",
    499: "Vamos a tomarle la temperatura", 500: "Vamos a auscultarle", 501: "Vamos a mirarle la garganta",
    505: "Desvístase", 509: "Necesitamos hacerle un análisis de sangre", 511: "Manténgase abrigado",
    513: "Está muy bueno", 514: "Está delicioso", 518: "Está demasiado salado", 519: "Está demasiado dulce",
    520: "Está ácido", 521: "Está amargo", 522: "Pica demasiado", 523: "¿Qué lleva?", 525: "¿Lleva gluten?",
    527: "¿Lleva cerdo?", 531: "¿Qué bebida es esta?", 532: "¡Es precioso!", 533: "¡Qué vistas tan bonitas!",
    534: "¡Excepcional!", 540: "Es raro", 543: "Es más bonito en las fotos", 544: "No me esperaba esto",
    546: "Me lo imaginaba más grande", 547: "Es tranquilo", 551: "Hace buen tiempo", 555: "Hace frío",
    559: "¡No para de llover!", 564: "Tengo frío", 566: "Me muero de frío", 571: "No es caro", 574: "Es un poco caro",
    575: "No es nada barato", 576: "Es muy caro", 577: "Es una ganga", 578: "Es una oferta muy buena",
    579: "Es demasiado bueno para ser verdad", 580: "Merece mucho la pena",
    586: "Tenía pensado gastar menos en esto", 589: "Lo he visto más barato en otro sitio",
    595: "Rosa", 597: "Marrón", 607: "Azul marino", 614: "Rosa pálido", 615: "Amarillo flúor",
    724: "Una tienda de alimentación", 729: "Una tienda de electrónica", 740: "Un ayuntamiento", 741: "Una comisaría",
    745: "Un cajero automático", 753: "Un zoo", 758: "Un aparcamiento", 759: "Unos aseos públicos",
}

# menus en français, dans l'ordre de content.json : section -> onglets -> (label, [sous-pages (nom, intro, groupes)])
FR = [
  [("Indispensables", [(None, "Les expressions à connaître absolument", ["Saluer", "Prendre congé", "Demandes", "Incompréhension", "Doutes"])]),
   ("Courantes", [(None, "Les expressions que les Espagnols utilisent au moins 10 fois par jour", ["Salutations", "Accord et approbation", "Surprise"])]),
   ("Dépannage", [(None, "Les expressions pour te sortir d'affaire", ["Besoins", "Orientation", "Aide", "Paiement"])])],
  [("Vêtements", [("Choisir", "Trouve les vêtements que tu veux", ["En entrant dans le magasin", "Vêtements classiques", "Chaussures", "Sous-vêtements"]),
                  ("Essayer et acheter", "Trouve les vêtements que tu veux", ["Éviter le vendeur", "Essayer", "Acheter"])]),
   ("Souvenirs", [(None, "Achète des souvenirs et essaie de marchander", ["En entrant dans la boutique", "Les souvenirs", "Marchander", "À propos du produit"])]),
   ("Culture", [(None, "Achète ce dont tu as besoin, dans des magasins comme El Corte Inglés", ["Chercher quelque chose", "Rayons", "Électronique", "Autres produits"])])],
  [("En avion", [(None, "Monte dans l'avion en toute confiance", ["Avant d'embarquer", "Accueil de l'hôtesse", "Consignes", "Demandes"])]),
   ("En taxi", [(None, "Parle avec ton chauffeur de taxi", ["La destination", "Questions et demandes", "Pendant le trajet", "L'arrivée", "Le paiement"])]),
   ("En train", [(None, "Achète tes billets", ["La destination", "Horaires", "Détails", "Le paiement"])])],
  [("Le chemin", [(None, "Demande ton chemin dans la rue", ["Demander son chemin", "Les repères", "Indiquer le chemin", "Avant de se quitter"])]),
   ("En métro", [(None, "Repère-toi dans les transports", ["Trouver la station", "Les transports", "Indications"])]),
   ("Sorties", [(None, "Trouve des informations", ["Au musée", "Au cinéma", "Aux monuments"])])],
  [("Le restaurant", [("Commander", "Commande ton repas au restaurant", ["L'arrivée", "La commande", "La viande", "Demandes"]),
                      ("Boissons et addition", "Commande ton repas au restaurant", ["Les boissons", "Indications", "La fin du repas"])]),
   ("Le café", [(None, "Commande un café en terrasse", ["L'arrivée", "La commande", "Autres services", "Le paiement"])]),
   ("La boulangerie", [(None, "Commande ton pain comme un Espagnol", ["L'arrivée", "La commande", "Les produits", "Détails"])]),
   ("Le marché", [(None, "Achète des produits frais", ["La commande", "Quantités", "Fruits", "Légumes"])])],
  [("À l'hôtel", [("Arrivée et chambre", "Gère ton séjour", ["L'arrivée", "La chambre", "Problèmes", "Solutions"]),
                  ("Services", "Gère ton séjour", ["Équipements", "Services et conseils", "Transport", "Imprévus"])]),
   ("En Airbnb", [("Arrivée", "Gère ton séjour", ["L'arrivée", "Le suivi", "Où sont les choses", "Objets"]),
                  ("Pendant le séjour", "Gère ton séjour", ["Problèmes et mode d'emploi", "Permissions", "Demandes spéciales", "Au revoir"])])],
  [("Urgences", [(None, "Demande de l'aide en cas d'urgence", ["Urgences", "Insécurité", "Affaires personnelles", "Aide"])]),
   ("À la pharmacie", [("Médicaments et symptômes", "Achète ce qu'il te faut à la pharmacie", ["Médicaments (1)", "Médicaments (2)", "Douleurs", "Symptômes"]),
                       ("Maladies et conseils", "Achète ce qu'il te faut à la pharmacie", ["Maladies", "Pour la peau", "Questions", "Indications"])]),
   ("Chez le médecin", [(None, "", ["Diagnostic", "Consignes"])])],
  [("Nourriture", [(None, "Donne ton avis sur la cuisine locale", ["J'aime", "Je n'aime pas", "Saveurs", "Ingrédients et régimes"])]),
   ("Lieux", [(None, "Donne ton avis sur les lieux que tu visites", ["Impressions positives", "Impressions négatives", "Descriptions", "Noms"])]),
   ("Météo", [(None, "Décris le temps qu'il fait pendant ton voyage", ["Beau temps", "Mauvais temps", "Plaintes", "Sensations", "Prévisions"])]),
   ("Prix", [(None, "Donne ton avis sur les prix, et surveille ton portefeuille", ["Pas cher", "Cher", "Désaccord", "Comparer"])])],
  [("Couleurs", [(None, "Apprends les couleurs", ["Classiques", "Neutres", "Autres", "Nuances", "Spéciales"])]),
   ("Nombres", [("0-19", "Compte jusqu'à 19", ["0 à 9", "10 à 19"]), ("20-39", "Compte jusqu'à 39", ["20 à 29", "30 à 39"]),
                ("40-59", "Compte jusqu'à 59", ["40 à 49", "50 à 59"]), ("60-79", "Compte jusqu'à 79", ["60 à 69", "70 à 79"]),
                ("80-1000", "Compte jusqu'à 100", ["80 à 89", "90 à 99", "100 / 1000"])]),
   ("La ville", [("Commerces et transports", "Apprends les lieux de la ville", ["Alimentation", "Commerces", "Transports"]),
                 ("Services et loisirs", "Apprends les lieux de la ville", ["Services", "Sports", "Loisirs", "Autres lieux"])])],
]


def main():
    C = json.load(open(os.path.join(ROOT, "content.json"), encoding="utf-8"))
    n = 0
    for si, s in enumerate(C["sections"]):
        for ti, tab in enumerate(s["tabs"]):
            label, views_fr = FR[si][ti]
            tab["label"] = label
            views = tab.get("subs", [tab])
            assert len(views) == len(views_fr), (s["name"], tab["name"])
            for v, (vname, intro, groups) in zip(views, views_fr):
                if vname is not None: v["name"] = vname
                v["intro"] = intro
                v["tips"] = []
                assert len(v["groups"]) == len(groups), (s["name"], tab["name"], v["name"])
                for g, gl in zip(v["groups"], groups):
                    g["label"] = gl
                    for p in g["phrases"]:
                        o = OVR.get(n, p["es"])
                        es, fr = (o if isinstance(o, tuple) else (o, p["fr"]))
                        q = {"fr": es, "es": fr, "pr": pron(es)}
                        for k in ("icon", "num", "who"):
                            if k in p: q[k] = p[k]
                        q["audio"] = ["tts", n]
                        p.clear(); p.update(q)
                        n += 1
            if "subs" in tab: tab["tips"] = []
    C["paris"] = []; C["sobre"] = None; C["credits"] = []
    C["learn"] = "es"
    out = os.path.join(ROOT, "content-es.json")
    json.dump(C, open(out, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(n, "phrases ->", out)


if __name__ == "__main__":
    main()
