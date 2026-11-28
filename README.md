# Parcours Dreng / Jotun Heir

Ouvrir `index.html` dans un navigateur moderne avec JavaScript. Les données et
images sont lues dans `resources/` : aucune connexion Internet, installation
ni serveur local n'est nécessaire. Le lien vers le wiki ouvre un site externe.

## Copie locale du wiki

`resources/tree-data.json` est une copie de
`https://povdb.wiki/en/passives/tree-data.json` téléchargée le 28 novembre
2026. `resources/tree-data.js` contient les mêmes données sous forme
JavaScript, chargées par la page pour fonctionner directement en `file://`.
`resources/assets/icons/` contient les icônes de nœuds, cadres et illustrations
de classes référencés par ces données, provenant de PoVDB.

Cette copie est figée et peut différer des données actuelles du wiki. Le guide
a été conçu avec les données du jeu 6.0.14 extraites le 16 novembre 2026 ; ces
dates ne garantissent pas la version du jeu ou des données à une date ultérieure.
Les ressources du wiki restent attribuées à leur source ; la licence du présent
dépôt ne présume pas des droits attachés aux images.

Les onglets séparent les passifs et l'ascendance. Le curseur avance nœud par
nœud, et le survol ou le toucher affiche les effets. Les boutons de vue
recentrent sur le nœud actuel, le parcours ou l'ensemble de l'arbre. La
molette et les boutons permettent de zoomer ; faire glisser déplace l'arbre.
Les icônes apparaissent en zoomant.

L'arbre s'ouvre sans parcours sélectionné. Choisir un preset dans la liste
charge ses deux parcours et sa progression. « Réinitialiser l'arbre » efface
les parcours et les deux curseurs en mémoire, et revient à la vue initiale ;
exportez-les d'abord si vous souhaitez les conserver.

L'interface est en anglais. Pour créer un parcours, choisir dans « Starting
node for your class » le départ correspondant à son personnage, puis cliquer
sur un nœud : le trajet depuis les nœuds déjà prévus est ajouté automatiquement.
Le sélecteur associe les six classes aux branches selon leurs attributs ; ce
n'est pas une correspondance des départs vérifiée en jeu. L'onglet d'ascendance
reste limité à Jotun Heir, dont le départ est créé automatiquement. Les
nœuds non implémentés sont évités, hormis le départ choisi.

« Shortest path » minimise le nombre de nouveaux nœuds. « Most beneficial
path » additionne les valeurs numériques positives des effets directs
(`pov-tt-line`), sans pondérer les pourcentages, bonus plats ou conditions, et
peut ajouter jusqu'à trois nœuds par rapport au trajet le plus court. Les
options de maîtrise ne sont pas incluses dans ce score. Ce calcul simplifié
ne mesure pas la puissance réelle du build. Les deux modes respectent la
limite de huit points d'ascendance.

Cliquer sur un nœud déjà prévu le retire si les étapes suivantes restent
connectées à une étape antérieure ; sinon le retrait est refusé. Les départs
ne sont pas retirables : réinitialiser pour les changer. L'édition porte sur
le parcours complet, y compris les étapes au-delà du curseur ; un ajout
place le curseur à la fin du parcours modifié.

« Exporter JSON » télécharge les deux parcours, leurs descriptions, les deux
positions de curseur et l'onglet sélectionné. « Importer JSON » recharge un
fichier précédemment exporté et remplace les parcours affichés ; un fichier
invalide laisse l'affichage inchangé. Le fichier est lu localement et n'est
pas envoyé au wiki. Les modifications ne sont pas conservées après fermeture
de la page sans export.

Le dossier `presets/` contient `catalog.js`, source unique du parcours
indicatif proposé dans le sélecteur. Ce fichier JavaScript local évite une
requête `fetch` vers un fichier local, qui serait bloquée par certains
navigateurs. Pour obtenir le preset en JSON, le sélectionner puis utiliser
« Export JSON ». Des fichiers JSON compatibles peuvent être chargés avec
« Import JSON ».

Le format version 1 contient `format: "pov-path"`, `version: 1`, deux listes
ordonnées `passive` et `asc` d'objets `{ "id": "...", "description": "..." }`,
les positions `steps: { "passive": 0, "asc": 0 }` et `mode`, égal à
`"passive"` ou `"asc"`. La description est facultative. Chaque liste commence
par son départ (`g0` à `g5` pour les passifs, `cls:jotun_heir:heart` pour
l'ascendance) ; chaque nœud suivant doit être relié à un nœud précédent. Les
identifiants doivent exister dans les données locales et ne peuvent
pas être répétés. L'ascendance est limitée à huit points. Si les données du
dump sont mises à jour, un ancien export peut devenir incompatible.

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

Les descriptions des nœuds proviennent de
[PoVDB](https://povdb.wiki/en/passives/tree/) et sont en anglais.
