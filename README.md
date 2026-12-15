# L’accompagnateur nomade

Site vitrine statique de Mario Mandeville. Il ne requiert ni serveur applicatif, ni base de données, ni compilation. Ce dossier est autonome et peut devenir la racine d’un dépôt GitHub séparé.

## Publication avec GitHub Pages

Le workflow `.github/workflows/pages.yml` publie ce dossier après chaque mise à jour de la branche `main`.

1. Créer un dépôt GitHub vide pour le site, puis envoyer **le contenu de ce dossier seulement** à la branche `main`.
2. Dans **Settings → Pages**, choisir **GitHub Actions** comme source de publication.
3. Envoyer la branche `main`; l’adresse du site apparaîtra dans l’exécution du workflow et dans les réglages Pages.

Le dossier n’était pas relié à un dépôt GitHub et aucune session GitHub n’était ouverte pendant la préparation. Le workflow est prêt, mais il reste à le relier à un dépôt pour obtenir l’adresse publique.

## Contact

Le formulaire de contact utilise [Web3Forms](https://web3forms.com/) pour transmettre les demandes à `marioleprof@gmail.com`. Le forfait gratuit comprend 250 demandes par mois. Le formulaire affiche la confirmation sur la page après l’acceptation de la demande par le service.

1. Créer le formulaire dans [Web3Forms](https://app.web3forms.com/) et vérifier l’adresse `marioleprof@gmail.com`.
2. Avant de publier, coller la clé publique du formulaire dans l’attribut `value` du champ `access_key` dans `index.html`.
3. Après la mise en ligne, envoyer une demande de test. Vérifier qu’elle arrive dans la boîte de réception de Mario, avec le sujet choisi, et que « Répondre » utilise l’adresse du visiteur.

## Contenus

La galerie comprend les 29 photographies remises dans `photoMario/` et `photoGroupe/`, ainsi que les photos ajoutées par la suite. Les informations de date et de lieu reposent sur les inscriptions dans les images et les indices visuels. Les métadonnées des 29 fichiers d’origine indiquaient la date du 3 décembre 2026, sans coordonnées GPS. Les lieux non certains sont marqués comme déduits ou à confirmer.

Les voyages à venir sont présentés comme des départs annoncés par les brochures. Les prix, disponibilités et conditions peuvent changer. La documentation ne confirme pas que Mario accompagnera personnellement ces départs.
# accompagnateur-nomade
