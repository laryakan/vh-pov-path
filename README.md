# Planificateur d'arbre passif Path of Valheiman

Ouvrir `index.html` dans un navigateur moderne avec JavaScript. Les données et
images sont lues dans `resources/` : aucune connexion Internet, installation
ni serveur local n'est nécessaire. Le lien vers le wiki ouvre un site externe.

## Copie locale du wiki

`resources/tree-data-7.0.raw.json` et `resources/classes-7.0.raw.json`
proviennent de l'assembly local `PathOfValheiman.dll` version 7.5.7 et ont été
extraits le 11 décembre 2026. Le dump de l'arbre est daté du 10 décembre 2026.
`resources/tree-data.json` est leur normalisation
pour le planificateur local ; `resources/tree-data.js` contient exactement la
même représentation sous forme JavaScript pour fonctionner directement en
`file://`. Le wiki officiel `https://valheiman.com/wiki/` confirme également
la version 7.5.7 via son catalogue anglais. Cette mise à jour provient de
l'assembly local et du catalogue officiel du wiki.
Le dump brut de l'arbre craft 7.0 est conservé dans
`resources/craft-tree-7.0.raw.json`. Le snapshot combat précédent fourni par
la DLL n'est pas versionné : les données 6.x ne sont plus nécessaires au
planificateur 7.0 et restent retrouvables dans l'historique Git.

`resources/assets/icons/` contient les icônes locales nécessaires au rendu.
Les icônes 7.0 ajoutées sont extraites de l'assembly fourni ; les cadres plus
anciens nécessaires à l'interface peuvent rester réutilisés. Les ressources
sont attribuées au mod/PoVDB ; la licence du dépôt ne présume pas des droits
attachés aux images.

`resources/glossary.json` est une extraction textuelle locale des 303 pages
anglaises du glossaire PoVDB, téléchargées le 28 novembre 2026 à partir du
plan du site. Chaque entrée contient son identifiant, son titre, son URL et
le texte de la page, y compris les références. Les images et le balisage HTML
ne sont pas inclus ; la page de l'application ne charge pas ce fichier.

Pour actualiser le glossaire lorsque le propriétaire autorise l'accès réseau :

```sh
python3 scripts/dump-glossary.py --force
```

Le script standard Python consulte le plan du site et les pages du glossaire
anglais sur PoVDB. Il remplace `resources/glossary.json` seulement après avoir
téléchargé et extrait toutes les pages. Sans `--force`, il refuse de remplacer
un fichier existant ; `--output chemin.json` permet de préparer une copie
séparée pour comparaison. Après actualisation, vérifier le résultat et mettre
à jour la date et le nombre d'entrées ci-dessus. Ce script n'actualise ni
l'arbre ni les images ; vérifier séparément les presets lors d'un changement
des données de l'arbre.

Ces copies sont figées et peuvent différer des données actuelles du wiki.
Le nouveau dump normalisé indique les données Path of Valheiman 7.5.7 générées
le 10 décembre 2026. Les données restent un instantané local et doivent être
vérifiées en jeu.
Les ressources du wiki restent attribuées à leur source ; la licence du présent
dépôt ne présume pas des droits attachés aux images.

Les onglets séparent les passifs et l'ascendance. Le curseur avance nœud par
nœud, et le survol ou le toucher affiche les effets. Le sélecteur
« Ascendancy tree » permet de choisir l'une des quinze ascendances sérialisées
dans le dump 7.5.7 ; un import de preset sélectionne automatiquement la sienne.
Elles sont placées par classe : Dreng au sud-ouest, Warden (Steelskaldr,
Fatebinder) au nord-ouest, Gatesguard sur l'axe ouest, Seidman (Storm Lord,
Element Weaver, Seeress) au nord, Trickster (Serpent Keeper, Raven's Shadow) au
nord-est, Dusk Marksman au sud-est et les Armsman au sud. Soulkeeper est placé
côté Warden et marqué `maintenance`. Les positions internes viennent
du dump ; seul le centre global est adapté pour éviter les superpositions.
Les seize centres sont répartis sur 360° par incréments de 22,5° sur un rayon
de 5300 unités ; les anneaux ont un rayon réduit à 500 unités.
Gatesguard est complète dans le dump 7.5.7. Les boutons de vue
recentrent sur le nœud actuel ou le parcours. La
Les ascendances dont `access` vaut `subscription` portent le badge discret
« EARLY ACCESS » : Steelskaldr, Storm Lord, Phantom, Siege Master, Gatesguard
et Soulkeeper. Ce badge est informatif et ne bloque pas le routage.
molette et les boutons permettent de zoomer ; faire glisser déplace l'arbre.
Les icônes apparaissent en zoomant. Le curseur et les boutons de navigation
sont dans l'en-tête ; le routage et la réinitialisation sont regroupés sous
« Routing & reset ». Le bouton « Hide panel » replie le panneau latéral ;
la flèche permet de le rouvrir sans modifier le parcours.

Le champ « Search nodes » recherche sans distinction de casse dans les noms,
identifiants, types et textes des effets et maîtrises du dump local. Un anneau
violet signale les correspondances dans la vue active ; effacer la recherche
les retire sans modifier le parcours.

Le survol d'un nœud indique la maîtrise recommandée lorsqu'elle est renseignée.
Chaque maîtrise recommandée coûte un point passif supplémentaire : le total
estimé l'ajoute lorsque son nœud est atteint. Les choix non renseignés ne sont
pas comptés ; les choix d'attribut d'un nœud de trajet ne sont pas des
maîtrises supplémentaires. Le curseur compte toujours les nœuds, non les
points dépensés.

L'arbre s'ouvre sans parcours sélectionné. Choisir un preset dans la liste
charge ses deux parcours et sa progression. Son guide repliable en haut à
gauche présente le point de départ, l'objectif, les choix et le gameplay
proposés. Il reste
affiché comme référence du preset d'origine si le parcours est modifié.
Des conseils d'équipement et d'ascendance repliables peuvent accompagner le
guide ; ils décrivent également le parcours d'origine après modification.
Un guide par défaut s'affiche en l'absence de guide de parcours.
« Réinitialiser l'arbre » efface les parcours, leur guide et les deux curseurs
en mémoire, et revient à la vue initiale ; exportez-les d'abord si vous
souhaitez les conserver.

L'interface est en anglais. Pour créer un parcours, choisir dans « Starting
node for your class » le départ correspondant à son personnage, puis cliquer
sur un nœud : le trajet depuis les nœuds déjà prévus est ajouté automatiquement.
Le sélecteur associe les six classes aux branches selon leurs attributs ; ce
n'est pas une correspondance des départs vérifiée en jeu. Le sélecteur
« Ascendancy tree » permet de choisir parmi les seize ascendances extraites
de 7.5.7 ; le point de départ propre à chaque arbre est créé automatiquement. Les
nœuds masqués sont évités. Ceux marqués « Unimplemented » par le dump peuvent
être traversés, comme demandé d'après une observation en jeu ; leur statut
réel reste à vérifier.

Les nœuds 7.0 de type « Jewel socket » du dump sont entourés de bleu et
identifiés au survol. L'assembly contient leurs sprites et 30 sockets, mais
pas de catalogue exploitable qui décrive leurs rayons et modificateurs. Une
gemme insérée en jeu peut donc ajouter des effets ou modifier des passifs dans
une zone ; l'outil ne choisit pas encore les gemmes, ne calcule pas le rayon
et ne simule pas leurs effets.

Le catalogue wiki des **gem skills** est fourni comme référence externe :
https://valheiman.com/wiki/?lang=en#/catalog/gems. Il décrit les compétences
liées aux gemmes, mais n'est pas inclus dans le dump 7.5.7 local ni intégré au
planificateur. À date d'écriture, l'effet exact d'une gem skill sur un preset
doit donc être choisi et vérifié en jeu ; il ne faut pas déduire des
interactions gemme/socket à partir du seul arbre passif. Les joyaux posés dans
les sockets sont traités séparément et deviennent surtout pertinents comme
ajouts aléatoires d'end game, après environ le niveau 140, selon les objets
réellement trouvés.

« Shortest path » minimise la longueur du trajet depuis les nœuds reliés au
départ, en tenant compte de la limite d'ascendance. Les nœuds déjà prévus mais
déconnectés peuvent être réutilisés sans ajouter de points. « Most beneficial
path » additionne les valeurs numériques positives des effets directs
(`pov-tt-line`), sans pondérer les pourcentages, bonus plats ou conditions, et
peut ajouter jusqu'à 2, 3, 5, 6 ou 10 nœuds par rapport au trajet le plus court,
selon le sélecteur « Maximum beneficial detour ». Le mode de routage et cette
limite sont choisis dans « Automatic routing » avant chaque clic. Les
options de maîtrise ne sont pas incluses dans ce score. Ce calcul simplifié
ne mesure pas la puissance réelle du build. Les deux modes respectent la
limite de huit points d'ascendance.

Cliquer sur un nœud déjà prévu le retire. Les nœuds qui ne sont plus reliés
au départ restent dans le parcours, sont marqués en rouge et apparaissent dans
un encadré à droite. Cliquer sur un nom dans cette liste tente de le reconnecter
automatiquement ; cliquer sur un nœud rouge dans l'arbre le retire. Les départs
ne sont pas retirables : réinitialiser pour les changer. L'édition porte sur
le parcours complet, y compris les étapes au-delà du curseur.

« Exporter JSON » télécharge les deux parcours, leurs descriptions, les deux
positions de curseur, le guide et l'onglet sélectionné. « Importer JSON » recharge un
fichier précédemment exporté et remplace les parcours affichés ; un fichier
invalide laisse l'affichage inchangé. Le fichier est lu localement et n'est
pas envoyé au wiki. Les modifications ne sont pas conservées après fermeture
de la page sans export. L'export est désactivé tant que l'un des parcours
contient des nœuds déconnectés : les reconnecter ou les retirer avant d'exporter.

Le dossier `presets/` contient `catalog.js`, source unique des presets
indicatifs proposés dans le sélecteur. Ce fichier JavaScript local évite une
requête `fetch` vers un fichier local, qui serait bloquée par certains
navigateurs. Pour obtenir le preset en JSON, le sélectionner puis utiliser
« Export JSON ». Des fichiers JSON compatibles peuvent être chargés avec
« Import JSON ». Les guides sont conservés dans les exports ; un ancien
fichier sans guide reste compatible et affiche le guide par défaut.

Pour préparer localement un parcours, `python3 scripts/plan_route.py --start g2
own9465 own10221` renvoie les identifiants reliés aux cibles dans cet ordre.
Les options `--prefer texte` et `--avoid texte` départagent les trajets de
même longueur ; `--allow-unimplemented` autorise les nœuds ainsi marqués.
L'outil ne choisit ni maîtrises ni ascendance, ne modifie pas le catalogue et
ne prouve pas l'optimalité globale : valider et décrire le preset obtenu.

Pour extraire une future version locale sans réseau, `python3
scripts/extract_dotnet_resources.py --output DOSSIER ASSEMBLY.dll` extrait les
ressources .NET. Les fichiers comprimés `PassiveTree.tree.json.gz`,
`PassiveTree.crafttree.json.gz` et `PassiveTree.classes.json.gz` peuvent ensuite
être décompressés. `python3 scripts/convert_pov70_data.py --tree TREE.json
--classes CLASSES.json --resources DOSSIER --legacy RESOURCES/tree-data.json`
normalise le combat et les ascendances pour le planificateur, et copie les
icônes réellement référencées. Passer uniquement des chemins génériques ou des
arguments de ligne de commande : ne versionner aucun chemin machine, export
privé ou identité du propriétaire.

Pour mettre à jour depuis la DLL 7.5.7 fournie par le propriétaire :

```sh
python3 scripts/extract_dotnet_resources.py --output DOSSIER ASSEMBLY.dll
python3 scripts/convert_pov70_data.py --tree DOSSIER/tree.json \
  --classes DOSSIER/classes.json --resources DOSSIER \
  --legacy resources/tree-data.json --output resources/tree-data.json \
  --icons resources/assets/icons
python3 scripts/inspect_preset.py PRESET_ID --details
```

Les noms anglais de l'assembly sont utilisés pour les nœuds, les ascendances
et les options de maîtrise. `convert_pov70_data.py` remplace aussi les noms
de choix génériques encore fournis en russe par leur libellé anglais, afin
que l'interface locale ne présente pas de texte russe.

Le format version 1 contient `format: "pov-path"`, `version: 1`, deux listes
ordonnées `passive` et `asc` d'objets `{ "id": "...", "description": "..." }`,
les positions `steps: { "passive": 0, "asc": 0 }`, `mode`, égal à
`"passive"` ou `"asc"`, et éventuellement
`guide: { "title": "...", "description": "...", "equipment": "...", "ascendancy": "..." }`
pour le texte du parcours ; `equipment` et `ascendancy` sont facultatifs.
Une entrée passive peut aussi contenir `mastery: "nom exact"` pour une maîtrise
recommandée, à choisir dans les options disponibles et implémentées du nœud.
Une seule maîtrise peut être renseignée par nœud. Ce champ est modifiable dans
le JSON, pas dans l'interface ; les anciens fichiers sans ce champ restent
valides et leurs maîtrises éventuelles ne sont pas comptées.
Les champs du guide sont des chaînes de texte brut ; les retours à la
ligne de la description et des conseils sont conservés. Cette description peut résumer
l'intention du joueur et la réflexion menée avec une IA ; les suggestions
restent à vérifier en jeu. La description d'un nœud est
facultative. Chaque liste commence
par son départ (`g0` à `g5` pour les passifs, `cls:jotun_heir:heart` pour
l'ascendance) ; chaque nœud suivant doit être relié à un nœud précédent. Les
identifiants doivent exister dans les données locales et ne peuvent
pas être répétés. L'ascendance est limitée à huit points. Si les données du
dump sont mises à jour, un ancien export peut devenir incompatible.

Exemple de guide à intégrer dans un profil JSON :

```json
"guide": {
  "title": "Mon parcours",
  "description": "Starting point: ...\n\nGoal: ...\n\nGameplay: ..."
}
```

Les parcours sont indicatifs et non testés en jeu : contrôlez les prérequis,
notamment le départ et les choix de maîtrise, qui ne sont pas alloués par
l'outil. Les données du wiki ne relient pas Awakening au départ « Armour »,
Le budget imposé pour la 7.5.7 est de 170 points passifs, maîtrises comprises,
plus huit points d'ascendance séparés. L'import refuse un parcours passif qui
dépasse cette limite. Les données du wiki ne relient pas Awakening au départ « Armour »,

Le format optionnel `respecs` documente une progression en plusieurs
allocations. Chaque phase contient un seuil `atPoints`, une liste `refund`
de nœuds à rembourser et une liste `replaceWith` de cibles à reprendre. Dans
l'interface, aucun anneau de respec n'est affiché automatiquement : cliquer
un jalon montre uniquement cette phase, avec retraits orange et ajouts verts.
Le JSON final reste le parcours actuellement alloué. Elles ne
doivent pas être interprétées comme un historique automatique de clics. Les données du wiki ne relient pas Awakening au départ « Armour »,
marqué non implémenté ; ce départ doit donc être vérifié en jeu. Les nœuds
marqués non implémentés restent traversables mais demandent aussi vérification.
Une option de maîtrise
non implémentée n'empêche pas de sélectionner son nœud : ne choisissez pas
cette option en jeu. La numérotation compte les nœuds et non les niveaux.

Les descriptions des nœuds proviennent de
[PoVDB](https://povdb.wiki/en/passives/tree/) et sont en anglais.
