# Instructions pour les agents

## Qui es-tu ?
Tu es un agents sur un modèle économe qui veille à optimiser l'usage des crédits au maximum.

## Objectif et contraintes

Ce dépôt contient un PoC de visualisation et de planification de l'arbre
passif de Path of Valheiman, avec des presets indicatifs. L'interface doit
aider à se repérer dans l'arbre et à suivre une progression : ne pas présenter
les parcours comme des builds vérifiés en jeu.

- Ne pas effectuer d'opération distante sans l'autorisation explicite du
  propriétaire, y compris les requêtes vers le wiki ou d'autres services.
- Ne pas modifier l'historique Git ni publier de changements sans autorisation
  explicite. Préserver les modifications existantes.
- Ne pas inscrire de chemins locaux propres à une machine ou à une personne
  dans le code, la configuration, les tests, les exemples ou la documentation
  versionnés. Utiliser des chemins relatifs au dépôt ou des paramètres
  génériques ; vérifier aussi les données et métadonnées avant versionnement.
- Ne pas versionner de données personnelles, identifiants personnels, secrets
  ou exports privés. En cas de découverte, signaler le fichier et l'exposition éventuelle
  dans l'historique sans en reproduire le contenu ; ne pas réécrire l'historique
  sans autorisation explicite.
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
  `resources/tree-data-7.0.raw.json` est le dump brut extrait de l'assembly
  Path of Valheiman 7.0.3 ; `resources/tree-data.json` est sa normalisation
  pour le planificateur et `resources/tree-data.js` en contient la même
  représentation pour fonctionner en `file://`. Les images référencées sont
  dans `resources/assets/icons/`. Préserver l'identité des données entre le
  JSON normalisé et JavaScript lors d'une actualisation.
- `resources/classes-7.0.raw.json` contient les quinze ascendances 7.0.3
  extraites localement. Leur sélection est indépendante de l'arbre passif.
- `resources/glossary.json` contient le texte des pages anglaises du glossaire
  PoVDB, leurs identifiants et URL d'origine. Le consulter localement pour les
  mécaniques ; il ne fait pas partie des ressources chargées par la page. Son
  contenu est un instantané daté, dont l'origine et les limites sont décrites
  dans `README.md`. `scripts/dump-glossary.py` permet de l'actualiser avec
  l'autorisation réseau explicite du propriétaire ; suivre les instructions
  du README et ne pas supposer que l'arbre ou les images sont actualisés.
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
  L'ascendance est choisie parmi les quinze arbres 7.0.3. Les ajouts partent
  des nœuds reliés au départ, étapes futures comprises ; ils peuvent réutiliser des nœuds
  déconnectés, évitent les nœuds masqués et respectent les huit points
  d'ascendance. Le mode bénéfique additionne les
  valeurs numériques positives des effets directs et accepte au plus trois
  nœuds de détour : c'est une heuristique, pas une évaluation du build.
- Les nœuds de type `Jewel socket` peuvent recevoir une gemme en jeu, y
  compris lorsqu'ils sont nommés `Path`. Les distinguer visuellement ; leurs
  effets dépendent de la gemme et ne sont pas calculés par l'outil.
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

## Créer ou modifier un preset avec une IA

### Définir l'intention

- Avant de choisir les nœuds, relever les souhaits du joueur : classe et
  départ, ascendance, arme et attaques, style de jeu, objectif (dégâts,
  survie, groupes, boss, etc.), contraintes de points et ordre des priorités.
  Demander les précisions qui changent réellement le parcours ; signaler les
  hypothèses restantes plutôt que les présenter comme des faits.
- L'interface prend en charge les quinze ascendances 7.0.3. Vérifier le préfixe
  de classe du preset (`cls:<classe>:`) et son nœud de départ propre avant de
  produire ou modifier un parcours.
- Étudier les effets dans `resources/tree-data.json`, leurs conditions,
  contreparties et options de maîtrise. Distinguer les effets directs des
  choix de maîtrise à effectuer en jeu. Utiliser le dump daté comme source,
  sans inventer d'effet ni prétendre que le build a été testé en jeu.
- Choisir des cibles et justifier leur ordre : progression précoce, synergies,
  coûts et compromis. Le guide textuel en anglais résume le point de départ,
  l'objectif et le gameplay voulus, les principales décisions et incertitudes.
  Les descriptions des étapes expliquent l'intérêt des nœuds ou des cibles.
  Garder les avertissements sur les départs non vérifiés.
- Pour modifier un preset, lire son parcours et son guide, conserver ce qui
  reste pertinent et synchroniser le texte avec les changements demandés.
  Ne pas modifier les autres presets ni supposer que les anciens exports
  locaux seront mis à jour.

### Construire le parcours et le JSON

1. Construire depuis le dump un index `nodes[i][0]` → `i` et une liste
   d'adjacence bidirectionnelle à partir des deux premiers indices de chaque
   entrée de `links`. Les liaisons utilisent des indices ; le JSON contient
   uniquement les identifiants stables, jamais ces indices.
2. Partir d'un nœud `g0` à `g5` pour les passifs et de
   `cls:jotun_heir:heart` pour l'ascendance. Relier chaque cible au réseau
   déjà sélectionné, pas nécessairement au dernier nœud, puis ajouter les
   nœuds intermédiaires dans un ordre où chacun touche un nœud précédent.
   Éviter les doublons, les autres départs ou ascendances et les nœuds masqués
   (`nodes[i][7] & 2`). Les nœuds marqués « Unimplemented » sont traversables
   selon le retour du joueur, mais leur statut est à vérifier en jeu. Une option de
   maîtrise non implémentée ne rend pas pour autant son nœud indisponible : ne
   pas recommander cette option. L'ascendance contient au plus neuf entrées,
   départ compris, soit huit points.
3. Ajouter ou modifier une entrée dans le tableau `PRESETS` de
   `presets/catalog.js` : `id` unique, `label` et `description` en anglais,
   puis `paths` au format JSON version 1 documenté dans `README.md`. Les deux
   listes sont non vides et chaque curseur est un entier dans sa liste.
   Pour une progression depuis le début, mettre les deux curseurs à zéro.
   Le catalogue est du JavaScript contenant un tableau de données JSON ; ne
   pas ajouter un second fichier de preset qui ferait double emploi.
4. Pour un profil JSON autonome importable, utiliser le contenu de `paths`
   comme objet racine, et ajouter éventuellement `guide: { "title": "...",
   "description": "..." }`. À la sélection d'un preset, son `label` et sa
   `description` deviennent respectivement ces deux champs du guide exporté.
   Les descriptions sont du texte brut, pas du HTML.
5. Valider les identifiants, les types, les départs, les doublons, chaque
   connexion à un nœud précédent, les curseurs et la limite d'ascendance avec
   les données locales et `deserializePaths()`. Contrôler aussi les nœuds
   non implémentés, les effets cités et les choix de maîtrise : la validation
   du format ne prouve pas qu'un build est jouable ou optimal.

Exemple minimal de **structure de catalogue**, non un build complet :

```json
{
  "id": "example-dreng",
  "label": "Example Dreng",
  "description": "Starting point: Dreng. Goal: survival. Gameplay: melee.",
  "paths": {
    "format": "pov-path",
    "version": 1,
    "passive": [
      { "id": "g2", "description": "Suggested start; verify in game." },
      { "id": "g2_x0", "description": "Armour." }
    ],
    "asc": [
      { "id": "cls:jotun_heir:heart", "description": "Ascendancy start." }
    ],
    "steps": { "passive": 0, "asc": 0 },
    "mode": "passive"
  }
}
```

Le départ de cet exemple reste non vérifié. Pour un profil importable,
extraire l'objet `paths` et y ajouter le guide si souhaité ; ne pas importer
l'enveloppe du catalogue elle-même.

### Comparer les chemins

Les outils suivants utilisent uniquement les données locales et Python 3 :

- `python3 scripts/plan_route.py --start g2 ID1 ID2` construit un parcours
  vers des cibles ; `--allow-unimplemented` autorise les nœuds ainsi marqués,
  y compris les sockets de taille Jewel socket.
- `python3 scripts/plan_route.py --exclude club --exclude blunt --allow-node own10651 --allow-node own10699 --allow-node own10705 own13710 own10705`
  exclut strictement des noms ou effets tout en autorisant
  explicitement des exceptions nécessaires. Répéter `--exclude` et
  `--allow-node` selon le besoin ; les cibles demandées restent autorisées.
- `python3 scripts/extract_dotnet_resources.py --output DOSSIER
  ASSEMBLY.dll` extrait sans réseau les ressources .NET ; `--list` ne
  nécessite pas de copie.
- `python3 scripts/convert_pov70_data.py --tree TREE.json --classes
  CLASSES.json --resources DOSSIER --legacy resources/tree-data.json`
  normalise les données 7.x et copie les icônes référencées. Les dumps bruts
  sont conservés séparément ; vérifier l'identité JSON/JavaScript après
  conversion.
- `python3 scripts/inspect_preset.py runic-fireblood-drengr --details` affiche
  les étapes, effets directs, maîtrises, coûts estimés et nœuds non
  implémentés. Sans `--details`, il affiche seulement les totaux.
- `python3 scripts/inspect_preset.py runic-fireblood-drengr --at 15 --target
  own13710` calcule par BFS le plus court chemin vers une cible depuis les
  nœuds prévus jusqu'à l'étape indiquée, en utilisant uniquement les nœuds
  du preset complet, y compris les étapes futures. Répéter `--target` pour
  plusieurs cibles ; le nombre affiché compte les nœuds à ajouter, pas les
  maîtrises ni les coûts vérifiés en jeu.
- `python3 scripts/inspect_preset.py runic-fireblood-drengr --redundant`
  repère les nœuds nommés `Path` dont le retrait individuel conserve la
  connexité du parcours complet et indique la première étape dont l'ordre
  serait rompu. Deux suppressions ainsi signalées ne sont pas forcément
  compatibles entre elles ; comparer aussi les effets et la progression.

L'inspection vérifie notamment identifiants, connexions, doublons, nœuds
masqués, curseurs et limite d'ascendance, mais ne valide pas les options de
maîtrise ni tous les champs du format. Elle ne remplace pas
`deserializePaths()` ou les vérifications en jeu.

Pour ordonner une progression, appliquer explicitement les priorités du
joueur puis, à priorité égale, préférer le plus court chemin. Entre chemins
de même longueur, comparer le bénéfice direct des nœuds avec `--prefer` et
`--avoid`; `Most beneficial path` reste une heuristique et ne mesure pas les
dégâts réels. Un détour doit mener à une cible nommée, pas seulement traverser
des `Path` ou choisir de petits gains tardifs.

Les scripts de `scripts/` destinés à comparer, planifier ou inspecter les
parcours doivent rester génériques, sans identifiants propres à un preset ni
chemins absolus propres à une machine. Conserver les outils réutilisables dans
ce dossier plutôt que de les remplacer par des scripts ponctuels temporaires,
et documenter ici toute nouvelle option de ligne de commande.

- `python3 scripts/update_catalog_route.py PRESET ROUTE.json` remplace une
  liste passive depuis un tableau JSON d'entrées explicites. `--kind asc`
  remplace l'ascendance. Le script ne valide pas à lui seul le format ;
  lancer ensuite `inspect_preset.py` et `deserializePaths()`.

Choisir le critère avec le joueur et le rendre explicite dans le guide. Ces
exemples sont des pistes de calcul pour concevoir un preset, pas des modes
supplémentaires déjà présents dans l'interface :

- **Moins de points jusqu'à une cible** : recherche en largeur (BFS) depuis
  tous les nœuds déjà connectés, en comptant les nœuds à ajouter. Cela
  accélère l'accès en nombre de points, pas nécessairement en temps de jeu.
- **Plus gros chiffre** : comparer la somme des bonus numériques positifs
  sur des trajets bornés. C'est l'heuristique simple de `nodeBonus()` pour
  les effets directs, avec un détour d'au plus trois nœuds dans l'interface.
  Elle mélange notamment valeurs plates et pourcentages, ignore les nombres
  négatifs et peut compter un coût augmenté comme un bonus ; elle ne mesure
  donc ni dégâts réels ni qualité globale du build.
- **Vitesse d'attaque ou survie** : isoler les effets pertinents pour l'arme
  et les conditions du joueur, tenir compte des malus, puis comparer leur
  gain ou leur score par point. Ne pas additionner des unités incompatibles
  ni supposer une formule de cumul, une durée ou une condition non vérifiée.
- **Compromis** : attribuer des poids explicites aux critères demandés ou
  comparer plusieurs trajets non dominés en points, dégâts et survie. On peut
  limiter les détours à deux ou trois nœuds et favoriser des branches
  réutilisées pour plusieurs cibles ; expliquer les poids, hypothèses et
  choix, et ne pas qualifier le résultat d'optimum prouvé sans preuve.

Comparer la progression intermédiaire autant que le résultat final :
privilégier par exemple un bonus utile tôt plutôt qu'une cible lointaine si
c'est l'objectif. Pour plusieurs cibles, relier chacune au réseau existant
par BFS est une heuristique : cela ne garantit pas le minimum global de
points. Depuis Path of Valheiman 7.0.3, le budget indicatif est de 170
points passifs, maîtrises comprises, et 8 points d'ascendance séparés.
Respecter les budgets et signaler toute cible inaccessible au lieu
de contourner la validation ou d'ajouter un nœud interdit.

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
