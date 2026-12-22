# Guía de supervivencia en Francia · Evoala

Application web du fascicule de survie Evoala : les phrases utiles pour voyager en France, avec traduction, prononciation écrite et audio.
Deux langues d'interface : espagnol (par défaut) et anglais (sélecteur ES / EN sur le billet de l'accueil).

## Ouvrir l'appli

Pour regarder l'affichage, il suffit de servir le dossier, par exemple :

```
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000. (Ouvrir `index.html` directement depuis le disque ne marche pas : le navigateur bloque le chargement des fichiers JSON.)

## Organisation des fichiers

| Fichier / dossier | Contenu |
|---|---|
| `index.html` | Page d'entrée |
| `app.js` | Tout l'affichage : accueil (sommaire), pages de phrases, Guía de Paris, recherche, audio, langue |
| `auth.js` | Comptes (Firebase) : création de compte, connexion e-mail ou Google, sauvegarde de la langue et de la dernière page. Actif seulement sur le site Netlify |
| `app.css` | Les styles (les couleurs principales sont en haut du fichier) |
| `content.json` | Contenu en espagnol : sections, phrases (`fr`, `es`, `pr` = prononciation), datos culturales, Guía de Paris |
| `content-en.json` | Même structure, version anglaise (traductions et prononciations pour anglophones) |
| `worker.js` | Le petit serveur Cloudflare : reconnaissance vocale, contenu réservé aux acheteurs, récepteur Hotmart |
| `sw.js`, `manifest.webmanifest`, `img/app/` | Appli installable et mode hors ligne : réseau d'abord, sinon la copie du téléphone ; les audios sont gardés pour les pages déjà ouvertes. Test : `python3 tools/test_offline.py` |
| `ui.json` | Correspondance entre les sections et leurs icônes |
| `img/icons/` | Illustrations des phrases (une planche par page, une image tous les 96 px) |
| `img/paris/` | Photos de la Guía de Paris |
| `img/ui/` | Logo, icônes des sections et du menu |
| `snd/` | Audios des phrases (un fichier par page du guide) |

## Modifier le contenu

- **Corriger une phrase, une traduction ou une prononciation :** dans `content.json` (espagnol) et `content-en.json` (anglais).
- **Changer un texte de l'interface (boutons, titres) :** dans `app.js`, objet `TXT` (une partie `es`, une partie `en`).
- **Changer les couleurs :** variables en haut de `app.css`.

## Vente avec Hotmart : version gratuite et version complète

Toutes les demandes passent par `worker.js`, qui envoie :
- **à tout le monde** : les pages gratuites (Esenciales › Indispensables, Transporte › En el taxi, Comida › El restaurante › Pedir, Imprevistos › Emergencias) et toute la Guía de Paris. Les autres pages s'affichent avec un cadenas et le bouton « Comprar la guía ».
- **aux acheteurs** : tout le contenu et tous les audios.

Pour changer les pages gratuites : `FREE` et `FREE_SND` en haut de `worker.js`.
Pour mettre le lien de paiement : `CHECKOUT` en haut de `app.js`.

**Qui est acheteur ?** Un document Firestore `entitlements/{e-mail en minuscules}` avec le champ `survie = true`.
Hotmart l'écrit tout seul via `/api/hotmart` (achat approuvé → accès, remboursement ou chargeback → plus d'accès).
On peut aussi l'ajouter à la main dans la console Firebase (par exemple pour un testeur).
La personne doit se connecter avec cet e-mail ; un compte e-mail/mot de passe doit avoir confirmé son adresse.

Secrets Cloudflare (Worker → Settings → Variables and Secrets) : `HOTMART_HOTTOK`, `FIREBASE_SA` (clé de service JSON), `HOTMART_PRODUCT_ID` (facultatif).

Formulaire « Escríbenos » (menu du compte) : `/api/contact` envoie un e-mail avec Cloudflare Email Routing (liaison `MAIL` dans wrangler.jsonc). `CONTACT_TO` (variable dans wrangler.jsonc, evoalafrench@gmail.com) = l'adresse qui reçoit, vérifiée dans Email Routing ; `CONTACT_FROM` facultatif (par défaut app@evoala.net). « Répondre » écrit directement à l'utilisateur. Réservé aux comptes à l'e-mail confirmé, 5 messages par heure.

Règles Firestore :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /entitlements/{email} {
      allow read: if request.auth != null && request.auth.token.email_verified == true
                  && request.auth.token.email.lower() == email;
      allow write: if false;
    }
  }
}
```

## Décors du jeu d'Evo (juego.html)

Le décor et les obstacles suivent la page d'où l'on lance l'exercice : `THEME_OF` (page → décor) et `THEMES` dans `juego.html`.
Il y a un décor par onglet du guide (28 au total) ; les toits de Paris servent pour Parisinas et pour « Mis listas ».

## Laboratorio (lab/)

Prototypes d'activités, séparés de l'appli. Servi sur **lab.evoala.net** (et sur l'adresse workers.dev, dossier /lab/, pour l'aperçu), jamais sur app.evoala.net ; pages marquées « noindex ».
- `lab/index.html` : la liste des activités (tableau `ACTS`, avec un statut : Prototipo / En prueba / Lista para la app).
- `lab/lab.js` : outils communs (phrases et audios du guide, choix du thème, illustration).
- `lab/act/` : une page par activité (Memory, Escucha y elige…).
- `lab/parcours/` : mode Parcours, test des récompenses (« El jardín de palabras ») : hub « El camino » (catégories › sous-catégories › lots de 5 mots au plus), séries de 15 activités (Avancer), fin de série (sachet → cartes → le rond du sentier fleurit) et « Mi colección » (cartes-mots, 3 par ligne). Après une série, un mot est au niveau 1 (« Aprendida ») ; les niveaux suivants se gagnent avec « Repasar » (Evo propose les mots du jour, répétition espacée) et donnent une médaille sur la carte : Bronce (J+1), Plata (J+3), Oro « Dominada » (J+7), Maestro (J+14). Seules les activités de Découverte sont réelles (mode `?parcours=1`) ; les autres sont simulées. L'ordre des activités est provisoire (chantier A). Progression sur l'appareil (`localStorage` « evolab-parcours-v2 ») ; outil « Avanzar 1 día » pour tester.

## Version « apprendre l'espagnol » (es.evoala.net)

Même appli, pour les francophones qui apprennent l'espagnol d'Espagne. Elle s'active sur une adresse qui commence par `es.` (es.evoala.net), ou sur n'importe quelle adresse de l'appli avec `?es` à la fin (le choix reste sur l'appareil ; `?fr` pour revenir).
- `es-mode.js` : détecte la version espagnole (chargé avant `app.js` et dans `juego.html`) ; en aperçu, les données du téléphone restent séparées de la version française.
- `content-es.json` : phrases en espagnol d'Espagne, traductions françaises, prononciation écrite pour francophones. **Ne pas le modifier à la main** : il est fabriqué par `python3 tools/build_es.py` à partir de `content.json` (à relancer après une modification de `content.json`). Les phrases adaptées à l'Espagne sont dans `OVR`, les menus en français dans `FR`.
- `tools/pron_es.py` : les règles de la prononciation écrite (syllabe accentuée en MAJUSCULES, th, kh, rr…).
- Audio : mp3 fabriqué par le serveur (`/api/tts`, voix « carina », espagnol d'Espagne, Deepgram Aura 2 sur Workers AI, environ 0,03 $ pour 1000 caractères) ; voix du téléphone si le serveur ne répond pas. Reconnaissance vocale du jeu en espagnol (`/api/stt?lang=es`).
- Pas de Guía de Paris, pas d'astuces culturelles, pas de comptes ; interface en français ; décors du jeu avec panneaux en espagnol.
