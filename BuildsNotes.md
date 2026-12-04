# Notes de conception — presets Drengr

## Mise à jour Path of Valheiman 7.0

Les données 7.0 ont été extraites localement de l'assembly fourni, sans accès
wiki. Le dump 7.0.3 contient 4 343 nœuds combat, 1 047 nœuds craft, 30 sockets et
15 ascendances. Les presets ont été remis sur ce graphe : leurs identifiants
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
- Les 15 ascendances sont disponibles séparément. Jotun Heir garde ses
  identifiants, mais le visualiseur accepte désormais toute classe dont le
  nœud de départ diffère, y compris Soulkeeper (`start_1`).
- Placement visuel des ascendances : Jotun Heir/Berserker/Mead Jarl au
  sud-ouest ; Gatesguard à l'ouest ; Steelskaldr/Fatebinder au nord-ouest ;
  Storm Lord/Element Weaver/Seeress au nord ; Serpent Keeper/Soulkeeper au nord-est ;
  Dusk Marksman au sud-est ; Arena Spearman/Phantom/Siege Master au sud. Les
  coordonnées internes de chaque arbre restent celles du dump 7.0 ; seul le
  centre global est déplacé pour éviter les superpositions des 15 classes.
- Les noms et options russes du dump sont remplacés par les traductions anglaises
  embarquées dans `PassiveTree.loc.english.txt`, notamment pour toutes les
  nouvelles ascendances, leurs nœuds et leurs maîtrises.
- Le convertisseur vérifie explicitement qu'aucun caractère cyrillique ne reste
  dans un nœud d'ascendance ou son HTML. La sortie JavaScript est régénérée
  avec la même donnée et le script de page utilise un paramètre `?v=7.0.3`
  pour éviter qu'un navigateur reprenne un ancien `tree-data.js`.
- La localization mentionne aussi Gatesguard, mais le fichier de classes 7.0
  était absent en 7.0.0 mais il est complet en 7.0.3. Son champ `sub` indique
  explicitement « Warden · SI », bien que la note de design mentionne un
  prototype magique. Il est donc classé **Warden**, placé entre le secteur
  Drengr sud-ouest et Warden nord-ouest, et traduit intégralement en anglais.
- Secteurs écran retenus : Drengr en sud-ouest ; Warden (Steelskaldr,
  Fatebinder) au nord-ouest ; Gatesguard à l'ouest entre les deux ; Storm Lord,
  Element Weaver et Seeress au nord ; Trickster (Serpent Keeper, Soulkeeper)
  au nord-est ; Dusk Marksman au sud-est ; Arena
  Spearman, Phantom et Siege Master au sud. Les coordonnées internes restent
  celles du dump, seul le centre de classe est déplacé.
- Les sockets sont visibles mais les effets de rayon des gemmes ne sont pas
  encore simulés : la DLL contient les images et les sockets, pas un catalogue
  7.0 exploitable de leurs règles. L'outil ne doit donc pas prétendre calculer
  le gain d'une gemme.

Le routage au clic est de nouveau exposé dans « Automatic routing » : plus
court ou plus bénéfique, avec un détour maximum réglable à deux ou trois nœuds.

### Ascendances 7.0.3 par classe

Le champ `sub` du dump 7.0.3 classe explicitement :

| Classe de départ | Ascendances |
| --- | --- |
| **Dreng · STR** | Jotun Heir, Berserker, Mead Jarl |
| **Warden · SI** | Steelskaldr, Fatebinder, Gatesguard |
| **Seidman · INT** | Storm Lord, Element Weaver, Seeress |
| **Trickster · DI** | Serpent Keeper, Soulkeeper |
| **Wanderer · DEX** | Dusk Marksman |
| **Armsman · SD** | Arena Spearman, Phantom, Siege Master |

Gatesguard est officiellement Warden malgré son thème d'étrier runique,
de sorts et de bouclier. Seeress est officiellement Seidman et Soulkeeper
officiellement Trickster. Cette classification n'est donc pas une inférence.

Le champ `access` du dump 7.0.3 marque en early access (`subscription`) :
**Steelskaldr, Storm Lord, Phantom, Siege Master, Gatesguard et Soulkeeper**.
Le planificateur les affiche avec un petit badge discret « EARLY ACCESS » dans
leur anneau. C'est un indicateur d'accès du mod, pas un état de déblocage du
profil du joueur, donc leur arbre reste consultable et planifiable.

### Recommandation de nouveau preset hybride

#### Épée une main ou deux mains avec Heavy Grip

Pour le profil Warden recherché, l'épée **deux mains portée avec Heavy Grip**
est le meilleur point de départ :

- elle conserve le bouclier, donc Ready Answer, Quick Riposte, Tempered Guard,
  le bloc et l'aura Guarding Pulse restent disponibles ;
- elle bénéficie à la fois des bonus `TwoHanded` (Giant's Grip, Two Steady
  Hands, etc.) et des bonus `Swords` (Scarlet Flourish, Loyalty to the Sword,
  Iron Song, Gap in the Mail, Jarl's Verdict) ;
- Heavy Grip est un échange de puissance contre endurance : les attaques coûtent
  davantage et il faut Two Steady Hands, les réductions de coût et la nourriture ;
- une épée à une main est le choix sûr si l'endurance, la vitesse ou le nombre
  d'attaques deviennent prioritaires, mais elle ne reçoit pas les bonus
  `TwoHanded`. Elle ne permet pas de tirer le meilleur parti de Heavy Grip.

Le build n'a pas besoin de s'appuyer sur les slams. Ground Strike n'existe
plus comme maîtrise dans les données 7.0.3 ; les slams viennent donc seulement
d'une arme ou d'un effet qui les produit déjà. Les bonus de slam et d'aftershock
doivent être considérés comme des améliorations opportunistes, pas comme le
noyau. Le noyau reste parade → charge/riposte → coup d'épée à deux mains, avec
feu, rune shield, aura et staff + shield en mode secondaire.

Le meilleur point de départ pour un joueur qui veut encaisser, riposter,
changer d'arme et conserver une composante magique est **Warden + Gatesguard**.

Pourquoi :

- Gatesguard est officiellement Warden (`sub: Warden · SI`), donc Strength et
  Intelligence sans forcer tout l'accès vers l'extrémité Armsman.
- Shield in the Casting Hand permet d'utiliser un bouclier avec le style
  magique et relie directement la défense à l'eitr/rune shield.
- Runes Rekindled, Runic Bulwark et Shield into the Blow transforment le rune
  shield en récupération, armure/stagger et dégâts de sort.
- Between the Roots of Yggdrasil ouvre des portes dans l'arbre passif, ce qui
  aide à relier une branche melee défensive à une branche Intelligence sans
  payer tout le trajet géographique.
- L'épée ou la hache restent possibles : Ready Answer, Ground Strike,
  heavy-grip/Shield et les notables de dégâts physiques restent indépendants
  de l'ascendance. Le staff + shield donne l'option magique au lieu d'exiger
  un deuxième preset.

Compromis connus :

- Gatesguard est `access=subscription` et donc early access.
- Colossus Leap, Jotun's aftershock et l'ancien carry/slam de Jotun Heir sont
  perdus ; ce n'est pas un Fireslamer clone.
- Le build doit choisir une priorité finale entre **épée/burn** et **hache/
  bleed/armour break**. Les deux peuvent être préparés dans l'arbre, mais
  les points de spécialisations tardives doivent ensuite se concentrer sur
  une arme.
- Les slams ne justifient pas à eux seuls Jotun Heir : Ground Strike,
  Fist's Release, les bonus de zone, le stagger chargé et le feu sont déjà
  accessibles dans l'arbre passif. L'ascendance peut donc être réservée à la
  composante que le passif couvre moins bien — ici la défense runique, l'eitr,
  le staff + shield et les portes entre branches.
- Arena Spearman/Phantom conviennent mieux à un projet technique Armsman,
  mais éloignent davantage Intelligence et rendent le côté tank runique moins
  naturel. Jotun Heir reste le meilleur choix si les slams de masse et la
  défense physique dominent tout le reste.

Direction proposée pour le futur preset : départ Warden, bouclier runique,
Heavy Grip, Ready Answer, parry/retaliation, puis soit épée Ground Strike +
fire, soit hache alternative attack + bleed, avec eitr comme soutien et
Gatesguard comme pont entre les deux moitiés du build.

Pour une magie seulement « ponctuelle », Dreng ou Armsman restent valides et
peuvent être meilleurs si le cœur du personnage doit rester melee :

- **Dreng** : garde la progression physique, rage, slam, endurance et feu
  près du départ ; une maîtrise comme **Molten Strike**, Breath of Embers ou
  quelques nodes d'eitr ajoutent seulement une couche magique sans modifier
  l'identité physique.
- **Armsman** : meilleur si épée/hache, vitesse, précision et attaque
  alternative sont plus importants que l'armure lourde ; il paie davantage
  pour atteindre le cœur Intelligence, donc le staff ou les sorts restent
  plutôt un outil secondaire.
- **Warden/Gatesguard** : recommandé si rune shield, staff + shield, ports,
  support d'aura ou le mélange vraiment fréquent arme/magie compte autant que
  la riposte. C'est le choix le plus couteau suisse, mais il déplace
  naturellement des points vers eitr, rune shield et soutien.

En résumé : Dreng pour « physique d'abord, magie légère » ; Armsman pour
« technique d'arme d'abord, magie légère » ; Warden pour « deux modes
arme/magie réellement utilisés ». Avec la parade comme unique déclencheur
commun, Warden reste le choix le plus cohérent, pas le seul viable.

#### Bonus direct du départ Warden

Le départ Warden influence bien les dégâts d'épée, mais pas avec un bonus
spécifique « épée » :

- `Battlecraft` / `Firm block` (`g1_x1`) donne **6 % d'augmentation des dégâts
  des attaques** et **6 % des dégâts de sorts** ;
- le bonus d'attaque s'applique donc aux attaques d'épée et de hache, ainsi
  qu'aux autres attaques admissibles, puis s'ajoute aux futurs bonus
  spécifiques à l'arme ;
- `Runic Plating` / `Swift healing` (`g1_x0`) donne à l'inverse **+5 armure**
  et **+6 rune shield**, sans dégâts ;
- le départ `Reach` lui-même n'ajoute aucun modificateur : ce sont ses deux
  petits nœuds suivants qui définissent la spécialisation.

De plus, le chemin Warden arrive à Iron Song en environ 30 points si les
cibles sont prises dans cet ordre, et le cœur épée → Ember/feu en environ
47 points. Ce n'est donc pas la voie la plus courte pour un pur spécialiste
épée, mais les 6 % génériques d'attaque sont conservés pour toutes les armes
et les 6 % sort soutiennent le mode magique. Le nom anglais rendu par la
localization 7.0.3 est `Swift healing` / `Firm block`; le dump brut utilise
les libellés de conception `Runic Plating` / `Battlecraft`.

### Une pointe de support sans quitter le rôle

Le support léger doit rester secondaire au tank/riposte :

1. **Aucune ascendance de lien complète** : Gatesguard reste prioritaire.
   Fatebinder ou Mead Jarl transformerait le personnage en support spécialisé
   et déplacerait trop de points.
2. **Préférer un support passif qui arrive naturellement** :
   - `Shield After the Blow` restaure 5 points de vie sur bloc et renforce
     déjà le gameplay de riposte ;
   - `Warmth in the Veins` donne +15 % d'effet de soin ;
   - `Living Presence` augmente l'effet des auras et leur zone avec la vie
     maximale, sans exiger une mécanique de lien ;
   - `Thread of Life` / `Outstretched Thread` ajoutent peu de partage de
     régénération, seulement si une aura ou un allié lié est réellement utilisé.
3. **Budget conseillé : 3 à 6 points**, pas une branche complète. Prendre
   `Warmth in the Veins` ou `Living Presence`, puis une seule petite option
   de lien si l'équipe utilise déjà ce système.
4. Si le groupe comporte un vrai support, préférer la version défensive du
   profil : `Shield After the Blow`, Tenacity/fournisseur de fortification et
   un générateur de rune shield. Le joueur aide alors l'équipe en tenant la
   ligne et en laissant les dégâts concentrés, sans investir dans une mécanique
   de soin distante.

Fatebinder devient une vraie option seulement si le joueur accepte de jouer
autour d'un allié lié, d'un slot de trinket supplémentaire et de plusieurs
nodes de maintien de lien. Ce n'est pas une « petite touche » et doit être
choisi comme axe principal de l'ascendance.

Pauldrladin utilise quatre jalons de refund :

1. **40 points — Early shell** : garder assez d'offense/rune pour démarrer,
   puis réallouer le petit embranchement faible vers la grappe rune/armure.
2. **75 points — Parry core into weapon** : récupérer les points du début
   redondants pour terminer Ready Answer, Blood for Blood et Breath of Embers.
3. **115 points — Sword and aura** : retirer l'excès de stagger chargé au
   profit d'Iron Song et de la source d'aura `Long-Resounding Sign`.
4. **130 points — Defensive finish** : si le dernier gain de zone chargée
   n'est plus utile, le remplacer par Forged Inscription et ses petits passifs
   armure/rune.

Ces jalons sont stockés dans `paths.respecs`, affichés par l'interface et
documentent une allocation humaine. Ils ne modifient pas rétroactivement les
identifiants du chemin final.

Par défaut aucun anneau de refund n'est dessiné. L'utilisateur choisit un
jalon numérique dans le panneau ; alors seulement les nœuds à retirer sont
entourés d'orange et les cibles à reprendre en vert. Les cercles rouges
existants ne concernent pas les respecs : ils désignent les nœuds déconnectés
du parcours et restent signalés par la légende « Disconnected ».

### Parade, riposte et support d'aura

Le déclencheur commun existe, mais il faut distinguer deux couches :

- **La parade finance déjà le tank/DPS** : Blood for Blood, Shield After the
  Blow, Quick/Ready Answer, Tempered Guard, Rune of the Counterblow et les
  branches d'eitr/bloc donnent charge, récupération, fortification, dégâts ou
  ressources.
- **Le support vient de `Living Presence` + la maîtrise `Guarding Pulse`** :
  pendant un bloc, l'aura du joueur pulse à sa puissance indiquée pendant
  3 secondes, puis entre en cooldown. C'est exactement le lien
  parade/bloc → effet pour les alliés recherché.
- `Guarding Pulse` ne crée aucune aura. Il faut une aura réelle fournie par
  l'équipement, un trinket ou un autre effet. Les nœuds `Banner's Circle`,
  `Strength Beneath the Banner`, `Banner's Trace`, `Echo of Presence` et
  `Living Presence` améliorent une aura existante, mais ne sont pas une source
  de soin en eux-mêmes.
- Le chemin le plus court vers `Living Presence` est de 14 points depuis g2
  via la branche Armsman/Flesh ; ce n'est pas gratuit au début d'un Warden,
  mais il devient une petite branche support très cohérente une fois l'arme,
  la parade et le rune shield en place.
- Si l'aura choisie soigne, Guarding Pulse peut fournir le heal de zone
  demandé ; sinon il faudra `Warmth in the Veins`/`Give the Excess` pour
  améliorer et redistribuer du soin existant. Aucun nœud trouvé dans le dump
  ne dit simplement « une parade soigne automatiquement tous les alliés » ;
  ne pas présenter cette mécanique sans source d'aura ou de heal vérifiée.

La forme finale recommandée est donc : **parade → charge/riposte + endurance
ou fortification personnelle**, et en parallèle **bloc → pulse d'une aura
d'équipe existante**. C'est le meilleur 2-en-1 tank/DPS/support sans basculer
dans Fatebinder.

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
162 nœuds passifs + 8 maîtrises = 170 points, plus 8 points d'ascendance.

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
vie physique. Budget : 162 nœuds passifs + 8 maîtrises = 170 points, plus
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

## Warden: Pauldrladin

Identifiant : `pauldrladin`

Nouveau profil Warden/Gatesguard conçu directement pour la 7.0.3 : départ
`g1`, bouclier runique, parade, riposte, arme melee flexible et une pointe de
support d'aura. Le parcours compte 161 nœuds passifs et 9 maîtrises, soit 170 points passifs
sur le plafond de 170 ; l'ascendance ajoute 8 points séparés.

Les jalons sont regroupés en grappes locales, sans sauter les petits passifs
utiles entre les cibles :

- **Étapes 0–13 :** rune/eitr initial, puis Rune Beneath Steel sans repasser
  par la branche `br0_9/br0_8`.
- La source d'aura **Trinkets Become Auras** arrive ensuite sur
  **Long-Resounding Sign**, via quatre nœuds depuis `g2_r_3`. Guarding Pulse
  à l'étape 68 peut alors transformer l'effet du trinket en pulse lors du bloc.
- **Suite :** rune/armure complète, Heavy Grip, parade.
- Le tout début n'est plus uniquement rune shield : `g1_x0` donne +6 rune
  shield, puis `own9542` mène à `own9554` et `own9566` pour **+4 maximum
  eitr + 6 % de régénération chacun**. `Runeforged Aegis` suit à l'étape 5
  avec **+10 % maximum eitr**, +12,5 % rune shield et +15 % armure. Le build
  dispose ainsi d'une vraie réserve et régénération d'eitr avant Heavy Grip.
- **12–52 :** Heavy Grip, parade, Ready Answer, Blood for Blood,
  Lightened Forging, Shield After the Blow et Quick Riposte. La défense
  commence donc à produire des gains avant la spécialisation d'arme.
- **53–88 :** Breath of Embers, le cluster d'aura/heal jusqu'à
  `Living Presence` avec **Guarding Pulse**, puis les petits nœuds d'épée
  jusqu'à Iron Song. Les petits passifs sont conservés autour des notables,
  plutôt qu'un simple enchaînement de nœuds « Path ».
- **89–131 :** trinkets, charge, Fist's Release, Circle of the Heavy Blow
  et compléments voisins. Les longs détours Wanderer, carry, `Life in the Fist`
  et chaîne d'aura redondante sont supprimés.

`Living Presence` avec **Guarding Pulse** : pendant un bloc, l'aura
  existante pulse pendant 3 secondes pour les alliés proches. Elle ne crée ni
  aura ni soin sans source externe.
- La source `Trinkets Become Auras` est prise sur **Long-Resounding Sign**
  à l'étape 26. Knot's Strength, Ward's Lingering Whisper et le détour
  `Life in the Fist` sont retirés ; les points économisés servent aux passifs
  proches d'épée, de rune shield et de défense.
- `Warmth in the Veins` avec **Give the Excess** améliore le healing et peut
  redistribuer l'excédent ; cela complète le pulse sans imposer Fatebinder.
- Sword, rolling charge, Fist's Release, Circle of the Heavy Blow, hache ou
  arme à deux mains peuvent coexister ; la spécialisation finale reste
  volontairement ouverte à la hache et à l'épée.
- Ground Strike n'est pas alloué car sa maîtrise est absente des données
  7.0.3. Les slams dépendent donc d'une arme ou d'un effet qui en produit déjà.

La coupe à 170 retire en priorité les excursions tardives vers le carry,
les longues chaînes d'aura, la ballista et les branches de vie secondaires.
Le noyau parade/riposte, le pulse d'aura, le feu/charge, l'armure et le
rune shield restent avant les compléments.

Ascendance Gatesguard :

- `oracle-gates-small` → `oracle-gates` pour rune shield et portes ;
- `own3` → `own4` pour Staff Shield ;
- `own5` → `own6` pour recharge/réserve du rune shield ;
- `own9` → `own10` pour conversion rune shield → armure/stagger.

Gatesguard est early access dans 7.0.3, mais son arbre est complet et traduit.
Le preset privilégie la défense runique et la riposte plutôt qu'un full support
Fatebinder ou le routeur de slams de Jotun Heir.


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
Une aura peut être obtenue de plusieurs sources : la plus adaptée à
Pauldrladin reste **Trinkets Become Auras** sur **Long-Resounding Sign** ou
**Knot's Strength**, puis **Guarding Pulse** sur Living Presence. Ces deux
mécaniques ont des effets différents : l'une crée une aura de trinket,
l'autre fait pulser une aura existante pendant un bloc. Ni l'une ni l'autre
ne garantit à elle seule un heal allié.
