# Notes de conception — presets Drengr

## Mise à jour Path of Valheiman 7.0

Les données 7.0 ont été extraites localement de l'assembly fourni, sans accès
wiki. Le dump contient 4 346 nœuds combat, 1 047 nœuds craft, 30 sockets et
14 ascendances. Les presets ont été remis sur ce graphe : leurs identifiants
et connexions restent valides, toutes les maîtrises sont encore présentes,
mais les descriptions ont été régénérées depuis les effets 7.0.

Changements importants pour les parcours :

- Breath of Embers passe à 5 % de dégâts physiques en feu supplémentaire
  (plus 6 % avec Molten Strike), au lieu de 15 % dans le snapshot précédent.
- Ember of the Maul passe à 9 % des dégâts contondants en feu, et conserve le
  multiplicateur ×0,55 de stagger.
- Les petits nœuds Armour and Rune Shield donnent désormais 4 de rune shield,
  pas 8. Le guide privilégie donc les notables proches et les gains relatifs
  d'armure plutôt que d'additionner les anciennes valeurs.
- Les 14 ascendances sont disponibles séparément. Jotun Heir garde ses
  identifiants, mais le visualiseur accepte désormais toute classe dont le
  nœud de départ diffère, y compris Soulkeeper (`start_1`).
- Placement visuel des ascendances : Jotun Heir/Berserker/Mead Jarl au
  sud-ouest ; Steelskaldr/Fatebinder/Soulkeeper au nord-ouest ;
  Element Weaver/Storm Lord au nord ; Seeress/Serpent Keeper au nord-est ;
  Dusk Marksman au sud-est ; Arena Spearman/Phantom/Siege Master au sud. Les
  coordonnées internes de chaque arbre restent celles du dump 7.0 ; seul le
  centre global est déplacé pour éviter les superpositions des 14 classes.
- Les noms et options russes du dump sont remplacés par les traductions anglaises
  embarquées dans `PassiveTree.loc.english.txt`, notamment pour toutes les
  nouvelles ascendances, leurs nœuds et leurs maîtrises.
- Le convertisseur vérifie explicitement qu'aucun caractère cyrillique ne reste
  dans un nœud d'ascendance ou son HTML. La sortie JavaScript est régénérée
  avec la même donnée et le script de page utilise un paramètre `?v=7.0.0`
  pour éviter qu'un navigateur reprenne un ancien `tree-data.js`.
- La localization mentionne aussi Gatesguard, mais le fichier de classes 7.0
  fourni par la DLL ne contient aucun arbre Gatesguard (nœuds, départ ou
  connexions). Aucun placeholder jouable n'est inventé ; son emplacement entre
  Drengr et Warden sera calculé dès qu'une définition complète existe.
- Secteurs écran retenus : Drengr en sud-ouest ; Warden (Steelskaldr,
  Fatebinder, Soulkeeper) au nord-ouest ; Storm Lord, Element Weaver et Seeress
  au nord ; Serpent Keeper au nord-est ; Dusk Marksman au sud-est ; Arena
  Spearman, Phantom et Siege Master au sud. Les coordonnées internes restent
  celles du dump, seul le centre de classe est déplacé.
- Les sockets sont visibles mais les effets de rayon des gemmes ne sont pas
  encore simulés : la DLL contient les images et les sockets, pas un catalogue
  7.0 exploitable de leurs règles. L'outil ne doit donc pas prétendre calculer
  le gain d'une gemme.

Le routage au clic est de nouveau exposé dans « Automatic routing » : plus
court ou plus bénéfique, avec un détour maximum réglable à deux ou trois nœuds.

## Objet et limites

Ce document garde les raisonnements, compromis, constats et questions encore
à vérifier pour les deux presets Drengr. Il décrit des parcours indicatifs :
ce n'est ni un résultat testé en jeu ni une garantie d'optimalité.

Les deux presets partent de `g2` avec Jotun Heir. Le dump 7.0 masque ou limite
sa liaison avec Awakening. Les effets de l'arbre viennent du snapshot 7.0,
tandis que `resources/glossary.json` reste l'instantané wiki 6.0.14 du
28 novembre 2026 et sert uniquement de contexte sur les anciennes mécaniques.
Les exports JSON existants ne suivent pas automatiquement les futures
modifications du catalogue.

## Principes communs

- Tenir en groupe sans devenir incapable de tuer seul : la progression alterne
  dégâts conditionnels puissants, survie, récupération, vol de vie et coûts
  d'endurance.
- Le joueur préfère moins d'attaques mais plus fortes. Les branches consacrées
  uniquement à la stamina maximale ont été retirées ; les réductions de coût,
  la régénération et la gestion du rythme restent.
- Heavy Grip permet une arme à deux mains avec un bouclier, mais multiplie son
  coût d'endurance par 1,5 lorsque l'autre main est occupée. Tester la combinaison
  exacte, notamment la parade.
- Ready Answer et Rolling Charge chargent après parade ou esquive. Les charges
  ne s'empilent pas et leurs sources ont des délais.
- Fist's Release propage 30 % des dégâts du premier coup chargé aux ennemis
  proches ; ce ne sont pas 30 % de dégâts supplémentaires sur la première
  cible. Circle of the Heavy Blow augmente la zone et l'accumulation
  d'altérations des attaques chargées, pas une chance plate.
- Le vol de vie physique ne fonctionne que sur la partie physique des coups
  admissibles. Feu, brûlure, saignement, épines et répliques ne volent pas de
  vie ; les soins liés à la parade demandent une parade récente réussie.
- Les départs et sockets marqués `Unimplemented` sont traversés seulement
  comme hypothèse de planification. Vérifier disponibilité et coût en jeu.
- Avant de retirer un `Path`, comparer la connexité avec sa date d'acquisition.
  Un nœud peut sembler redondant sur le graphe final tout en raccourcir
  fortement l'accès à une étape demandée plus tôt.
- Les huit points d'ascendance sont séparés. Measured Slams, Rhythm of the
  Colossus, la stance défensive, les répliques et la fortification conditionnelle
  restent une progression indicative, pas un ordre optimal prouvé.

## Portage et Shield Charge

### Synergies locales

- **Traveller's Megingjord** donne 2,5 % de coût d'attaque à deux mains en
  moins par tranche de 100 de capacité maximale de portage.
- **Porter's Shoulders** donne +10 % de capacité maximale. Les nœuds plats de
  poids transporté, Stout Straps et les autres bonus de capacité peuvent
  augmenter les paliers atteints par Megingjord.
- **Shield Charge**, choisi sur Shield After the Blow, utilise le block power
  pour ses dégâts et son recul. Le poids transporté limite les ennemis pouvant
  être renversés : c'est de la mobilité et du stagger, pas une provocation
  prouvée.
- **Weight Behind the Shield**, disponible sur Stout Straps ou Giant's Burden,
  ferait dépendre le recul de Shield Charge de la capacité maximale plutôt
  que du block power. Il n'est pas choisi : il faut encore comparer son coût
  d'une maîtrise aux autres gains offensifs.
- **Giant's Belt** combine +30 de portage, +10 % de capacité et résistance
  au recul par tranche de 100. Giant's Burden et Weight of the Old Mountain
  ont aussi cette résistance.
- Dans l'ascendance Jotun Heir, Strong Back / Shoulders of the Colossus
  apportent +25 de portage puis +50 % de capacité. With All Your Weight fait
  bénéficier le stagger du slam de chute de la capacité de portage, mais
  cette branche n'entre pas actuellement dans les huit points choisis.

### Limite sur l'arbre d'artisanat

Le dépôt contient seulement un extrait du glossaire pour l'arbre craft, pas
son graphe local. Il mentionne des notables de carry, Load-bearing Hull et
Ore Hauler, mais leurs chemins et interactions exactes ne peuvent pas être
calculés depuis les données actuelles sans demander une source ou un accès
supplémentaire.

## Drengr: Fireslamer

Identifiant : `runic-fireblood-drengr`

Build marteau/sledge à deux mains, bouclier, feu, rage, vol de vie physique
et attaques de zone chargées, avec une arbalète de secours. Budget :
290 nœuds passifs + 10 maîtrises = 300 points, plus 8 points d'ascendance.

### Choix principaux

- Heavy Grip étape 20, Ready Answer étape 23, Giant's Grip étape 26 et
  Shield Charge étape 29.
- Vie, vol de vie et fortification sur bloc sont pris avant les branches
  offensives lointaines.
- Stored Fury, Ember of the Maul, Breath of Embers et Molten Strike servent
  les coups physiques chargés et le feu.
- Berserker's Wrath avec Strikes Kindle Rage conserve la mécanique de rage ;
  Held Wrath réduit sa perte.
- Evening by the Fireplace est remplacé par Fist's Release et Circle of the
  Heavy Blow. Leur trajet utilise le socket `c3_2_5`, marqué non implémenté.
- Thorny Carapace reste choisi pour les contacts avec les ennemis. Ce n'est
  pas une source de vol de vie.
- La branche critique terminale est remplacée par `own10819` → Porter's
  Shoulders → `own10795`, puis rejoint Traveller's Megingjord.
- La branche Mountain Endurance et les petits gains de stamina maximale ont
  été retirés pour financer de plus gros coups, la charge de bouclier et le
  portage.
- Stone Stance reste hors parcours : la fortification vient des blocs et,
  conditionnellement, des slams de l'ascendance.
- Ground Strike n'est pas choisi : les sledges nommés dans le dump ont déjà
  des attaques de slam par défaut.

### Questions à vérifier en jeu

- Heavy Grip + Shield Charge + sledge + parade.
- Propagation de Fist's Release avec slams et répliques.
- Déclenchement de Strikes Kindle Rage pendant les blocs.
- Intérêt réel de Weight Behind the Shield comparé à une maîtrise de dégât
  ou de récupération.

## Drengr: Runic Sword Lifestealer

Identifiant : `dreng-jotun-heir`

Adaptation du parcours Fireslamer à une épée à deux mains. Les spécialisations
club/sledge sont retirées ; Ground Strike fournit le slam d'attaque
alternative, avec feu, altérations, rage, Shield Charge, épines et vol de
vie physique. Budget : 289 nœuds passifs + 11 maîtrises = 300 points, plus
8 points d'ascendance.

### Choix principaux

- Seidr Confluence étape 9, Runeforged Aegis étape 13, Heavy Grip étape 28,
  Shield Charge étape 33, Ready Answer étape 51, Blood for Blood étape 56 et
  Ground Strike étape 77.
- Quick riposte donne de la récupération après parade ; Blood for Blood,
  Sip of Life et Battle Hunger soutiennent le vol de vie physique sans détour
  de fin de parcours.
- Ground Strike transforme l'alternative de l'épée en slam. La règle locale
  convertit la moitié du tranchant et du perforant en contondant et perd
  l'autre moitié ; le contondant, l'élémentaire et les autres dégâts restent
  intacts.
- Ce contondant créé par le slam permet à Ember of the Maul de fonctionner
  après parade, sans perk séparé de conversion vers le contondant. L'attaque
  primaire ordinaire sans contondant n'en profite pas. Ember multiplie le
  stagger du coup par 0,55.
- Iron Song choisit **Elemental Edge** : +60 % de dégâts élémentaires avec une
  épée lors d'une attaque chargée. Breath of Embers, Molten Strike et le feu
  conditionnel d'Ember peuvent alimenter ce bonus.
- Blade's Furrow ajoute 40 % d'accumulation d'altérations avec les épées.
  C'est utile pour le feu et le saignement, mais ne fournit pas de chance plate.
- Split the Blow et les nœuds club/marteau ne sont pas retenus.
- Thorny Carapace est pris sur l'épée : il remplace une partie des soins
  conditionnels à basse vie et une petite branche de récupération de stamina.
- La branche générique de dégâts/stamina à deux mains est remplacée par
  Porter's Shoulders, Stout Straps, Traveller's Megingjord et les nœuds de
  capacité voisins.
- Sip of Life est désormais pris localement près de Blood for Blood via trois
  nœuds de Health and Recovery. Il remplace la longue branche leech tardive.
  Son +0,5 % de vol de vie ne fonctionne que contre les ennemis à basse vie,
  mais son +10 de santé par kill donne un sustain plus proche du gameplay.
- Seidr Confluence et Runeforged Aegis sont ajoutés à proximité. Le premier
  apporte chance critique et zone, le second 15 % d'armure et 12,5 % de rune
  shield avec les attributs. Les branches de Forged Inscription, Armour and
  Rune Shield, Tempered by Scars et Old Drengr's Armour remplacent les longues
  boucles de régénération tardive ou les petits bonus dispersés.
- Rising Thrill et Shield Riposte donnent +20 % de gain d'adrénaline sur leurs conditions
  respectives : coups consécutifs récemment et bloc récemment. Le rôle est de
  rendre les trinkets vanilla plus fréquents, sans supposer leur disponibilité,
  leur coût ni leur cooldown exacts. L'arbalète reste un bloc court et précoce
  après la branche trinket ; elle n'est plus repoussée à la fin.
- Gap in the Mail est ajouté. Avec Jarl's Verdict, le build obtient 60 %
  d'augmentation de chance critique avec l'épée. Attention : ce sont des
  augmentations relatives, pas 60 points de pourcentage. Une épée de base
  5 % passe à 8 % avec ces deux seuls bonus. Avec les autres augmentations
  actuelles d'épée, génériques et d'attaque chargée, l'estimation indicative
  est nettement plus élevée mais reste loin de 100 %, sans données réelles de
  l'arme ou d'un affixe. Le plafond local est 100 %.
- Les sockets `c3_2_5`, `g3_r_3` et `g1_r_3` sont marqués comme dédiés ou
  traversés dans le dump. Le détour Jump a été supprimé ; Decisive Swing reste
  joignable par le connecteur minimal vers `sp3_5`.

### Questions à vérifier en jeu

- Compatibilité exacte de la grande épée avec Ground Strike, Heavy Grip,
  Shield Charge et le contrôleur d'attaque alternative.
- Différence réelle entre un coup primaire d'épée et son slam : perte de
  tranchant/perforant, zone, réplique et usage du contondant.
- Interaction d'Ember et Elemental Edge sur le slam chargé.
- Coût d'endurance effectif de Shield Charge et utilité du portage face à
  Heavy Grip ×1,5.
- Choix du trinket vanilla, sa consommation d'adrénaline, son cooldown et
  ses interactions avec Rising Thrill/Shield Riposte.

## Drengr: Lifestealer 40

Identifiant : `dreng-jotun-heir-level-40`

Ce fork consacre exactement 40 points à son premier palier :

- 38 nœuds passifs uniques ;
- Ready Answer ;
- Ground Strike.

Les mécanismes déjà actifs à ce palier sont l'épée équipée, Heavy Grip, la
parade chargée, le slam, 0,2 % de leech physique, davantage de leech/régénération
sur la branche voisine, la réduction/coût du bloc et Breath of Embers
(15 % des dégâts physiques en feu supplémentaire). Trois derniers nœuds
ajoutent leech/régénération, stagger des attaques chargées et zone de slam.

Une forte branche d'épée et un vrai bonus de rune shield ne tiennent pas
simultanément avec toutes ces mécaniques dans 40 points : le meilleur chemin
calculé exige 48 points sans gros rune notable, ou davantage avec Runeforged
Aegis et un notable d'épée. Le fork ne masque donc pas cette contrainte.
Le premier gros rune shield arrive juste après le palier, au cours de la
reconstruction, puis les branches d'épée, de trinket, d'arbalète, de feu,
de carry et d'armure sont reconnectées.

Le format JSON décrit des nœuds actuellement investis ; il ne peut pas
enregistrer une historique de clic avec suppression et reconstruction.
Les « étapes » du curseur sont l'ordre de présentation, tandis que le budget
compte les nœuds uniques plus leurs maîtrises. Le palier 40 désigne l'état
atteint après les 39 premières entrées du fork, pas le nombre brut d'actions
historiques.

## Vérifications locales

Utiliser les outils locaux sans réseau sauf autorisation explicite :

```sh
python3 scripts/inspect_preset.py runic-fireblood-drengr
python3 scripts/inspect_preset.py dreng-jotun-heir --details
python3 scripts/inspect_preset.py dreng-jotun-heir --redundant
python3 scripts/inspect_preset.py dreng-jotun-heir --target own10023 --target own10789
python3 scripts/plan_route.py --start g2 --allow-unimplemented own12309
```

Pour chaque modification :

1. valider identifiants, connexions ordonnées, nœuds cachés et doublons ;
2. valider les noms exacts de maîtrise ;
3. vérifier les budgets passifs et d'ascendance ;
4. tester un aller-retour import/export et le rejet sans remplacement ;
5. mesurer les distances des cibles et la suppression proposée d'un `Path`.

Ne pas présenter un résultat comme testé dans le navigateur ou en jeu sans
avoir réellement exécuté ces vérifications.
