<div align="center">

# MADATERRA

**Immo · Services · Transport**

Site vitrine de **MADATERRA IMMO SERVICE & TRANSPORT**, société basée à Ambohimangakely (Antananarivo, Madagascar).
Une seule équipe pour quatre métiers : immobilier, assistance administrative, transport et produits locaux.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Resend](https://img.shields.io/badge/E--mails-Resend-3F5E45)

<br />

<img src="docs/captures/accueil.jpg" alt="Page d'accueil de MADATERRA : allée des baobabs au crépuscule, titre « Vos biens, vos démarches et vos produits, bien accompagnés »" width="100%" />

</div>

---

## Sommaire

- [Présentation](#présentation)
- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Démarrage rapide](#démarrage-rapide)
- [Configuration des e-mails](#configuration-des-e-mails)
- [Scripts](#scripts)
- [Architecture](#architecture)
- [Système de design](#système-de-design)
- [Modifier le contenu](#modifier-le-contenu)
- [Déploiement](#déploiement)
- [Crédits](#crédits)

## Présentation

MADATERRA accompagne particuliers et professionnels dans leurs projets à Madagascar :

| Service | En bref |
| --- | --- |
| **Agence immobilière** | Vente, location, gestion locative, recherche de biens. |
| **Assistance administrative** | Constitution et suivi de dossiers, démarches auprès des administrations. |
| **Transport et logistique** | Transport de marchandises et de personnes, livraisons. |
| **Produits locaux** | Approvisionnement des restaurants, supermarchés et professionnels en produits d'ici. |

Le site présente ces métiers, la démarche de l'entreprise (écoute, proposition, suivi) et permet d'envoyer un **message** ou une **demande de devis** qui arrive directement par e-mail.

## Aperçu

<table>
  <tr>
    <td width="50%"><img src="docs/captures/services.jpg" alt="Explorateur interactif des quatre services" /></td>
    <td width="50%"><img src="docs/captures/a-propos.jpg" alt="Page À propos, vue d'Antananarivo et du Rova" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Explorateur des services</sub></td>
    <td align="center"><sub>Page À propos</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/captures/devis.jpg" alt="Formulaire de demande de devis" /></td>
    <td width="50%" align="center"><img src="docs/captures/mobile.jpg" alt="Accueil et menu sur mobile" width="80%" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Demande de devis</sub></td>
    <td align="center"><sub>Version mobile et menu plein écran</sub></td>
  </tr>
</table>

## Fonctionnalités

- **Pages** : accueil, services (vue d'ensemble et une page par service), à propos, contact, demande de devis, mentions légales, page 404.
- **Formulaires de contact et de devis** traités par des *Server Actions* :
  - validation côté serveur, messages d'erreur accessibles, valeurs conservées en cas d'erreur ;
  - référence unique pour chaque devis (`MT-AAAAMMJJ-XXXX`) ;
  - lien direct vers un service pré-sélectionné (`/devis#service=immobilier`) ;
  - protection anti-spam : champ piège, délai minimal de saisie, limite de 5 envois par IP toutes les 10 minutes ;
  - accusé de réception facultatif envoyé au client.
- **Design plein écran** : photos de Madagascar en en-tête, en-tête transparent qui devient opaque au défilement.
- **Animations douces** : loader au premier chargement, apparitions au défilement, transitions entre pages, survols. Elles sont désactivées automatiquement si l'utilisateur préfère réduire les animations.
- **Responsive** : du mobile (375 px) au grand écran, avec un menu mobile plein écran.
- **Accessibilité** : navigation au clavier (onglets de services pilotables aux flèches, FAQ, menu fermable par Échap), focus visibles, textes alternatifs, libellés pour lecteurs d'écran.
- **Référencement** : métadonnées par page, `sitemap.xml` et `robots.txt` générés, pages pré-rendues en statique.

## Stack technique

| Domaine | Outil |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, Server Actions) |
| Interface | React 19, TypeScript |
| Styles | Tailwind CSS 4 et une couche de composants CSS maison |
| Icônes | [Lucide](https://lucide.dev) |
| E-mails | [Resend](https://resend.com) |
| Polices | Grandstander (titres), Figtree (texte), via `next/font` |
| Qualité | ESLint (`eslint-config-next`), TypeScript strict |

## Démarrage rapide

**Prérequis** : Node.js 20.9 ou plus récent, npm.

```bash
# 1. Installer les dépendances
npm install

# 2. Créer le fichier de configuration local
cp .env.example .env.local

# 3. Lancer le serveur de développement
npm run dev
```

Le site est alors disponible sur [http://localhost:3000](http://localhost:3000).

> Sans configuration e-mail, les formulaires fonctionnent quand même en développement : les messages sont affichés dans la console du serveur (« mode test »).

## Configuration des e-mails

Les messages et les demandes de devis sont envoyés avec Resend. Toutes les variables sont décrites dans [`.env.example`](.env.example).

| Variable | Obligatoire | Rôle |
| --- | :---: | --- |
| `RESEND_API_KEY` | ✅ | Clé API Resend. |
| `EMAIL_DESTINATAIRE` | ✅ | Adresse qui reçoit les messages et les devis. |
| `EMAIL_DESTINATAIRE_DEVIS` | | Adresse dédiée aux devis (sinon `EMAIL_DESTINATAIRE`). |
| `EMAIL_EXPEDITEUR` | | Expéditeur sur un domaine vérifié chez Resend, ex. `Madaterra <site@madaterra.mg>`. |
| `EMAIL_ACCUSE_RECEPTION` | | `oui` pour envoyer un accusé de réception au client (nécessite `EMAIL_EXPEDITEUR`). |
| `NEXT_PUBLIC_SITE_URL` | | URL publique du site, utilisée pour le sitemap et les métadonnées. |

**Étapes de mise en service**

1. Créer un compte sur [resend.com](https://resend.com) et générer une clé API.
2. Renseigner `RESEND_API_KEY` et `EMAIL_DESTINATAIRE`.
3. Pour écrire à n'importe quelle adresse (et activer l'accusé de réception), vérifier le domaine de l'entreprise dans Resend puis renseigner `EMAIL_EXPEDITEUR`.

> En production, si la configuration est absente, le visiteur voit un message l'invitant à réessayer ou à appeler, et l'erreur est enregistrée dans les journaux du serveur.

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement avec rechargement à chaud. |
| `npm run build` | Build de production. |
| `npm start` | Sert le build de production. |
| `npm run lint` | Analyse ESLint. |
| `npm run typecheck` | Vérification des types TypeScript. |
| `npm run verifier` | Types, lint et build en une commande (à lancer avant chaque mise en ligne). |

## Architecture

```text
madaterra/
├── proxy.ts                  Redirige les adresses sans langue
├── app/                      Routes (App Router)
│   ├── [lang]/               Toutes les pages, en /mg, /fr et /en
│   │   ├── page.tsx          Accueil
│   │   ├── services/         Vue d'ensemble + [slug] (une page par service)
│   │   ├── a-propos/
│   │   ├── contact/          Page, formulaire (client) et action serveur
│   │   ├── devis/            Page, formulaire (client) et action serveur
│   │   ├── mentions-legales/
│   │   ├── layout.tsx        Structure commune : loader, en-tête, pied de page
│   │   └── template.tsx      Transition entre les pages
│   ├── sitemap.ts, robots.ts
│   ├── globals.css           Point d'entrée des styles
│   └── styles/               theme · base · mise-en-page · composants · entete · animations · loader
├── components/
│   ├── layout/               Header, Footer, Loader, Revelation, LogoMarque
│   ├── sections/             Briques de page : Section, HeroPhoto, Partage, Etapes, CarteContact
│   ├── services/             CarteService, ExplorateurServices
│   ├── formulaires/          Champs partagés, choix en pastilles, pied de formulaire
│   ├── accueil/, a-propos/   Sections propres à une page
│   └── ui/                   Petits composants : Fleche, Pastille, Surtitre, Faq, Coordonnees…
├── lib/
│   ├── contenu/              Tous les textes et données du site (un fichier par langue dans textes/)
│   ├── i18n/                 Langues, liens traduits, lecture des textes
│   ├── formulaires/          État, validation et anti-spam des formulaires
│   └── email.ts              Envoi des e-mails (Resend, mode test)
├── public/
│   ├── images/mada/          Photographies
│   └── decor/                Motifs SVG d'arrière-plan
└── docs/captures/            Captures d'écran du README
```

**Principes**

- **Contenu séparé de la présentation** : les textes vivent dans `lib/contenu/`, les composants se contentent de les afficher.
- **Composants serveur par défaut** : seuls les éléments interactifs (en-tête, FAQ, explorateur de services, formulaires, révélations au défilement) sont des composants client.
- **Briques réutilisables** : chaque page est un assemblage de `HeroPhoto`, `Section`, `SectionIntro`, `Partage`… pour un rendu homogène.
- **Logique serveur isolée** : validation, anti-spam et envoi d'e-mails dans `lib/`, appelés par les *Server Actions*.

## Système de design

| Couleur | Code | Usage |
| --- | --- | --- |
| ![](https://placehold.co/14x14/F6F0E2/F6F0E2.png) Crème | `#F6F0E2` | Fond du site |
| ![](https://placehold.co/14x14/FCF8EE/FCF8EE.png) Ivoire | `#FCF8EE` | Cartes |
| ![](https://placehold.co/14x14/D5DDCB/D5DDCB.png) Sauge pâle | `#D5DDCB` | Bordures, pastilles |
| ![](https://placehold.co/14x14/8FA68A/8FA68A.png) Sauge | `#8FA68A` | Accents doux |
| ![](https://placehold.co/14x14/3F5E45/3F5E45.png) Forêt | `#3F5E45` | Couleur principale, pied de page |
| ![](https://placehold.co/14x14/B8551F/B8551F.png) Argile | `#B8551F` | Boutons d'action, mots mis en valeur |
| ![](https://placehold.co/14x14/23241F/23241F.png) Encre | `#23241F` | Texte |

- **Structure de page** : photo plein écran → contenu sur fond crème → pied de page vert avec appel à l'action.
- **Composants CSS** (`app/styles/composants.css`) : `.bloc`, `.pastille`, `.surtitre`, `.bouton-*`, `.champ`, `.lien-fleche`, `.depliable`…
- **Pas de dégradés**, coins arrondis, décors légers (étoiles, courbes de niveau, baobab, soleil).

## Modifier le contenu

| Pour changer… | Fichier |
| --- | --- |
| Nom, adresse, téléphone, e-mail | `lib/contenu/site.ts` |
| **Tous les textes**, par langue | `lib/contenu/textes/mg.ts`, `fr.ts`, `en.ts` |
| Icônes, photos et ordre des services | `lib/contenu/services.ts` |
| Icônes et ordre des autres listes | `lib/contenu/accueil.ts`, `a-propos.ts`, `methode.ts`, `devis.ts` |

Un texte modifié dans une langue doit l'être dans les trois. Les fichiers ont la même structure : `npm run typecheck` signale un texte manquant. Dans les titres, `*les mots entre astérisques*` sont mis en couleur.

> ⚠️ Le téléphone et l'e-mail affichés valent encore « À COMPLÉTER » dans `lib/contenu/site.ts`.

## Langues

Le site existe en malgache (`/mg`), en français (`/fr`) et en anglais (`/en`).

- **Sélecteur** : `components/layout/SelecteurLangue.tsx`, dans l'en-tête (menu mobile sur téléphone). Il garde la page en cours et retient le choix un an (cookie `langue`).
- **Adresses sans langue** (`/services`) : `proxy.ts` redirige vers la langue choisie, sinon celle du navigateur, sinon le français.
- **Dans le code** : `getTextes()` et `getServices()` (`lib/i18n/serveur.ts`) côté serveur, textes passés en props aux composants client, liens internes avec `components/ui/Lien.tsx`.
- **E-mails** : l'équipe reçoit tout en français, avec la langue du visiteur ; l'accusé de réception part dans la langue du client.

## Déploiement

Le site se déploie sur toute plateforme compatible Next.js ([Vercel](https://vercel.com/new) recommandé) :

1. Importer le dépôt.
2. Définir les variables d'environnement de la section [Configuration des e-mails](#configuration-des-e-mails), dont `NEXT_PUBLIC_SITE_URL`.
3. Lancer le déploiement : la commande de build est `npm run build`.

Hébergement sur un serveur : `npm ci && npm run build && npm start` (port 3000 par défaut, à placer derrière un proxy HTTPS).

## Crédits

Photographies publiées sur [Unsplash](https://unsplash.com) : Sitraka Mamy Tantely Andriamialijaona, Brent Ninaber, Rafael Peier, Elle Leontiev, Noah Grossenbacher et Sandy Ravaloniaina. Le détail figure dans les mentions légales du site.

---

<div align="center">
<sub>© MADATERRA IMMO SERVICE & TRANSPORT. Tous droits réservés.</sub>
</div>
