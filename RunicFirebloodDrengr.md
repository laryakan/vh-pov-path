# Runic Fireblood Drengr — relais

## Intention

Le joueur veut un Dreng/Jotun Heir au marteau à deux mains et au bouclier,
avec des slams puissants, du feu et de la brûlure, une arbalète de secours
pour les ennemis éloignés, et assez de survie pour tanker en équipe. Il veut
aussi tuer efficacement en solo : ne pas sacrifier les dégâts à la défense.
Il privilégie les dégâts et les chemins courts : armure, vie, fortification et
vol de vie physique soutiennent le build ; le rune shield reste modeste.
La mécanique de rage doit rester ; les épines sont secondaires. Le budget
visé est de 300 points passifs, maîtrises comprises, plus huit points
d'ascendance séparés.

Le preset actuel est `runic-fireblood-drengr` dans `presets/catalog.js`.
Il compte 291 points de nœuds passifs, neuf points de maîtrise et huit
points d'ascendance : les 300 points passifs sont utilisés.
Les numéros d'étape comptent les nœuds, pas les niveaux du personnage ni les
points totaux.

## Dernière modification : progression équilibrée

Heavy Grip arrive à l'étape 20, Ready Answer à 23, Mountain Endurance à 26
et Giant's Grip à 29. La vie, le vol de vie et Tempered Guard suivent, puis
la progression alterne les dégâts et les défenses. Blood Beneath Mail arrive
à 88. Le curseur compte les nœuds, non les niveaux ni les points de maîtrise.
L'ascendance prend Measured Slams et Rhythm of the Colossus, puis Rooted et
Mountain Stance, Wide Slams et Second Tremor, enfin Deep Fortification et
Fortress of the Blow : l'objectif est de partager les priorités entre
protection et répliques offensives, sans garantir le résultat en jeu.

Les attaques principales des sledges nommés dans le glossaire comptent déjà
comme des slams ; Ground Strike n'est pas choisi. Cette conclusion ne vaut
pas nécessairement pour tous les marteaux : vérifier l'arme précise en jeu.

La vie et la récupération d'endurance sont prises plus tôt ; la progression
alterne ensuite dégâts et défenses. La branche d'arbalète part de `sp2_3` :
quatre petits nœuds de dégâts mènent à **Siege Crossbow** (`own11674`,
étape 133), qui ajoute dégâts et vitesse de rechargement. L'arbalète reste
une arme de secours : vérifier sa disponibilité, ses carreaux, le changement
d'équipement et le rechargement en jeu. Un tir consomme une charge stockée.

Le connecteur `own12225`, devenu redondant, et les trois nœuds menant à
**Stone Stance** ont été retirés. Les autres boucles conservent notamment
l'accès précoce à la vie et à Heavy Grip. **Berserker's Wrath** et sa
maîtrise de génération de rage sont à l'étape 92 ; **Held Wrath** ralentit
sa perte à l'étape 139. La fortification reste gagnée sur bloc et,
conditionnellement, grâce à l'ascendance, mais perd le plafond et l'effet
supplémentaires de Stone Stance. Elle réduit les dégâts des coups et dépend
de gains répétés ; sa comparaison avec l'endurance dépend du combat.

## Attaques chargées

La longue branche **Evening by the Fireplace** a été remplacée par
**Fist's Release** et **Circle of the Heavy Blow**.
Ready Answer après parade et Rolling Charge après esquive sont déjà prévus ;
Leap Before the Blow ajoute une charge après saut plus tard. Rhythm of the
Colossus fait compter un slam sur deux comme chargé. Les charges ne se
cumulent pas et leurs sources ont des délais : ne pas promettre une charge
permanente ni une fréquence réelle sans essai en jeu.

- **Fist's Release** (`own12309`) réduit de 10 % le coût d'endurance des
  attaques chargées et propage 30 % des dégâts du premier ennemi touché aux
  autres ennemis proches. Ce n'est pas 30 % de dégâts supplémentaires sur
  la cible initiale ; l'intérêt concerne surtout les groupes. Vérifier en jeu
  les interactions avec les slams et leurs répliques.
- Depuis `c3_2_4`, déjà présent à l'étape 103, le chemin local est
  `c3_2_5` → `own12285` → `own12297` → `own12309`. Les deux passifs
  intermédiaires réduisent chacun de 8 % le coût d'endurance des attaques
  chargées ; le premier augmente aussi leur zone de 8 %.
- Depuis `own12285`, `own12291` → `own12303` mène à **Circle of the Heavy
  Blow** : 20 % de zone et 80 % d'accumulation d'altérations supplémentaires
  avec les attaques chargées. Ce n'est pas une chance fixe d'altération.
- `c3_2_5` est un emplacement de gemme marqué « Unimplemented » dans le
  dump. Le joueur demande de considérer les emplacements de gemme ainsi
  marqués comme traversables. Cela ne vérifie pas leur état ou leur coût en
  jeu : signaler explicitement cette incertitude.
- La branche retirée d'Evening contenait sept entrées et apportait notamment
  15 % de durée Rested et 17,5 % de régénération d'endurance tant que Rested.
  Les deux cibles ajoutent six entrées en partageant leur trajet : ce
  remplacement économisait un point dans le planificateur ; vérifier les coûts
  en jeu.

Le preset et son guide sont à jour ; les exports locaux déjà enregistrés ne
seront pas actualisés.

## Choix récents à préserver

- **Ready Answer** est indispensable : il est choisi sur Gliding Riposte
  (`own11788`, étape 23). Rolling Charge est sur Swift Fray (`own10086`,
  étape 95).
- Le joueur souhaite conserver les deux maîtrises sur des nœuds distincts :
  **Ember of the Maul** sur Bone Beneath Iron (`own10705`, étape 65) et
  **Split the Blow** sur Poll's Song (`own10350`, étape 185). Ember ajoute
  du feu après parade mais multiplie l'accumulation d'échelonnement du
  prochain coup par 0,55 ; Split convertit la moitié du contondant en
  tranchant. Fresh Incision fournit une chance de saignement après parade ;
  l'interaction avec les slams est à vérifier en jeu.
- **Fire's Bite** (`own13334`) augmente l'accumulation de brûlure et
  **Hand at the Brazier** (`own13310`) augmente les dégâts de feu. Une
  augmentation d'accumulation n'est pas une chance fixe de brûlure.
- Le joueur préfère la branche proche de **Thorny Carapace** à Barbed Ward ;
  il juge également Deep Reserves, Elk's Heart, Hearty Feast et Roadside
  Feast trop éloignés, et le bonus de vie plat de Viking Blood peu attractif
  au vu du trajet. **Eternal Pyre** a été écarté.

## Sources et vérifications

Utiliser les données locales `resources/tree-data.json` et
`resources/glossary.json` : elles correspondent au jeu 6.0.14, extraction
du 16 novembre 2026, et ne prouvent pas le comportement actuel en jeu.
Le départ `g2` est lui aussi marqué non implémenté et sa liaison avec
Awakening n'est pas établie dans les données ; conserver cet avertissement.

Avant de livrer un parcours, vérifier les identifiants, les connexions dans
l'ordre, les doublons, les maîtrises, les curseurs, le budget et la validation
par `deserializePaths()`. Tester l'import/export local ; ne pas présenter le
build comme testé en jeu ou optimal.
