---
name: theme-madaterra
description: Thème visuel du site vitrine MADATERRA (crème, vert sauge, orange, formes organiques) pour Next.js et Tailwind CSS v4. Utiliser ce skill dès qu'on crée ou modifie une page, un composant ou un style du site, même si le thème n'est pas mentionné.
---

# Thème MADATERRA

Ambiance : naturelle, chaleureuse, locale. Fond crème, grands blocs vert sauge, formes organiques, coins très arrondis, titres au tracé rond et dessiné. Le site parle de terre, de maisons et de produits locaux : éviter le style « startup tech ».

## Couleurs (seules autorisées)

| Token | Hex | Usage |
|---|---|---|
| `creme` | #F6F0E2 | fond principal |
| `ivoire` | #FCF8EE | cartes, champs |
| `sauge` | #8FA68A | cadre de page, blocs de section |
| `sauge-pale` | #D5DDCB | formes, pastilles d'icônes |
| `foret` | #3F5E45 | boutons secondaires, icônes, pied de page |
| `argile` | #B8551F | bouton principal uniquement |
| `encre` | #23241F | texte |

Contraste : sur `sauge`, texte `encre` (jamais blanc). Sur `foret` et `argile`, texte blanc. L'orange de la maquette est assombri pour que le texte blanc reste lisible.

## Typographie

- Titres : **Grandstander** 700/800, interligne 1.1, casse normale.
- Texte : **Figtree** 400/500/600, 16 à 18 px, interligne 1.6, 70 caractères par ligne au maximum.
- H1 : `text-4xl md:text-6xl` ; H2 : `text-3xl md:text-4xl` ; H3 : `text-xl`.

## Système unique (homogénéité avant tout)

Une page = **une photo sombre en haut, un contenu clair uniforme, une fin verte**. Rien d'autre ne change de fond.

- **Haut** : `HeroPhoto` plein écran (100svh accueil, 70 à 85svh ailleurs), voile plat `.voile`, header transparent par-dessus (`data-hero`).
- **Milieu** : toujours fond `creme`, sections `Section` (même espacement), titres `SectionIntro` toujours alignés à gauche, surtitre précédé de deux étoiles argile qui scintillent (`Etoiles`, jamais de trait), y compris sur l'accueil (la cliente a refusé la version centrée). Sur l'accueil, un mot clé du titre est en `.accent` (argile, sauge pâle sur photo), pas de surtitre dans le hero, et la photo du hero est `baobabs-crepuscule.jpg` (propre à l'accueil).
- **Fin** : le pied de page `foret` contient l'appel à l'action « Parlons de votre projet ». Pas d'autre bloc sombre dans la page.
- **Une seule carte** : `.bloc` (ivoire, bordure `sauge-pale`, arrondi 1.75rem). Les cartes services (`CarteService`) ont le même cadre avec la photo en haut.
- **Une seule pastille d'icône** : `.pastille` (sauge pâle, icône `foret`). **Un seul style de numéro** : `.numero` (argile).
- **Un seul cadre photo** dans le contenu : `.photo` via `Partage` (photo + texte, alterné gauche/droite). Pas de photo bord à bord hors hero.
- **Une seule liste** : `ListeCoches`.
- Toute la largeur est utilisée : `.container-site` va jusqu'à 100rem avec des marges fluides.

## Animations (mêmes règles partout, courbe `--courbe`)

- Apparition au défilement : `data-revele` (un élément) ou `data-revele-enfants` (une grille, cascade). Gérée par `components/layout/Revelation.tsx`, désactivée si « réduire les animations ».
- Survol / clic : `.bouton` se soulève puis s'enfonce ; `.bloc-anime` (cartes) se soulève, sa `.pastille` passe en vert foncé ; `.photo` zoome ; `.lien-fleche` souligné qui se dessine ; `.lien-nav` trait argile ; `.lien-pied` glisse.
- Ouverture / fermeture : `.depliable` + `data-ouvert` (FAQ `components/ui/Faq.tsx`, menu mobile).
- Changement de page : fondu (`app/template.tsx`).
- Ne pas mettre `bloc-anime` sur un formulaire ou la FAQ.

## Composants

- `components/layout/` : `SelecteurLangue`, `LangueProvider`, `Header` (transparent sur photo puis crème, menu mobile plein écran), `Footer` (appel à l'action + infos), `Loader` (rideau vert, baobab qui se dessine, une fois par session), `Revelation`, `LogoMarque`.
- `components/sections/` : `HeroPhoto`, `Section`, `SectionIntro`, `Partage`, `Etapes`, `CarteContact`.
- `components/services/` : `CarteService`, `ExplorateurServices`.
- `components/ui/` : `Etoiles`, `Surtitre`, `Pastille`, `Fleche`, `ListeCoches`, `Faq`, `Coordonnees`. Toujours les réutiliser plutôt que recopier leur balisage.
- `components/formulaires/` : `Champ`, `ChampsCaches`, `Confirmation`, `MessageErreur`, `PiedFormulaire`, `Choix`.
- Sections propres à une page : `components/accueil/`, `components/a-propos/`.
- Textes : `lib/contenu/textes/` (`mg.ts`, `fr.ts`, `en.ts`, même structure) ; jamais de texte en dur dans un composant, toujours dans les trois langues. Icônes, photos et ordre : `lib/contenu/`. Liens internes : `components/ui/Lien.tsx` (ajoute la langue). Les coordonnées s'affichent via `coordonnees` / `Coordonnees`, jamais recopiées.
- Styles : `app/styles/` (theme, base, mise-en-page, composants, entete, animations, loader) ; les classes maison restent dans `@layer components`.

## Contenu

- Chaque service (`services` dans `lib/contenu/textes/`) a : description, prestations, publics, éléments à préparer, situations d'exemple. Pas de chiffres, d'avis ni de prix inventés.

## Images

- Uniquement de vraies photos de Madagascar (`public/images/mada/`), à remplacer à terme par celles de l'entreprise. Toujours `next/image`, `alt` traduit (`images` dans `lib/contenu/textes/`), crédit dans les mentions légales. Option `cadrage` (object-position) par service si besoin.
- Pas d'illustrations décoratives ni de mascotte ; seul le logo (et le baobab du loader) est dessiné.

## À ne pas faire

- Pas de dégradés, de fond noir plein, de néon, de bandeau défilant ni d'éléments flottants. Le seul décor de fond est celui défini dans `app/styles/mise-en-page.css` et `public/decor/` (étoiles éparses sur le body + motif au trait par section, en alternance : courbes de niveau, baobab, soleil) ; ne pas en ajouter d'autre. Animations : uniquement celles de la section « Animations » ci-dessus.
- Pas de chiffres, d'avis clients, de prix ou de certifications inventés.
- Ne jamais publier les données personnelles des statuts (numéros de CIN, dates de naissance, filiation, adresses privées).
- Ne pas copier les textes, le logo ou les photos de la maquette : seul son style sert de référence.

## Vérification avant de terminer

Affichage correct à 360 px, 768 px et 1280 px ; navigation au clavier avec focus visible ; `npm run build` sans erreur.

## Formulaires et e-mails

- `/contact` (message) et `/devis` (demande de devis avec référence `MT-AAAAMMJJ-XXXX`). Les boutons « Demander un devis » mènent à `/devis` ; depuis un service : `/devis#service=<slug>` présélectionne le service.
- Envoi via Resend (`lib/email.ts`), destinataire défini par `EMAIL_DESTINATAIRE` (voir `.env.example` et README). Sans configuration : mode test (console) en dev, message d'échec en production.
- Champs : composants `Champ`, `ChampsCaches`, `Confirmation` (`components/formulaires/Champs.tsx`). Un `<select>` ou une case qui doit garder sa valeur après une erreur reçoit une `key` dépendant de la valeur envoyée.
