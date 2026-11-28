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
- L'ouverture de la page nécessite néanmoins Internet : le navigateur charge
  les données et les images depuis PoVDB. Ne pas supposer que le fonctionnement
  hors ligne est assuré ; documenter toute modification de ces échanges.
- Documenter dans `README.md` les données et images chargées depuis le wiki,
  les limites du parcours et les effets de l'import/export local.
- Conserver les presets JSON dans `presets/` et leur compatibilité avec le
  format d'import documenté ; vérifier les identifiants et les connexions des
  parcours avec les données disponibles.
- Privilégier les vérifications locales ; ne pas imposer de navigateur ou
  d'installation d'outils pour les effectuer.

## Structure et fonctionnement

- `index.html` contient l'interface et charge directement `style.css` et
  `app.js`. `app.js` utilise un canvas pour dessiner l'arbre, ses connexions
  et les ascendants ; il gère aussi les interactions et les curseurs.
- `app.js` charge `tree-data.json` depuis PoVDB à l'ouverture. `prepare()`
  construit l'index des identifiants et les listes d'adjacence. Les liens du
  wiki utilisent des indices dans `nodes` ; les parcours exportés utilisent
  des identifiants stables de nœuds. Le dessin inverse l'axe Y du wiki.
- Le parcours initial est calculé dans `prepare()` depuis `g2` vers les cibles
  `passiveTargets`, en évitant les nœuds non implémentés. L'ascendance utilise
  `ascendancyTargets` depuis `cls:jotun_heir:heart`. Le preset
  `presets/dreng-jotun-heir.json` est un fichier séparé : il n'est pas chargé
  automatiquement. Si le parcours initial change, vérifier explicitement si
  le preset et sa description doivent être mis à jour.
- `PoV-passive-tree.png` est une capture de référence, pas une ressource
  nécessaire au rendu. Préserver les fichiers fournis par le propriétaire.
- Les données du wiki peuvent évoluer indépendamment du code. Le guide indique
  la version du jeu et la date d'extraction utilisées pour sa conception ;
  ne pas les présenter comme la version garantie des données téléchargées.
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
- Pour les presets, vérifier la syntaxe JSON et, si une copie locale des
  données du wiki est disponible, les identifiants, l'ordre et les connexions.
  En l'absence de données locales, signaler que ces vérifications n'ont pas
  pu être effectuées plutôt que de télécharger les données sans accord.
- Pour l'import/export, vérifier notamment un aller-retour, les curseurs et
  descriptions, ainsi que le rejet d'un JSON invalide, d'un nœud inconnu,
  répété ou déconnecté, sans remplacement du parcours courant.
- Ne pas affirmer qu'un rendu navigateur ou un build en jeu est validé sans
  l'avoir réellement vérifié. Le propriétaire peut tester la page lui-même.
