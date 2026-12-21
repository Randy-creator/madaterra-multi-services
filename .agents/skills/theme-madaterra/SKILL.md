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

## Formes

- Conteneur : `max-w-6xl`, marges `px-5 md:px-8`, sections `py-14 md:py-20`.
- Page : fond crème dans un cadre sauge (`p-2 md:p-4`, `rounded-[2rem]`).
- Grands blocs : `rounded-[2rem]`. Cartes : `rounded-2xl`, bordure `sauge-pale`, ombre nulle ou très légère. Boutons : `rounded-xl`.
- Image principale : forme irrégulière, classe `.blob`.
- Vague SVG entre le hero et la section suivante, une seule fois par page.

## Composants

1. **Header** : logo rond + nom à gauche, liens au centre, bouton « Demander un devis » à droite ; menu repliable sur mobile.
2. **Hero** : grille 2 colonnes (texte à gauche, image blob à droite), une seule action principale.
3. **Atouts** : 4 colonnes, icône au trait `foret`, titre, une phrase.
4. **Bloc services** : panneau sauge, médaillons ronds, lien vers chaque page.
5. **Cartes** : image carrée à gauche, texte à droite (empilées sur mobile).
6. **Bloc vedette** : panneau sauge avec photo en arche à droite.
7. **Pied de page** : coordonnées + formulaire ou appel à contact.

## Images et icônes

- Photos à lumière chaude et naturelle, de préférence prises à Madagascar par l'entreprise. Toujours avec `next/image` et un `alt` en français.
- Icônes : `lucide-react`, trait 1.5, couleur `foret`.

## À ne pas faire

- Pas de dégradés, de fond noir, de néon ni d'animations d'apparition au défilement.
- Pas de chiffres, d'avis clients, de prix ou de certifications inventés.
- Ne jamais publier les données personnelles des statuts (numéros de CIN, dates de naissance, filiation, adresses privées).
- Ne pas copier les textes, le logo ou les photos de la maquette : seul son style sert de référence.

## Vérification avant de terminer

Affichage correct à 360 px, 768 px et 1280 px ; navigation au clavier avec focus visible ; `npm run build` sans erreur.
