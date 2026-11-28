# Parcours Dreng / Jotun Heir

Ouvrir `index.html` dans un navigateur moderne avec JavaScript et une connexion
Internet. Le navigateur charge l'arbre depuis
`https://povdb.wiki/en/passives/tree-data.json`, ainsi que les images visibles
du wiki ; aucune installation ni serveur local n'est nécessaire. En cas d'échec réseau ou de modification
incompatible des données du wiki, un message s'affiche et le parcours s'arrête.
L'ouverture de la page effectue une requête vers le wiki.

Les onglets séparent les passifs et l'ascendance. Le curseur avance nœud par
nœud, et le survol ou le toucher affiche les effets. Les boutons de vue
recentrent sur le nœud actuel, le parcours ou l'ensemble de l'arbre. La
molette et les boutons permettent de zoomer ; faire glisser déplace l'arbre.
Les icônes apparaissent en zoomant.

« Exporter JSON » télécharge les deux parcours, leurs descriptions, les deux
positions de curseur et l'onglet sélectionné. « Importer JSON » recharge un
fichier précédemment exporté et remplace les parcours affichés ; un fichier
invalide laisse l'affichage inchangé. Le fichier est lu localement et n'est
pas envoyé au wiki. Les modifications ne sont pas conservées après fermeture
de la page sans export.

Le dossier `presets/` contient `dreng-jotun-heir.json`, le parcours indicatif
fourni avec la page. Pour le retrouver après avoir importé un autre parcours,
utiliser « Importer JSON » et sélectionner ce fichier. D'autres parcours
compatibles peuvent être ajoutés au dossier de la même façon.

Le format version 1 contient `format: "pov-path"`, `version: 1`, deux listes
ordonnées `passive` et `asc` d'objets `{ "id": "...", "description": "..." }`,
les positions `steps: { "passive": 0, "asc": 0 }` et `mode`, égal à
`"passive"` ou `"asc"`. La description est facultative. Chaque liste commence
par son départ (`g0` à `g5` pour les passifs, `cls:jotun_heir:heart` pour
l'ascendance) ; chaque nœud suivant doit être relié à un nœud précédent. Les
identifiants doivent exister dans les données actuelles du wiki et ne peuvent
pas être répétés. L'ascendance est limitée à huit points. Si les données du
wiki changent, un ancien export peut devenir incompatible.

Le parcours est une proposition non testée en jeu : contrôlez les prérequis,
notamment le départ et les choix de maîtrise. Les données du wiki ne relient
pas Awakening au départ « Armour », qui est marqué non implémenté. Ce départ
doit donc être vérifié en jeu ; les autres nœuds marqués non implémentés sont
évités dans le trajet. La numérotation compte les nœuds et non les niveaux.
Il privilégie la survie, le
vol de vie, les dégâts à deux mains et Ground Strike pour les groupes. Les
choix de maîtrise sont à sélectionner en jeu, ils ne sont pas automatiquement
alloués par cet outil. Les dégâts tranchants et perforants sont réduits de
moitié et convertis en contondant lors d'un slam : comparer l'attaque normale
et l'attaque alternative selon la situation.

Les données proviennent de [PoVDB](https://povdb.wiki/en/passives/tree/)
(jeu 6.0.14, extraction du 16 novembre 2026 au moment de la création de ce
guide). Le wiki peut les mettre à jour indépendamment ; revérifier alors le
parcours et ses hypothèses. Les descriptions des nœuds sont celles du wiki,
en anglais.
