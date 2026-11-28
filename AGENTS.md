# Instructions pour les agents

## Objectif et contraintes

Ce dépôt contient un PoC de visualisation de l'arbre passif de Path of
Valheiman et un parcours indicatif Dreng / Jotun Heir, épée à deux mains.
L'interface doit aider à se repérer dans l'arbre et à suivre une progression :
ne pas présenter le parcours comme un build vérifié en jeu.

- Ne pas effectuer d'opération distante sans l'autorisation explicite du
  propriétaire, y compris les requêtes vers le wiki ou d'autres services.
- Ne pas modifier l'historique Git ni publier de changements sans autorisation
  explicite. Préserver les modifications existantes.
- Lire les fichiers concernés avant de les modifier et garder les changements
  ciblés sur la demande.
- Conserver une page HTML avec JavaScript et CSS utilisable directement depuis
  un fichier local, sans serveur, installation ni étape de compilation.
- L'ouverture de la page utilise les données et images locales dans `resources/`
  et ne doit pas nécessiter Internet. Le lien vers le wiki reste externe ;
  documenter toute modification des échanges réseau.
- Documenter dans `README.md` l'origine et la date du dump du wiki, les limites
  du parcours et les effets de l'import/export local.
- Conserver les presets dans `presets/catalog.js` et leur compatibilité avec
  le format d'import/export JSON documenté ; vérifier les identifiants et les
  connexions des parcours avec les données disponibles.
- Privilégier les vérifications locales ; ne pas imposer de navigateur ou
  d'installation d'outils pour les effectuer.

## Structure et fonctionnement

- `index.html` contient l'interface et charge directement `style.css` et
  `app.js`. L'interface est en anglais. `app.js` utilise un canvas pour dessiner
  l'arbre, ses connexions et les ascendants ; il gère aussi les interactions et
  les curseurs. `pathfinding.js` calcule les ajouts et les nœuds déconnectés.
- `resources/tree-data.json` est le dump brut de PoVDB ; la page charge sa
  copie `resources/tree-data.js` pour fonctionner en `file://`. Les images
  référencées sont dans `resources/assets/icons/`. Préserver l'identité des
  données entre JSON et JavaScript lors d'une actualisation.
- `prepare()` construit l'index des identifiants et les listes d'adjacence.
  Les liens du wiki utilisent des indices dans `nodes` ; les parcours exportés
  utilisent des identifiants stables de nœuds. Le dessin inverse l'axe Y du wiki.
- L'arbre s'ouvre sans parcours. Le sélecteur charge les presets de
  `presets/catalog.js` sans `fetch` local, pour rester utilisable en `file://`.
  Le catalogue est la source unique des presets, exportables en JSON ; valider
  leurs données via `deserializePaths()`. Le champ `description` de chaque
  preset est affiché comme texte dans un guide repliable ; il décrit le parcours
  d'origine même après édition, notamment son point de départ, l'objectif du
  joueur et le gameplay recherché. Le guide est conservé dans le champ facultatif
  `guide` du JSON exporté ; les anciens fichiers sans ce champ restent valides.
  Réinitialiser ou importer un fichier sans guide affiche le guide par défaut.
  Le parcours Dreng part de `g2`, l'ascendance de
  `cls:jotun_heir:heart`. Réinitialiser efface les deux parcours en mémoire.
- L'utilisateur choisit un des six départs du wiki pour créer un parcours.
  L'ascendance éditable reste Jotun Heir. Les ajouts partent des nœuds reliés
  au départ, étapes futures comprises ; ils peuvent réutiliser des nœuds
  déconnectés, évitent les nœuds non implémentés et respectent les huit points
  d'ascendance. Le mode bénéfique additionne les
  valeurs numériques positives des effets directs et accepte au plus trois
  nœuds de détour : c'est une heuristique, pas une évaluation du build.
- Un retrait peut déconnecter d'autres nœuds : les conserver en mémoire, les
  signaler et permettre leur reconnexion. Les départs restent protégés. Tant
  qu'un nœud est déconnecté, empêcher l'export ; après reconnexion, ordonner
  les nœuds pour que chacun soit relié à un nœud précédent dans l'export.
- `PoV-passive-tree.png` est une capture de référence, pas une ressource
  nécessaire au rendu. Préserver les fichiers fournis par le propriétaire.
- Le dump est daté et le wiki peut évoluer indépendamment. Le guide indique
  la version du jeu et la date d'extraction utilisées pour sa conception ;
  ne pas les présenter comme une garantie sur les données futures.
  Le départ `g2` (« Armour ») est signalé non implémenté par le wiki et sa
  liaison avec Awakening n'est pas établie dans les données : conserver cet
  avertissement tant qu'il n'a pas été vérifié en jeu.

## Import et export

- Le format JSON version 1 est décrit dans `README.md`. `deserializePaths()`
  contrôle le format, les deux listes, les départs, les identifiants, les
  doublons, les connexions à un nœud précédent, les curseurs et la limite de
  huit points d'ascendance. Maintenir cette validation et la compatibilité des
  presets et exports existants, sauf changement explicitement demandé.
- Un import invalide doit conserver les parcours et étapes affichés ; un import
  valide les remplace en mémoire. L'export télécharge un fichier local et
  conserve les descriptions, les deux curseurs et l'onglet actif. Aucune
  sauvegarde persistante automatique n'est prévue.
- Les descriptions importées et les effets du wiki sont affichés comme texte :
  ne pas injecter directement leur HTML dans la page.

## Vérifications

- Aucun framework ni suite de tests n'est requis actuellement. Effectuer des
  contrôles adaptés au changement avec les outils déjà disponibles, sans
  installation imposée ni accès réseau non autorisé.
- Pour les presets, vérifier le format des données, les identifiants, l'ordre et
  les connexions avec `resources/tree-data.json`. Ne pas télécharger de
  nouvelles données sans accord.
- Pour l'import/export, vérifier notamment un aller-retour, les curseurs et
  descriptions, ainsi que le rejet d'un JSON invalide, d'un nœud inconnu,
  répété ou déconnecté, sans remplacement du parcours courant.
- Ne pas affirmer qu'un rendu navigateur ou un build en jeu est validé sans
  l'avoir réellement vérifié. Le propriétaire peut tester la page lui-même.
