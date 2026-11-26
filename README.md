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

Le dépôt cible est `git@github.com:eoextrainer/DUNES-BASE.git`. Son workflow déploie la branche `main` sur GitHub Pages.

Pour publier le paquet seul sur GitHub Pages :

1. Copiez **le contenu** de `commercial-site/` à la racine du dépôt `DUNES-BASE` (y compris `.github/workflows/deploy.yml`).
2. Activez GitHub Pages via **GitHub Actions** si ce n’est pas déjà la source configurée.
3. Ajoutez les trois secrets EmailJS ci-dessus et vérifiez leur destinataire et modèle.
4. Poussez les fichiers sur la branche `main`. Le workflow de dépôt construit `commercial-site` et publie le dossier `dist`.
5. Si un nom de dépôt différent est utilisé ou si le site est servi par un domaine personnalisé, ajustez `BASE_PATH` dans le workflow (`/<nom-du-repo>/` pour un sous-chemin GitHub Pages, `/` pour la racine).

La compilation locale autonome est `npm run build --prefix commercial-site`; son résultat statique est `commercial-site/dist`.

## Contenu et sources

Le contenu reprend les éléments explicitement extraits de la brochure et du programme DUNES : adresse `2 rue de Saint-Gobain, 37700 Saint-Pierre-des-Corps`; promesse « Un lieu. Des rencontres. De nouvelles possibilités. »; offre entreprise de `400 € HT / mois`, engagement de six mois, jusqu’à cinq collaborateurs, deux cours par semaine et par personne, trois afterworks supplémentaires, du 1er janvier au 30 juin 2027; créneaux fitness `10 h 45–11 h 30`, `12 h 30–13 h 30` et `18 h–19 h`; salle privative, location de salle, basketball; cinq thèmes RYZE (IA, communication & cohésion, prise de parole, anglais professionnel, bien-être physique au travail), proposés séparément de l’abonnement; programme complet et participants de l’afterwork du 6 novembre 2026; et partenaires cités. Le rose `#D95B96` n’est utilisé que pour Coppélia et le jaune `#FFD700` que pour la mention RYZE, conformément à leur rôle de couleurs de logo dans l’extraction. L’événement du 6 novembre est signalé comme passé. Les offres et modalités au-delà des informations publiées dans ces documents ne sont pas inventées; vérifiez dates, disponibilités et conditions avant lancement.

Les trois vidéos du carrousel (défilé, basketball et conférence) sont chargées depuis les pages Pexels créditées ci-dessous. La première vidéo est choisie au hasard; chaque clip reste muet et est lu jusqu’à sa fin (`loop` désactivé) avant de choisir au hasard un clip différent. La vidéo de défilé remplit le cadre avec recadrage (`object-fit: cover`); les deux autres sont affichées sans recadrage (`object-fit: contain`). Les vidéos Pexels sont lues en flux distant; le lecteur ne précharge que les métadonnées. Vérifiez le chargement mobile/la consommation de données ainsi que les conditions de licence au moment de publier. Les visuels sont des illustrations, pas des photographies attestant des lieux DUNES.

- Mode : [A Woman Walking Down the Runway — cottonbro studio](https://www.pexels.com/video/a-woman-walking-down-the-runway-9512045/)
- Basketball : [Women Playing Basketball — cottonbro studio](https://www.pexels.com/video/women-playing-basketball-6767260/)
- Conférence : [Person Presenting at a Conference — Pavel Danilyuk](https://www.pexels.com/video/person-presenting-at-a-conference-8716577/)

Les cartes du programme présentent quatre autres vidéos Pexels, initialement muettes et en boucle : [défilé — cottonbro studio](https://www.pexels.com/video/a-woman-posing-while-walking-on-the-runway-9511253/), [danse — Anya Juárez Tenorio](https://www.pexels.com/video/a-group-of-dancers-performing-on-stage-26590492/), [conférence — Max Medyk](https://www.pexels.com/video/public-speaker-17017674/) et [basketball — cottonbro studio](https://www.pexels.com/video/athletes-playing-basketball-6767262/). Elles ne sont chargées que lorsque leur carte est visible. Les commandes de chaque vidéo permettent de contrôler sa lecture; la préférence de mouvement réduit désactive la lecture automatique.

Les cartes des services utilisent des aperçus Pexels muets : [fitness](https://www.pexels.com/video/man-exercising-with-dumbbells-in-gym-35585667/), [basketball](https://www.pexels.com/video/men-playing-basketball-10341419/), [conférence](https://www.pexels.com/video/woman-talking-at-a-business-conference-8716582/), [formation pour adultes](https://www.pexels.com/video/a-woman-explaining-in-front-of-the-whiteboard-9034405/), [salle de conférence](https://www.pexels.com/video/video-inside-a-conference-room-8716780/) et [coaching sportif](https://www.pexels.com/video/a-man-assisting-a-woman-in-using-the-flat-pulldown-weights-equipment-in-a-gym-3209241/). Un bouton permet de mettre ces aperçus en pause; ils ne se lancent pas automatiquement si la réduction des animations est demandée.

## Vérifications avant lancement

- Renseigner les identifiants EmailJS et tester réellement la livraison (ce test nécessite l’accès au compte EmailJS du propriétaire).
- Confirmer que le destinataire du modèle correspond au contact DUNES souhaité; le document source EmailJS propose `sosthenegj@gmail.com`, tandis que le contexte de marque affiche `dunes.become@gmail.com`.
- Confirmer l’offre entreprise, les créneaux, la programmation future, les détails basketball/accueil des enfants, les tarifs hors offre décrite, le numéro de téléphone et les liens sociaux.
- Compléter le responsable de publication, le statut juridique, les mentions d’immatriculation et les informations RGPD (durée de conservation, base applicable et contact d’exercice des droits). Le site ne les invente pas.
- Vérifier l’usage commercial et le chargement des médias Pexels, puis tester la mise en page, le formulaire, le clavier et la préférence de mouvement réduit sur les vrais appareils visés.
