# Site Dimitri Rouire — règles pour Claude

Site statique (HTML/CSS/JS, sans outil de build) publié sur GitHub Pages à l'adresse dimitrirouire.fr (le fichier `CNAME` doit rester `dimitrirouire.fr`, DNS chez OVH). Chaque modification poussée sur `main` est en ligne en 1 à 2 minutes. Même fonctionnement que le site Dimitri Finance (`dimitrifinance/site-dimitrifinance`), mais marque, listes et DA séparées : ne jamais mélanger les deux.

## Structure
- `assets/style.css` : la DA du site (classes préfixées `dr-`).
- `assets/site.js` : en-tête, pied de page, formulaires d'accès (prénom + email), déblocage des outils.
- `assets/config.js` : adresses des formulaires Brevo, liens des fichiers, réseaux sociaux.
- `<slug>/index.html` : une page par lead magnet, à la racine. Chaque page déclare sa profondeur dans `<body data-root="../">`.
- `emails/` : HTML des emails Brevo de chaque séquence (à coller dans Brevo, pas servis par le site).

## DA
Apple : fond blanc (même en mode sombre), typo système (-apple-system / SF Pro, Inter en secours), encre #1d1d1f, gris #6e6e73, panneaux #f5f5f7, bleu #0071e3 pour liens et bouton principal, boutons pilule. Chiffres grands et lisibles, ils passent en vidéo. Pas de dégradés ni d'effets « générés ». Tutoiement. Ne jamais montrer de tracé GPS, de carte ni rien qui révèle d'où part Dimitri.

## Deux types de lead magnets
1. **Outil en ligne** (ex. `simulateur-velo/`) : `<slug>/index.html` est une page d'inscription courte et centrée, avec `<body data-landing>` (aucun menu ni lien sortant : seulement le nom, et les pages légales qui s'ouvrent dans un nouvel onglet ; la seule action possible est l'inscription) (icône, titre, une phrase, « Où est-ce que je t'envoie l'accès ? », prénom + email, mention RGPD sous le bouton). Formulaire `<form class="dr-form" data-ressource="<slug>" data-gate data-next="outil/">` : après l'inscription, redirection vers `<slug>/outil/` (en gardant `?src=`). `<slug>/outil/` renvoie vers l'inscription si l'accès n'est pas mémorisé dans le navigateur. La page d'inscription s'affiche TOUJOURS, même si le navigateur a déjà l'accès (exigence de Dimitri : le lien de la vidéo doit montrer le formulaire) ; seul le lien `?acces=1` de l'email de livraison saute l'inscription.
2. **Fichier** (Sheets, PDF) : même formulaire sans `data-gate`, et le lien du fichier dans `files` de `config.js` : un bouton « Télécharger » s'affiche après l'inscription.

## Ajouter un lead magnet
1. Brevo : créer la liste « LM · <nom> » ; dupliquer le formulaire « Site DR - LM … », cocher « Abonnés Dimitri Rouire » + la nouvelle liste, copier l'adresse `https://…sibforms.com/serve/…`. Le formulaire doit avoir les champs EMAIL, PRENOM et les champs cachés RESSOURCE et SOURCE.
2. Créer `<slug>/index.html` sur le modèle du type choisi.
3. `assets/config.js` : `"<slug>": "<adresse sibforms>"` dans `forms.byResource` (+ `files` si c'est un fichier).
4. Ajouter une carte sur l'accueil (`index.html`).
5. Brevo > Automatisations : déclencheur « Ajouté à la liste LM · <nom> », emails de `emails/` (accès tout de suite, puis épisode de la série, puis question). Ne jamais cibler sur l'attribut RESSOURCE (écrasé à chaque inscription), toujours sur les listes.
6. Provenance : lien de la vidéo avec `?src=<nom-video>` (attribut SOURCE, garde la dernière provenance).
7. Toujours tester avec une fausse inscription avant d'annoncer le lien.

## Règles
- Jamais d'adresse postale ni de SIRET sur le site.
- Pas de faux témoignages ni de chiffres inventés. Les résultats des simulateurs sont présentés comme des ordres de grandeur.
- Ne jamais renommer un slug déjà donné dans une description YouTube.
