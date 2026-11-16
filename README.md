# DUNES — site commercial

Site vitrine autonome, en français et mobile-first, construit autour des textes et de la direction artistique extraits des deux documents DUNES : fond noir, texte blanc, accents or, titres serif de type Playfair Display, texte sans-serif de type Montserrat et grille entreprise en trois volets. La typographie est une correspondance visuelle suggérée par l’extraction PDF, pas une identification des métadonnées natives. Le site présente le programme d’afterwork daté, les offres et le formulaire de contact. Il peut être intégré à l’espace DUNES principal sous `/commercial/` ou déployé indépendamment sur GitHub Pages.

## Développement local

Depuis la racine du dépôt DUNES :

```sh
npm install
npm run dev
```

Le site intégré est accessible à `http://127.0.0.1:5173/commercial/` lorsque le serveur web principal est lancé. Pour démarrer uniquement le site commercial à la racine de son serveur :

```sh
npm --prefix commercial-site run dev
```

La compilation intégrée est exécutée par `npm run build` depuis la racine. Elle place le site dans `core/web/public/commercial`, ensuite servi avec le SPA principal.

## Formulaire e-mail EmailJS

GitHub Pages héberge des fichiers statiques : aucun serveur privé ne peut envoyer l’e-mail. Le formulaire utilise `@emailjs/browser` et `emailjs.sendForm()`. Les identifiants nécessaires ne sont pas inclus dans le code.

1. Créez un compte EmailJS et reliez le service d’e-mail autorisé par le propriétaire DUNES.
2. Créez un modèle e-mail. Configurez « To email » sur `sosthenegj@gmail.com`, conformément au document de spécification, et vérifiez explicitement cette destination avant d’activer le formulaire public.
3. Le formulaire envoie les variables `{{name}}`, `{{email}}`, `{{company}}`, `{{phone}}`, `{{service}}`, `{{inquiry}}` et `{{message}}`. Configurez `{{email}}` comme adresse de réponse du modèle. Le champ anti-robot `website` doit rester vide et ne pas être affiché dans le message.
4. Copiez `.env.example` vers `.env.local` pour le développement local et renseignez les valeurs fournies par le compte EmailJS. N’enregistrez pas `.env.local`.
5. Pour GitHub Pages, ajoutez les secrets de dépôt `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` et `VITE_EMAILJS_PUBLIC_KEY`. Le workflow `.github/workflows/deploy.yml` les injecte seulement au moment du build.
6. Après configuration, soumettez une demande test avec une adresse de réponse que vous contrôlez et confirmez sa réception à la destination configurée (vérifiez également les courriers indésirables).

Sans les trois identifiants EmailJS, le site s’affiche normalement mais le formulaire signale qu’il n’est pas encore configuré. Aucun faux message de succès n’est affiché. La clé publique EmailJS est visible dans le bundle de navigateur par conception ; configurez les limites, CAPTCHA/anti-abus et protections disponibles dans EmailJS avant le lancement.

## Publier dans `eoextrainer/DUNES-BASE`

Le paquet est préparé pour le dépôt `git@github.com:eoextrainer/DUNES-BASE.git`, mais aucun dépôt Git n’est présent dans l’espace de travail courant et aucun accès de déploiement n’a été utilisé pendant cette préparation.

Pour publier le paquet seul sur GitHub Pages :

1. Copiez **le contenu** de `commercial-site/` à la racine du dépôt `DUNES-BASE` (y compris `.github/workflows/deploy.yml`).
2. Activez GitHub Pages via **GitHub Actions** si ce n’est pas déjà la source configurée.
3. Ajoutez les trois secrets EmailJS ci-dessus et vérifiez leur destinataire et modèle.
4. Poussez les fichiers sur la branche `main`. Le workflow de dépôt construit `commercial-site` et publie le dossier `dist`.
5. Si un nom de dépôt différent est utilisé ou si le site est servi par un domaine personnalisé, ajustez `BASE_PATH` dans le workflow (`/<nom-du-repo>/` pour un sous-chemin GitHub Pages, `/` pour la racine).

La compilation locale autonome est `npm run build --prefix commercial-site`; son résultat statique est `commercial-site/dist`.

## Contenu et sources

Le contenu reprend les éléments explicitement extraits de la brochure et du programme DUNES : adresse `2 rue de Saint-Gobain, 37700 Saint-Pierre-des-Corps`; promesse « Un lieu. Des rencontres. De nouvelles possibilités. »; offre entreprise de `400 € HT / mois`, engagement de six mois, jusqu’à cinq collaborateurs, deux cours par semaine et par personne, trois afterworks supplémentaires, du 1er janvier au 30 juin 2027; créneaux fitness `10 h 45–11 h 30`, `12 h 30–13 h 30` et `18 h–19 h`; salle privative, location de salle, basketball; cinq thèmes RYZE (IA, communication & cohésion, prise de parole, anglais professionnel, bien-être physique au travail), proposés séparément de l’abonnement; programme complet et participants de l’afterwork du 6 novembre 2026; et partenaires cités. Le rose `#D95B96` n’est utilisé que pour Coppélia et le jaune `#FFD700` que pour la mention RYZE, conformément à leur rôle de couleurs de logo dans l’extraction. L’événement du 6 novembre est signalé comme passé. Les offres et modalités au-delà des informations publiées dans ces documents ne sont pas inventées; vérifiez dates, disponibilités et conditions avant lancement.

Les neuf vidéos du carrousel (trois défilés, trois basketball/fitness, trois rencontres professionnelles) sont chargées depuis les pages Pexels créditées ci-dessous. La première vidéo est choisie au hasard; chaque clip reste muet et est lu jusqu’à sa fin (`loop` désactivé) avant de choisir au hasard un clip différent. Les vidéos sont affichées sans recadrage (`object-fit: contain`), y compris les prises de vue portrait. Les vidéos Pexels sont lues en flux distant; le lecteur ne précharge que les métadonnées. Vérifiez le chargement mobile/la consommation de données ainsi que les conditions de licence au moment de publier. Les visuels sont des illustrations, pas des photographies attestant des lieux DUNES.

- Mode : [Traditional Fashion Show on Vibrant Stage — 34366735](https://www.pexels.com/video/traditional-fashion-show-on-vibrant-stage-34366735/), [Colorful Traditional Fashion Parade Outdoors — 37892126](https://www.pexels.com/video/colorful-traditional-fashion-parade-outdoors-37892126/), [Elegant Fashion Show Featuring Lavish Gown — 34730069](https://www.pexels.com/video/elegant-fashion-show-featuring-lavish-gown-34730069/)
- Basketball & fitness : [Men Playing Basketball — 5390845](https://www.pexels.com/video/men-playing-basketball-5390845/), [Youth Basketball Game on Outdoor Court — 36024128](https://www.pexels.com/video/youth-basketball-game-on-outdoor-court-36024128/), [Two People Working Out — 6455074](https://www.pexels.com/video/two-people-working-out-6455074/)
- Afterworks & réseau professionnel : [People Talking Together — 8716791](https://www.pexels.com/video/people-talking-together-8716791/), [People Shaking Hands — 7659711](https://www.pexels.com/video/people-shaking-hands-7659711/), [People Talking at a Business Conference — 8716785](https://www.pexels.com/video/people-talking-at-a-business-conference-8716785/)

## Vérifications avant lancement

- Renseigner les identifiants EmailJS et tester réellement la livraison (ce test nécessite l’accès au compte EmailJS du propriétaire).
- Confirmer que le destinataire du modèle correspond au contact DUNES souhaité; le document source EmailJS propose `sosthenegj@gmail.com`, tandis que le contexte de marque affiche `dunes.become@gmail.com`.
- Confirmer l’offre entreprise, les créneaux, la programmation future, les détails basketball/accueil des enfants, les tarifs hors offre décrite, le numéro de téléphone et les liens sociaux.
- Compléter le responsable de publication, le statut juridique, les mentions d’immatriculation et les informations RGPD (durée de conservation, base applicable et contact d’exercice des droits). Le site ne les invente pas.
- Vérifier l’usage commercial et le chargement des médias Pexels, puis tester la mise en page, le formulaire, le clavier et la préférence de mouvement réduit sur les vrais appareils visés.
