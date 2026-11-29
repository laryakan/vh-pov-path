const PRESETS = [
  {
    "id": "dreng-jotun-heir",
    "label": "Drengr: Runic Sword Lifestealer",
    "description": "Dreng with Jotun Heir, a two-handed sword and a parry-capable shield via Heavy Grip. The route prioritises short, high-value paths: generic damage and area, early rune shield and armour, Heavy Grip, Ready Answer, physical leech, then sword and trinket damage; a crossbow is a short secondary branch. Fire, rage, charged slams and heavy-armour carry synergies support the later game. This is an indicative route, not an in-game-verified optimum.\n\nProgression: Seidr Confluence at step 9 and Runeforged Aegis at 13 establish generic critical/area and rune-shield value. Generic slash and critical branches follow before Heavy Grip at 28 and Shield Charge at 33. Ready Answer arrives at 51, Blood for Blood at 56, and the charged/fire core is completed by Breath of Embers at 70. Ground Strike is step 77; Scarlet Flourish follows at 87, Gap in the Mail at 100 and Iron Song at 105. Rising Thrill and Shield Riposte support vanilla trinkets at 110 and 108 respectively; Siege Crossbow finishes at 115. Fist's Release is at 139, Circle of the Heavy Blow at 141 and Decisive Swing at 152. The route uses 289 passive nodes plus 11 mastery points for exactly 300 points, and 8 separate ascendancy points.\n\nGround Strike turns the sword's alternative attack into a ground slam. Under the local slam rules, half of its slash and pierce becomes blunt and the other half is lost; elemental and other damage remains whole. Ember of the Maul can therefore scale from the blunt damage created during that slam after a parry, but not from an ordinary sword hit without blunt damage. Ember multiplies that hit's stagger build-up by 0.55. Gap in the Mail and Jarl's Verdict provide 60% increased sword critical strike chance together, not 60 percentage points: a 5% base sword chance becomes 8% from those two effects alone.\n\nIron Song's Elemental Edge gives 60% increased elemental damage with swords on charged attacks. Breath of Embers, Molten Strike and conditional Ember fire feed it. Fire's Bite, Circle of the Heavy Blow and Blade's Furrow improve build-up; build-up is not a flat ailment chance. Fist's Release spreads 30% of the first charged hit's damage to nearby enemies, not extra damage to the first target. Charges do not stack and their sources have cooldowns. A crossbow shot consumes a stored charge and can leave the next slam uncharged.\n\nSustain uses physical life leech, Sip of Life, health on kill, Quick riposte, regeneration and heavy-armour value. Life leech does not apply to fire, burning, bleed, thorns or echoed hits. Nearby Sip of Life replaced a distant leech branch; Forged Inscription, Old Drengr's Armour, Tempered by Scars and Armour and Rune Shield replace weak late health or regeneration detours. Porter's Shoulders and Traveller's Megingjord turn carry capacity into reduced two-handed attack stamina cost. Rising Thrill and Shield Riposte improve adrenaline gain on consecutive hits and blocks respectively; verify trinket cooldowns and conditions in game.\n\nSelection rule: short paths are preferred among equally useful effects; a multi-node detour must lead to a named damage, sustain, trinket or defensive target and should not merely cross the tree. The path avoids dead-end Jump/balista travel. The route crosses g1_r_3, g3_r_3 and c3_2_5, marked unimplemented in the dump, and the g2 start is marked unimplemented without a verified Awakening connection. Verify in game. PoVDB: game 6.0.14, extracted 16 November 2026.",
    "equipment": "Use a two-handed sword with a parry-capable shield once Heavy Grip is available at step 28. Heavy Grip allows the combination but multiplies attack stamina cost by 1.5 while the other hand is occupied. Prefer enough stamina, armour and food to attack, parry and dodge reliably; confirm the exact sword supports the desired two-handed and Ground Strike interactions in game.\n\nGround Strike at step 77 changes the alternative attack into a ground slam. On a sword, the slam converts half of slashing and piercing damage to blunt and loses the other half. Ember's extra fire therefore matters on that slam, not on a normal physical sword slash without blunt damage. Rising Thrill increases adrenaline gain on consecutive hits and Shield Riposte increases it on block recently. Together they support more frequent vanilla trinket activation without claiming the trinket is guaranteed or always available. Verify the chosen trinket's cooldown and requirements in game. Siege Crossbow at step 115 provides a small, early ranged branch with reload speed and damage; a ranged shot consumes a stored charge.\n\nPhysical attack life leech, regeneration and conditional healing are the sustain plan. Traveller's Megingjord turns maximum carry capacity into reduced two-handed attack stamina cost; Porter's Shoulders and nearby carry nodes improve this threshold while also increasing inventory tolerance. Fire and burning do not leech, and parry-based recovery requires actual successful parries. Poison and spirit bypass rune shield.",
    "ascendancy": "Try the first eligible Halls of Oaths tier when ready for its final boss; choose Jotun Heir at the altar. There is no verified character level for this.\n\nMeasured Slams and Rhythm of the Colossus support charged slams; Wide Slams and Second Tremor then provide area and an actual 100% aftershock chance with charged slams. Strong Back and Shoulders of the Colossus add +25 carry weight and +50% maximum carry capacity. This keeps the carry-boosted stamina economy while replacing the old fortification branch.\n\nColossus Leap's weapon-type restriction matters for a sword: it applies to club alternative attacks, so With All Your Weight is not selected here. Rumble of the Deep would only repeat an existing aftershock; Second Tremor already provides the initial source more reliably. Earn two separate ascendancy points per tier, up to eight.",
    "paths": {
      "format": "pov-path",
      "version": 1,
      "passive": [
        {
          "id": "g2",
          "description": "Suggested Dreng Armour start. The dump marks it unimplemented and does not connect it to Awakening; verify in game."
        },
        {
          "id": "g2_x0",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "br1_9",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "br1_8",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd1_a_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd1_a_2",
          "description": "Path: ."
        },
        {
          "id": "sp1_2",
          "description": "Path: ."
        },
        {
          "id": "sd1_b_2",
          "description": "Path: ."
        },
        {
          "id": "sd1_b_1",
          "description": "Path: ."
        },
        {
          "id": "own9470",
          "description": "Seidr Confluence: 30% increased critical strike chance 10% increased area of effect 15% increased spell damage +8 Strength +8 Intelligence."
        },
        {
          "id": "own9482",
          "description": "Lasting Resolve: 8% increased effect duration +4% stagger resistance."
        },
        {
          "id": "own9488",
          "description": "Lasting Resolve: 20% increased effect duration +10% stagger resistance."
        },
        {
          "id": "own9476",
          "description": "Lasting Resolve: 8% increased effect duration +4% stagger resistance."
        },
        {
          "id": "own9464",
          "description": "Runeforged Aegis: 15% increased armour 12.5% increased rune shield 10% increased maximum eitr +8 Intelligence +8 Strength."
        },
        {
          "id": "own9459",
          "description": "Ironblood: 15% increased health regeneration +5 armour +15 Strength."
        },
        {
          "id": "own9317",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9360",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_2",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9879",
          "description": "General Melee: 8% increased melee damage with attacks."
        },
        {
          "id": "own9891",
          "description": "General Melee: 8% increased melee damage with attacks."
        },
        {
          "id": "own9897",
          "description": "General Melee: 8% increased melee damage with attacks."
        },
        {
          "id": "own9903",
          "description": "Drengr's Swing: 20% increased melee damage with attacks 10% increased melee area of effect with attacks."
        },
        {
          "id": "own9417",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_2_2",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9423",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_2_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13710",
          "description": "Heavy Grip: You can hold two-handed weapons in one hand ×1.5 attack stamina cost while your other hand is occupied."
        },
        {
          "id": "own9353",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9336",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10029",
          "description": "Blocking: 6% increased block power."
        },
        {
          "id": "own10035",
          "description": "Blocking: 6% increased block power."
        },
        {
          "id": "own10023",
          "description": "Shield After the Blow improves block power, block stamina cost and health on block. Choose Shield Charge: sprint while blocking to push enemies with the shield. Carry weight raises the size of enemies that can be rolled; damage and knockback still scale from block power.",
          "mastery": "Shield Charge"
        },
        {
          "id": "own10017",
          "description": "Blocking: 6% increased block power 2% reduced block stamina cost."
        },
        {
          "id": "own9365",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9373",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9330",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9361",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g3_r_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g3_r_2",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9418",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11805",
          "description": "Slash Damage: 6% increased slashing damage."
        },
        {
          "id": "own11823",
          "description": "Slash Damage: 6% increased slashing damage."
        },
        {
          "id": "own11829",
          "description": "Slash Damage: 15% increased slashing damage."
        },
        {
          "id": "own11850",
          "description": "Critical strikes: 12% increased critical strike chance +6% critical strike damage."
        },
        {
          "id": "own11844",
          "description": "Lot of Battle: 30% increased critical strike chance +15% critical strike damage."
        },
        {
          "id": "own11856",
          "description": "Critical strikes: 12% increased critical strike chance +6% critical strike damage."
        },
        {
          "id": "own11455",
          "description": "Parry and Buckler: 5% increased parry bonus."
        },
        {
          "id": "own11437",
          "description": "Parry and Buckler: 5% increased parry bonus."
        },
        {
          "id": "own11449",
          "description": "Duelist's Rim improves parry bonus. Choose Ready Answer to charge the next weapon attack after a successful parry; cooldown 2 s.",
          "mastery": "Ready Answer"
        },
        {
          "id": "own9354",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9325",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11401",
          "description": "Life Leech: +0.3 health regeneration."
        },
        {
          "id": "own11413",
          "description": "Life Leech: +0.3 health regeneration +0.2% life leech from physical attack damage."
        },
        {
          "id": "own11419",
          "description": "Blood for Blood: +1.5% life leech from physical attack damage on parry recently +2.25 health regeneration on parry recently."
        },
        {
          "id": "own9435",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10299",
          "description": "Armour: +6% equipment ease 6% increased armour."
        },
        {
          "id": "own10317",
          "description": "Armour: 6% increased armour."
        },
        {
          "id": "own10305",
          "description": "Armour: +6% equipment ease."
        },
        {
          "id": "own10311",
          "description": "Lightened Forging improves equipment ease and body armour when hit recently. Choose Tempered Guard for +1 fortification on block.",
          "mastery": "Tempered Guard"
        },
        {
          "id": "own11482",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own11488",
          "description": "Stored Fury: 80% increased stagger build-up with charged attacks 30% increased charged attack damage."
        },
        {
          "id": "own11470",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own10651",
          "description": "Blunt Damage: 6% increased blunt damage."
        },
        {
          "id": "own10699",
          "description": "Blunt Damage: 16% increased armour break build-up."
        },
        {
          "id": "own10705",
          "description": "Bone Beneath Iron improves blunt damage and armour break on block recently. Choose Ember of the Maul: the next hit after parrying gains 27% of blunt damage as extra fire, while stagger build-up is multiplied by 0.55. On a sword, its fire bonus relies on the blunt damage produced by Ground Strike's slam; ordinary slashes do not become blunt.",
          "mastery": "Ember of the Maul"
        },
        {
          "id": "own10335",
          "description": "Fire damage: 6% increased fire damage."
        },
        {
          "id": "own10341",
          "description": "Fire damage: 6% increased fire damage."
        },
        {
          "id": "own10347",
          "description": "Breath of Embers grants 15% of physical damage as extra fire. Choose Molten Strike for another 6%. Neither converts away slashing damage.",
          "mastery": "Molten Strike"
        },
        {
          "id": "own10155",
          "description": "Slam Shockwave: 4% increased slam area of effect."
        },
        {
          "id": "own10161",
          "description": "Slam Shockwave: 4% increased slam area of effect."
        },
        {
          "id": "own10167",
          "description": "Slam Shockwave: 4% increased slam area of effect."
        },
        {
          "id": "own10179",
          "description": "Slam Shockwave: 4% increased slam area of effect."
        },
        {
          "id": "own10191",
          "description": "Circle of Broken Earth: 15% increased slam knockback on stagger with slams recently 10% increased slam area of effect."
        },
        {
          "id": "own10173",
          "description": "Slam Shockwave: 4% increased slam area of effect."
        },
        {
          "id": "own10185",
          "description": "Old Fighter's Sweep offers Ground Strike: replace a heavy weapon's alternative attack with a ground slam. Sledges already create slams on primary attacks, but the sword needs this mastery.",
          "mastery": "Ground Strike"
        },
        {
          "id": "sp1_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9956",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_1_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12230",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12236",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12242",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12248",
          "description": "Scarlet Flourish: 60% increased sword damage on parry recently 10% increased bleed damage with swords."
        },
        {
          "id": "c3_1_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11918",
          "description": "Rune shield: +8 rune shield."
        },
        {
          "id": "own11930",
          "description": "Rune shield: +8 rune shield."
        },
        {
          "id": "own11936",
          "description": "Rune shield: +8 rune shield."
        },
        {
          "id": "own11942",
          "description": "Caster's Weave: +20 rune shield 12.5% increased rune shield from equipped body armour."
        },
        {
          "id": "own12098",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12092",
          "description": "Swords: 4% reduced sword stamina cost with attacks."
        },
        {
          "id": "own12086",
          "description": "Swords: 4% reduced sword stamina cost with attacks."
        },
        {
          "id": "own12056",
          "description": "Swords: 8% increased sword damage 4% reduced sword stamina cost with attacks."
        },
        {
          "id": "own12050",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12062",
          "description": "Swords: a travel passive toward Gap in the Mail. Choose Strength or another attribute needed for equipment."
        },
        {
          "id": "own12068",
          "description": "Swords: 16% increased ailment build-up with swords."
        },
        {
          "id": "own12074",
          "description": "Gap in the Mail: 30% increased sword critical strike chance. With Jarl's Verdict, this gives 60% increased sword critical strike chance, which multiplies the sword's base chance rather than adding 60 percentage points."
        },
        {
          "id": "own12044",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12080",
          "description": "Loyalty to the Sword: 20% increased sword damage 10% reduced sword stamina cost with attacks."
        },
        {
          "id": "own12104",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12110",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12116",
          "description": "Iron Song adds sword damage, attack speed after parry and sword critical damage. Choose Elemental Edge: 60% increased elemental damage with swords with charged attacks. Ember and Molten Strike feed this elemental damage, subject to their conditions.",
          "mastery": "Elemental Edge"
        },
        {
          "id": "own13442",
          "description": "Adrenaline and Trinkets: a travel passive toward Rising Thrill and Shield Riposte; choose its available attribute for equipment or sustain."
        },
        {
          "id": "own13454",
          "description": "Adrenaline and Trinkets: travel toward Shield Riposte."
        },
        {
          "id": "own13460",
          "description": "Shield Riposte: 20% increased adrenaline gain on block recently. Supports frequent trinket activation after blocking or parrying."
        },
        {
          "id": "own13472",
          "description": "Adrenaline and Trinkets: shared connector between Shield Riposte and Rising Thrill."
        },
        {
          "id": "own13466",
          "description": "Rising Thrill: 20% increased adrenaline gain on consecutive hits recently. Supports trinket activation during sustained sword attacks."
        },
        {
          "id": "own11638",
          "description": "Crossbows: 8% increased crossbow damage."
        },
        {
          "id": "own11644",
          "description": "Crossbows: 8% increased crossbow damage."
        },
        {
          "id": "own11650",
          "description": "Crossbows: 8% increased crossbow damage."
        },
        {
          "id": "own11662",
          "description": "Crossbows: 8% increased crossbow damage."
        },
        {
          "id": "own11674",
          "description": "Siege Crossbow: 10% increased crossbow reload speed 20% increased crossbow damage."
        },
        {
          "id": "own9951",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10203",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee 2% increased two-handed attack speed in melee."
        },
        {
          "id": "own10209",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own10221",
          "description": "Giant's Grip: 15% increased two-handed damage 5% increased two-handed attack speed."
        },
        {
          "id": "c2_2_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11770",
          "description": "Parry and Buckler: +3 health on parry."
        },
        {
          "id": "own11782",
          "description": "Parry and Buckler: +7.5 eitr on parry."
        },
        {
          "id": "own11794",
          "description": "Rune of the Counterblow restores 18.75 eitr on parry. Choose Quick riposte to recover 15% of health lost recently after a parry.",
          "mastery": "Quick riposte"
        },
        {
          "id": "sp2_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_2_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_2_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13529",
          "description": "Steadfast Bulwark: 2% reduced block stamina cost."
        },
        {
          "id": "own13262",
          "description": "Fire damage: 16% increased burning build-up."
        },
        {
          "id": "own13322",
          "description": "Fire damage: 16% increased burning build-up."
        },
        {
          "id": "own13334",
          "description": "Fire's Bite: 40% increased burning build-up."
        },
        {
          "id": "own13298",
          "description": "Fire damage: 6% increased fire damage."
        },
        {
          "id": "own13310",
          "description": "Hand at the Brazier: 15% increased fire damage."
        },
        {
          "id": "own13274",
          "description": "Fire damage: 6% increased fire damage."
        },
        {
          "id": "own13286",
          "description": "Ashlands Flame: 15% increased fire damage."
        },
        {
          "id": "own12285",
          "description": "Charge: 8% increased charged attack area of effect 8% reduced charged attack stamina cost."
        },
        {
          "id": "own12297",
          "description": "Charge: 8% reduced charged attack stamina cost."
        },
        {
          "id": "own12309",
          "description": "Fist's Release: 10% reduced charged attack stamina cost Deal 30% of hit damage to nearby enemies with charged attacks."
        },
        {
          "id": "own12291",
          "description": "Charge: 8% increased charged attack area of effect."
        },
        {
          "id": "own12303",
          "description": "Circle of the Heavy Blow: 20% increased charged attack area of effect 80% increased ailment build-up with charged attacks."
        },
        {
          "id": "own9337",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9366",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9952",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_3_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12192",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12198",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12204",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12216",
          "description": "Decisive Swing: 30% increased charged attack damage 60% increased charged attack critical strike chance."
        },
        {
          "id": "own12210",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12222",
          "description": "Weighty Anticipation: 80% increased stagger build-up with charged attacks."
        },
        {
          "id": "own10951",
          "description": "Health and Stamina: 3% increased maximum health."
        },
        {
          "id": "own10957",
          "description": "Health and Stamina: 3% increased maximum health."
        },
        {
          "id": "own10963",
          "description": "Health and Stamina: 3% increased maximum health."
        },
        {
          "id": "own10969",
          "description": "Blood of the Long Road: 7.5% increased maximum health."
        },
        {
          "id": "c2_1_10",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9429",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_1_9",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10654",
          "description": "Thorns: +4 thorns."
        },
        {
          "id": "own10672",
          "description": "Thorns: 8% increased thorns."
        },
        {
          "id": "own10666",
          "description": "Thorns: 8% increased thorns."
        },
        {
          "id": "own10660",
          "description": "Thorns on the Cuirass adds flat thorns and more based on equipped body armour. Choose Thorny Carapace to deal thorns to touching enemies, at most once per second per enemy. It supplements retaliation but does not leech.",
          "mastery": "Thorny Carapace"
        },
        {
          "id": "own9441",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_1_7",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_2",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g1_r_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_9",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_8",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_7",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13373",
          "description": "Swords: 2% increased sword attack speed 12% increased sword critical strike chance."
        },
        {
          "id": "own13385",
          "description": "Swords: 2% increased sword attack speed 12% increased sword critical strike chance."
        },
        {
          "id": "own13391",
          "description": "Swords: 2% increased sword attack speed."
        },
        {
          "id": "own13397",
          "description": "Retainer's Hand: 5% increased sword attack speed 10% reduced sword stamina cost."
        },
        {
          "id": "own13421",
          "description": "Swords: 12% increased sword critical strike chance."
        },
        {
          "id": "own13415",
          "description": "Jarl's Verdict: 30% increased sword critical strike chance +20% sword critical strike damage."
        },
        {
          "id": "own13379",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own13409",
          "description": "Jagged Wound: 20% increased sword damage +10% bleed chance with swords."
        },
        {
          "id": "own10206",
          "description": "Rage Reserve: +4% rage effect +2 maximum rage."
        },
        {
          "id": "own10212",
          "description": "Rage Reserve: +4% rage effect."
        },
        {
          "id": "own10224",
          "description": "Berserker's Wrath improves rage capacity and effect. Choose Strikes Kindle Rage for +2 rage when hit; confirm triggering with blocks in game and do not take unsafe hits to sustain rage.",
          "mastery": "Strikes Kindle Rage"
        },
        {
          "id": "own10074",
          "description": "General Melee: 2% increased melee attack speed."
        },
        {
          "id": "own10080",
          "description": "General Melee: 2% increased melee attack speed."
        },
        {
          "id": "own10086",
          "description": "Swift Fray improves melee attack speed and ailment build-up. Choose Rolling Charge to charge the next weapon attack after a dodge; normal cooldown 2 s, perfect dodges can bypass it.",
          "mastery": "Rolling Charge"
        },
        {
          "id": "own10813",
          "description": "Carry weight: +12 carry weight."
        },
        {
          "id": "own10819",
          "description": "Carry Weight: +4% maximum carry capacity."
        },
        {
          "id": "own10801",
          "description": "Porter's Shoulders: +10% maximum carry capacity."
        },
        {
          "id": "own10807",
          "description": "Carry weight: +12 carry weight."
        },
        {
          "id": "own10777",
          "description": "Stout Straps: +30 carry weight."
        },
        {
          "id": "own10825",
          "description": "Carry weight: +12 carry weight."
        },
        {
          "id": "own10789",
          "description": "Traveller's Megingjord: +30 carry weight 2.5% reduced two-handed stamina cost with attacks per 100 points of maximum carry capacity."
        },
        {
          "id": "g3_r_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_2_10",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11991",
          "description": "Health Leech: +0.2% life leech from physical attack damage."
        },
        {
          "id": "own11997",
          "description": "Health Leech: +0.2% life leech from physical attack damage."
        },
        {
          "id": "own11835",
          "description": "Battle Hunger: +0.5% life leech from physical attack damage."
        },
        {
          "id": "own9370",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9335",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11409",
          "description": "Health and Recovery: +0.2% life leech from physical attack damage against low life enemies +4 health on kill."
        },
        {
          "id": "own11415",
          "description": "Health and Recovery: +0.2% life leech from physical attack damage against low life enemies +4 health on kill."
        },
        {
          "id": "own11421",
          "description": "Sip of Life: +10 health on kill +0.5% life leech from physical attack damage against low life enemies."
        },
        {
          "id": "g2_r_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_9",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10552",
          "description": "Hold the Rage: −4% rage loss rate."
        },
        {
          "id": "own10558",
          "description": "Hold the Rage: −4% rage loss rate."
        },
        {
          "id": "own10564",
          "description": "Held Wrath: −10% rage loss rate +1.25 s rage loss delay."
        },
        {
          "id": "own9358",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9614",
          "description": "Critical damage: +6% critical strike damage."
        },
        {
          "id": "own9602",
          "description": "Keen Instinct: +15% critical strike damage 30% increased critical strike chance."
        },
        {
          "id": "g1_r_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g1_r_2",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11535",
          "description": "Critical strikes: 12% increased critical strike chance +6% critical strike damage."
        },
        {
          "id": "own11541",
          "description": "Critical strikes: 12% increased critical strike chance +6% critical strike damage."
        },
        {
          "id": "own11547",
          "description": "Weakest Link: 30% increased critical strike chance +15% critical strike damage."
        },
        {
          "id": "own11559",
          "description": "Critical strikes: 12% increased critical strike chance +6% critical strike damage."
        },
        {
          "id": "own9422",
          "description": "Travel toward nearby armour, rune shield, sustain or damage priorities. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11852",
          "description": "Additional Strikes: 6% increased strike damage."
        },
        {
          "id": "own11846",
          "description": "Blade's Echo: 15% increased strike damage +1 additional strikes."
        },
        {
          "id": "own11807",
          "description": "Armour and Rune Shield: 6% increased armour 5% increased rune shield."
        },
        {
          "id": "own11825",
          "description": "Armour and Rune Shield: 6% increased armour 5% increased rune shield."
        },
        {
          "id": "own11831",
          "description": "Armour and Rune Shield: 15% increased armour 12.5% increased rune shield."
        },
        {
          "id": "g1_r_3",
          "description": "Travel toward nearby armour, rune shield, sustain or damage priorities. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_0_10",
          "description": "Travel toward nearby armour, rune shield, sustain or damage priorities. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11993",
          "description": "Armour and Rune Shield: 6% increased armour 5% increased rune shield."
        },
        {
          "id": "own11999",
          "description": "Armour and Rune Shield: 6% increased armour 5% increased rune shield."
        },
        {
          "id": "own11837",
          "description": "Forged Inscription: 10% increased armour from equipped body armour 12.5% increased rune shield from equipped body armour."
        },
        {
          "id": "own11517",
          "description": "Armour and Rune Shield: +8 rune shield."
        },
        {
          "id": "own11529",
          "description": "Armour and Rune Shield: +8 rune shield."
        },
        {
          "id": "own11523",
          "description": "Rune Beneath Steel: 15% increased armour +20 rune shield."
        },
        {
          "id": "own9359",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9334",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9371",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp0_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11634",
          "description": "Swords: 16% increased ailment build-up with swords."
        },
        {
          "id": "own11682",
          "description": "Swords: 16% increased ailment build-up with swords."
        },
        {
          "id": "own11688",
          "description": "Blade's Furrow: 40% increased ailment build-up with swords."
        },
        {
          "id": "g1_r_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12485",
          "description": "Recovery Through Defence: 6% increased armour."
        },
        {
          "id": "own12497",
          "description": "Recovery Through Defence: 6% increased armour."
        },
        {
          "id": "own12503",
          "description": "Recovery Through Defence: 6% increased armour."
        },
        {
          "id": "own12533",
          "description": "Old Drengr's Armour: 15% increased armour."
        },
        {
          "id": "own12515",
          "description": "Recovery Through Defence: 6% increased armour."
        },
        {
          "id": "own12521",
          "description": "Recovery Through Defence: 6% increased armour."
        },
        {
          "id": "own12527",
          "description": "Tempered by Scars: 30% increased armour when hit recently."
        },
        {
          "id": "own12488",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12518",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12524",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12530",
          "description": "Giant's Sweep: 15% increased two-handed damage in melee 10% increased two-handed area of effect in melee +15 Strength."
        },
        {
          "id": "own12500",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12506",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12536",
          "description": "Rumble of Heavy Steel: 15% increased two-handed damage in melee 15% increased area of effect on stagger with two-handed melee weapons recently +15 Strength."
        },
        {
          "id": "g3_r_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11985",
          "description": "Armour break: 12% increased damage against enemies with broken armour."
        },
        {
          "id": "own11979",
          "description": "Strike Into the Breach: 30% increased damage against enemies with broken armour."
        },
        {
          "id": "g3_r_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g3_r_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_3_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12842",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12848",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12854",
          "description": "Strength Before the Storm: 120% increased stagger build-up with charged attacks on primary attack hit recently."
        },
        {
          "id": "own12860",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12866",
          "description": "Held Might: 60% increased charged attack damage on block recently."
        },
        {
          "id": "own12872",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12878",
          "description": "Leap Before the Blow: 10% reduced charged attack stamina cost Charge your next attack on jump."
        },
        {
          "id": "own10302",
          "description": "Health and Armour: 3% increased maximum health 6% increased armour."
        },
        {
          "id": "own10308",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own10314",
          "description": "Blood Beneath Mail: 7.5% increased maximum health."
        },
        {
          "id": "own10320",
          "description": "Health and Armour: 6% increased armour."
        },
        {
          "id": "own10326",
          "description": "Forged Heart: 15% increased armour."
        },
        {
          "id": "own12356",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own12362",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own12368",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own12374",
          "description": "Flesh and Steel: +1.25 maximum health per 100 points of current armour."
        },
        {
          "id": "c3_2_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10549",
          "description": "Melee Impact: 4% reduced melee stamina cost with attacks."
        },
        {
          "id": "own10555",
          "description": "Melee Impact: 4% reduced melee stamina cost with attacks."
        },
        {
          "id": "own10561",
          "description": "Fighter’s Grip: 10% reduced melee stamina cost with attacks."
        },
        {
          "id": "own11397",
          "description": "Vital Force: 6% increased health regeneration 8% increased damage."
        },
        {
          "id": "own9650",
          "description": "Vital Force: 6% increased health regeneration 8% increased damage."
        },
        {
          "id": "own9638",
          "description": "Vigorous Heart: 15% increased health regeneration 20% increased damage."
        },
        {
          "id": "own9616",
          "description": "Health regeneration: 6% increased health regeneration."
        },
        {
          "id": "own9604",
          "description": "Hearth and Hound: 15% increased health regeneration 22.5% increased health regeneration while fed."
        }
      ],
      "asc": [
        {
          "id": "cls:jotun_heir:heart",
          "description": "Jotun Heir: ascendancy start."
        },
        {
          "id": "cls:jotun_heir:rhythm_s",
          "description": "Measured Slams: 10% reduced slam stamina cost"
        },
        {
          "id": "cls:jotun_heir:rhythm_n",
          "description": "Rhythm of the Colossus: Every second slam counts as charged"
        },
        {
          "id": "cls:jotun_heir:stance_s",
          "description": "Rooted: +10% stagger resistance while slamming"
        },
        {
          "id": "cls:jotun_heir:stance_n",
          "description": "Mountain Stance: ×1.3 armour while slamming +30% stagger resistance while slamming +50% knockback taken while slamming"
        },
        {
          "id": "cls:jotun_heir:second_s",
          "description": "Wide Slams: 10% increased slam area of effect"
        },
        {
          "id": "cls:jotun_heir:second_n",
          "description": "Second Tremor: +100% aftershock chance with charged slams"
        },
        {
          "id": "cls:jotun_heir:shoulders_s",
          "description": "Strong Back: +25 carry weight"
        },
        {
          "id": "cls:jotun_heir:shoulders_n",
          "description": "Shoulders of the Colossus: +50% maximum carry capacity"
        }
      ],
      "steps": {
        "passive": 0,
        "asc": 0
      },
      "mode": "passive"
    }
  },
  {
    "id": "runic-fireblood-drengr",
    "label": "Drengr: Fireslamer",
    "description": "Dreng/Jotun Heir frontline fighter for team tanking and solo damage: use a two-handed sledge and a parry-capable shield via Heavy Grip, with a crossbow as a ranged backup. Charged slams, fire, burning and rage support damage while health, armour, stamina, blocking, physical leech and fortification support survival. Thorns are supplementary; this route does not guarantee enemy attention, tank performance or kill speed.\n\nProgression prioritises Heavy Grip and powerful charged slams: Heavy Grip at step 20, Shield Charge at 29, Ready Answer at 23, Blood of the Long Road at 39, Blood for Blood at 51 and Stored Fury at 61. Ember of the Maul follows at 64, Breath of Embers at 68, Berserker's Wrath at 92, Rolling Charge at 95, Fist's Release at 120 and Circle of the Heavy Blow at 122. Porter's Shoulders arrives at 287 before Traveller's Megingjord at 290. Steps count nodes, not levels: 290 passive nodes plus 10 mastery points use the 300-point passive budget, with 8 separate ascendancy points.\n\nHeavy Grip is reached first along the shortest route within this plan; stamina, shield and health follow before later offensive branches. A three-node Forged Thorns detour was replaced by adjacent block, club and armour-dependent health bonuses; the Thorny Carapace mastery remains. Two travel-node loops remain to reach Heavy Grip and health earlier: removing either makes its route longer, while removing both disconnects this plan. The health and leech sources support a tank but leech needs physical attack hits, Blood for Blood's extra recovery requires a recent parry, and sustain depends on gear, food and encounters. Tempered Guard grants fortification on block; the ascendancy can add it when a slam or aftershock staggers. Fortification reduces damage from hits, not all damage, and needs repeated gains. The passive-tree Stone Stance capacity and effect bonuses are not selected. These priorities are a planning compromise, not a proven optimal progression or in-game levels.\n\nParry to charge the next attack, then strike; a dodge is a backup. Charges do not stack and their sources have cooldowns. Fist's Release spreads 30% of the first hit's damage to other nearby enemies, not extra damage to the first target; Circle of the Heavy Blow adds charged-attack area and ailment build-up, not a flat ailment chance. Their benefits depend on charged attacks; test their interactions with slams, bolts and aftershocks. The shared route crosses a jewel socket marked unimplemented in the dump: its availability and cost require an in-game check. The named sledges in the dump slam on primary attacks, so Ground Strike is not selected; do not assume every hammer has that property. Confirm your weapon counts as a club and that Heavy Grip, shield, parry and slam work together in game. Heavy Grip multiplies attack stamina cost by 1.5 while the other hand is occupied.\n\nBreath of Embers and Molten Strike add fire without converting the physical hit. Ember of the Maul adds fire after a parry but multiplies the next hit's stagger build-up by 0.55. Split the Blow converts half of blunt to slashing; Fresh Incision provides bleed chance. Conversion leaves less blunt for armour break, and its interaction with slam bleeding needs an in-game check. Fire's Bite and nearby nodes improve burning build-up, not a flat ignite chance. Fire hits may ignite; wet enemies are harder to ignite and burn out faster. Rage requires a gain source and does not benefit spells; the chosen Thorny Carapace mastery adds contact damage, while thorns also retaliate when hit and do not leech. Physical attack leech does not apply to fire, burning or thorns.\n\nThe suggested g2 Armour start is marked unimplemented and its connection to Awakening is not established in the dump. This is a planning hypothesis, not a tested build. PoVDB: game 6.0.14, extracted 16 November 2026.\n\nThe small maximum-stamina branch was removed because this plan favours fewer, stronger attacks and recovery between them. Stamina regeneration, reduced attack costs, Heavy Grip's cost, food and armour remain relevant. Shield Charge uses block power for its hit and knockback and carrying weight for which enemies can be rolled; it is a mobility and stagger option, not a proven taunt. Thorny Carapace remains selected.",
    "equipment": "Early: use the best available weapon and a parry-capable shield. Heavy Grip at step 20 proposes using a two-handed sledge with that shield when both are available; Giant's Grip at step 26 adds two-handed damage and attack speed. Heavy Grip's occupied off-hand penalty is x1.5 attack stamina cost: test the combination and adjust food or gear if needed. Shield Charge at step 29 uses block power for its hit and knockback; carrying weight affects which enemies it can roll over.\n\nKeep a crossbow and bolts as a backup against flying or distant enemies when available; the branch ending in Siege Crossbow at step 134 improves its damage and reload speed. Swap equipment as needed, and check crafting, ammunition, reload and weapon availability in game. A ranged weapon attack consumes a stored charge, so using one may leave the next slam uncharged. Melee-specific and club bonuses do not apply to crossbows; their physical hits can benefit from physical attack leech.\n\nArmour, health and a small rune shield support survival. Traveller's Megingjord reduces two-handed attack stamina cost per 100 points of maximum carry capacity, so Porter's Shoulders and flat carry weight support both inventory tolerance and attack economy. Poison and spirit bypass rune shield; fire damage and burning do not provide physical attack leech.",
    "ascendancy": "Try the first eligible Halls of Oaths tier when ready to defeat its final boss; choose Jotun Heir at the altar. There is no verified character level for this.\n\nMeasured Slams and Rhythm of the Colossus support early charged slams. Wide Slams and Second Tremor provide area and a 100% initial aftershock chance with charged slams. Long Leap and Colossus Leap then turn the club alternative attack into a forward-landing slam; Heavy swing reduces two-handed melee stamina cost, and With All Your Weight scales landing-slam area, knockback with fall height and stagger build-up with maximum carry weight. This replaces the old stance and fortification branch to prioritise carry-weight synergy and repeated AoE damage.\n\nRumble of the Deep is not taken: its +50% repeat chance only matters after an initial aftershock already exists, and its repeats deal half damage. Second Tremor supplies the reliable initial source; the two repeat nodes would therefore cost another branch of points. Earn two separate ascendancy points per tier, up to eight.",
    "paths": {
      "format": "pov-path",
      "version": 1,
      "passive": [
        {
          "id": "g2",
          "description": "Suggested Dreng Armour start. The dump marks it unimplemented and does not connect it to Awakening; verify in game."
        },
        {
          "id": "g2_x1",
          "description": "Melee Training: 6% increased melee damage."
        },
        {
          "id": "own9543",
          "description": "Melee damage: 6% increased melee damage."
        },
        {
          "id": "own9555",
          "description": "Melee damage: 6% increased melee damage."
        },
        {
          "id": "own9567",
          "description": "Melee damage: 6% increased melee damage."
        },
        {
          "id": "own9465",
          "description": "Hammerfall: 40% increased stagger build-up 15% increased melee damage +15 Strength."
        },
        {
          "id": "sd2_b_1",
          "description": "Travel toward Tempered Defence. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "sd2_b_2",
          "description": "Travel toward Tempered Defence. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9681",
          "description": "Armour Effectiveness: 2% increased armour effectiveness."
        },
        {
          "id": "own9669",
          "description": "Armour Effectiveness: 2% increased armour effectiveness."
        },
        {
          "id": "own9657",
          "description": "Armour Effectiveness: 2% increased armour effectiveness."
        },
        {
          "id": "own9336",
          "description": "Travel toward Giant's Grip. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9365",
          "description": "Travel toward Giant's Grip. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "sp2_3",
          "description": "Travel toward Giant's Grip. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9951",
          "description": "Travel toward Giant's Grip. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "sp2_4",
          "description": "Travel toward Giant's Grip. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c2_2_6",
          "description": "Travel toward Heavy Grip. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c2_2_5",
          "description": "Travel toward Heavy Grip. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9435",
          "description": "Travel toward Heavy Grip. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c2_2_3",
          "description": "Travel toward Heavy Grip. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own13710",
          "description": "Heavy Grip allows a two-handed weapon in one hand. Attack stamina cost is multiplied by 1.5 with the other hand occupied; test a sledge and parry-capable shield in game."
        },
        {
          "id": "own11770",
          "description": "Parry and Buckler: +3 health on parry."
        },
        {
          "id": "own11776",
          "description": "Parry and Buckler: 5% increased parry bonus."
        },
        {
          "id": "own11788",
          "description": "Gliding Riposte improves parry bonus after a recent glancing blow. Choose Ready Answer to charge your next weapon attack after a successful parry; cooldown 2 s.",
          "mastery": "Ready Answer"
        },
        {
          "id": "own10203",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee 2% increased two-handed attack speed in melee."
        },
        {
          "id": "own10215",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee 2% increased two-handed attack speed in melee."
        },
        {
          "id": "own10221",
          "description": "Giant's Grip: two-handed damage and attack speed. Use a two-handed sledge when available."
        },
        {
          "id": "own10029",
          "description": "Blocking: 6% increased block power."
        },
        {
          "id": "own10035",
          "description": "Blocking: 6% increased block power."
        },
        {
          "id": "own10023",
          "description": "Shield After the Blow improves block power, block stamina cost and health on block. Choose Shield Charge to sprint through enemies while blocking; its damage and knockback scale from block power, while carry weight determines the enemies that can be rolled over.",
          "mastery": "Shield Charge"
        },
        {
          "id": "own10011",
          "description": "Blocking: 6% increased block power and 2% reduced block stamina cost."
        },
        {
          "id": "own10017",
          "description": "Blocking: 6% increased block power and 2% reduced block stamina cost; block power also scales Shield Charge damage and knockback."
        },
        {
          "id": "own11782",
          "description": "Parry and Buckler: +7.5 eitr on parry."
        },
        {
          "id": "own11794",
          "description": "Rune of the Counterblow restores 18.75 eitr on parry, in addition to the nearby 7.5. Choose Quick riposte to recover 15% of health lost recently after a parry; usable eitr capacity still needs a source.",
          "mastery": "Quick riposte"
        },
        {
          "id": "sp2_5",
          "description": "Travel toward Blood of the Long Road. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "sp2_6",
          "description": "Travel toward Blood of the Long Road. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own10951",
          "description": "Health and Stamina: 3% increased maximum health."
        },
        {
          "id": "own10957",
          "description": "Health and Stamina: 3% increased maximum health."
        },
        {
          "id": "own10963",
          "description": "Health and Stamina: 3% increased maximum health."
        },
        {
          "id": "own10969",
          "description": "Blood of the Long Road: maximum health, supporting survival independently of rune shield."
        },
        {
          "id": "own10975",
          "description": "Stamina Recovery: 4% increased stamina regeneration."
        },
        {
          "id": "own10981",
          "description": "Stamina Recovery: 4% increased stamina regeneration."
        },
        {
          "id": "own10987",
          "description": "Wolf's Breath: 10% increased stamina regeneration."
        },
        {
          "id": "own9373",
          "description": "Travel toward Blood for Blood and Stored Fury. Choose attributes for equipment requirements and survival needs."
        },
        {
          "id": "own9330",
          "description": "Travel toward Blood for Blood and Stored Fury. Choose attributes for equipment requirements and survival needs."
        },
        {
          "id": "own9361",
          "description": "Travel toward Blood for Blood and Stored Fury. Choose attributes for equipment requirements and survival needs."
        },
        {
          "id": "g3_r_1",
          "description": "Travel toward Blood for Blood and Stored Fury. Choose attributes for equipment requirements and survival needs."
        },
        {
          "id": "own9354",
          "description": "Travel toward Blood for Blood. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9337",
          "description": "Travel toward Blood for Blood. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own11407",
          "description": "Life Leech: +0.3 health regeneration +0.2% life leech from physical attack damage."
        },
        {
          "id": "own11413",
          "description": "Life Leech: +0.3 health regeneration +0.2% life leech from physical attack damage."
        },
        {
          "id": "own11419",
          "description": "Blood for Blood: physical attack life leech and health regeneration after a recent parry. Leech is gradual; fire damage, burning and thorns do not provide physical attack leech."
        },
        {
          "id": "own10299",
          "description": "Armour: +6% equipment ease 6% increased armour."
        },
        {
          "id": "own10305",
          "description": "Armour: +6% equipment ease."
        },
        {
          "id": "own10311",
          "description": "Lightened Forging improves equipment ease and body armour when hit recently. Choose Tempered Guard for +1 fortification on block.",
          "mastery": "Tempered Guard"
        },
        {
          "id": "own9693",
          "description": "Tempered Defence: 5% increased armour effectiveness."
        },
        {
          "id": "own9621",
          "description": "Melee damage: 6% increased melee damage."
        },
        {
          "id": "own9633",
          "description": "Giant-Toppler: 15% increased melee damage 30% increased melee damage against staggered targets."
        },
        {
          "id": "own9477",
          "description": "Armour: 6% increased armour."
        },
        {
          "id": "own9483",
          "description": "Forged Hauberk: 10% increased armour from equipped body armour."
        },
        {
          "id": "own11470",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own11488",
          "description": "Stored Fury: 30% increased charged attack damage and 80% increased stagger build-up with charged attacks."
        },
        {
          "id": "own10651",
          "description": "Blunt Damage: 6% increased blunt damage."
        },
        {
          "id": "own10699",
          "description": "Blunt Damage: 16% increased armour break build-up."
        },
        {
          "id": "own10705",
          "description": "Bone Beneath Iron improves blunt damage and armour break build-up after a recent block. Choose Ember of the Maul: the next hit after parrying gains 27% of blunt damage as extra fire but its stagger build-up is multiplied by 0.55.",
          "mastery": "Ember of the Maul"
        },
        {
          "id": "own9423",
          "description": "Travel toward Breath of Embers. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own10335",
          "description": "Fire damage: 6% increased fire damage."
        },
        {
          "id": "own10341",
          "description": "Fire damage: 6% increased fire damage."
        },
        {
          "id": "own10347",
          "description": "Breath of Embers grants 15% of physical damage as extra fire. Choose Molten Strike for another 6%; neither converts away blunt damage. Fire hits can ignite but burning is not guaranteed.",
          "mastery": "Molten Strike"
        },
        {
          "id": "own9353",
          "description": "Travel toward Troll's Knuckle. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "g2_r_1",
          "description": "Travel toward Troll's Knuckle. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9360",
          "description": "Travel toward Troll's Knuckle. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9329",
          "description": "Travel toward Troll's Knuckle. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own10032",
          "description": "Clubs: 4% reduced club stamina cost."
        },
        {
          "id": "own10038",
          "description": "Clubs: 4% reduced club stamina cost."
        },
        {
          "id": "own10026",
          "description": "Troll's Knuckle improves club damage, speed and stamina cost. Check that the selected sledge receives club bonuses in game; no conversion mastery is selected."
        },
        {
          "id": "own10014",
          "description": "Clubs: 4% reduced club stamina cost and 2% increased club attack speed. Verify that the selected sledge counts as a club."
        },
        {
          "id": "own9651",
          "description": "Stagger resistance: +4% stagger resistance."
        },
        {
          "id": "own9639",
          "description": "Wanderer's Footing: +20% stagger resistance 18.75% increased health regeneration while moving."
        },
        {
          "id": "own9372",
          "description": "Travel toward Berserker's Wrath. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "sp1_3",
          "description": "Travel toward Berserker's Wrath. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9956",
          "description": "Travel toward Berserker's Wrath. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "sp1_4",
          "description": "Travel toward Berserker's Wrath. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c2_1_6",
          "description": "Travel toward Blood Beneath Mail and Drengr's Maul. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c2_1_7",
          "description": "Travel toward Blood Beneath Mail and Drengr's Maul. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9441",
          "description": "Travel toward Blood Beneath Mail and Drengr's Maul. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own10302",
          "description": "Health and Armour: 3% increased maximum health 6% increased armour."
        },
        {
          "id": "own10308",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own10314",
          "description": "Blood Beneath Mail: 7.5% increased maximum health."
        },
        {
          "id": "own10332",
          "description": "Health and Armour: 3% increased maximum health 6% increased armour."
        },
        {
          "id": "own10206",
          "description": "Rage Reserve: +4% rage effect +2 maximum rage."
        },
        {
          "id": "own10212",
          "description": "Rage Reserve: +4% rage effect."
        },
        {
          "id": "own10224",
          "description": "Berserker's Wrath improves rage capacity and effect. Choose Strikes Kindle Rage for +2 rage when hit; confirm triggering with blocks in game and do not take unsafe hits to sustain rage.",
          "mastery": "Strikes Kindle Rage"
        },
        {
          "id": "own10074",
          "description": "General Melee: 2% increased melee attack speed."
        },
        {
          "id": "own10080",
          "description": "General Melee: 2% increased melee attack speed."
        },
        {
          "id": "own10086",
          "description": "Swift Fray: melee attack speed and ailment build-up. Choose Rolling Charge to charge the next attack after a dodge; normal cooldown 2 s, perfect dodges can bypass it.",
          "mastery": "Rolling Charge"
        },
        {
          "id": "own9370",
          "description": "Travel toward Rune Beneath Steel. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own11511",
          "description": "Stamina Recovery: 4% increased stamina regeneration."
        },
        {
          "id": "own11505",
          "description": "Steady breath: 10% increased stamina regeneration."
        },
        {
          "id": "own10693",
          "description": "Blunt Damage: 6% increased blunt damage."
        },
        {
          "id": "own10645",
          "description": "Blunt Damage: 6% increased blunt damage."
        },
        {
          "id": "c3_2_2",
          "description": "Travel toward Two Steady Hands. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c3_2_3",
          "description": "Travel toward Two Steady Hands. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c3_2_4",
          "description": "Travel toward Fire's Bite and Hand at the Brazier. Choose attributes for equipment and survival needs."
        },
        {
          "id": "own13262",
          "description": "Fire damage: 16% increased burning build-up."
        },
        {
          "id": "own13322",
          "description": "Fire damage: 16% increased burning build-up."
        },
        {
          "id": "own13334",
          "description": "Fire's Bite: 40% increased burning build-up."
        },
        {
          "id": "own13298",
          "description": "Fire damage: 6% increased fire damage."
        },
        {
          "id": "own13310",
          "description": "Hand at the Brazier: 15% increased fire damage."
        },
        {
          "id": "own10711",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee 4% reduced two-handed stamina cost with attacks."
        },
        {
          "id": "own10717",
          "description": "Two-Handed Melee Weapons: 4% reduced two-handed stamina cost with attacks."
        },
        {
          "id": "own10723",
          "description": "Two-Handed Melee Weapons: 4% reduced two-handed stamina cost with attacks."
        },
        {
          "id": "own10729",
          "description": "Two Steady Hands: reduced two-handed attack stamina cost and Strength, valuable with Heavy Grip's cost penalty."
        },
        {
          "id": "own10735",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee 4% reduced two-handed stamina cost with attacks."
        },
        {
          "id": "own10759",
          "description": "Drengr's Answer: 30% increased two-handed melee damage after a recent block."
        },
        {
          "id": "own13274",
          "description": "Fire damage: 6% increased fire damage."
        },
        {
          "id": "own13286",
          "description": "Ashlands Flame: 15% increased fire damage."
        },
        {
          "id": "c3_2_5",
          "description": "Jewel socket on the shared route to Fist's Release and Circle of the Heavy Blow. The dump marks it unimplemented; verify its availability and cost in game. Jewel effects are not calculated."
        },
        {
          "id": "own12285",
          "description": "Charge: 8% increased charged attack area of effect and 8% reduced charged attack stamina cost."
        },
        {
          "id": "own12297",
          "description": "Charge: 8% reduced charged attack stamina cost."
        },
        {
          "id": "own12309",
          "description": "Fist's Release: 10% reduced charged attack stamina cost; a charged attack spreads 30% of the first hit's damage to other nearby enemies. Test slams and aftershocks in game."
        },
        {
          "id": "own12291",
          "description": "Charge: 8% increased charged attack area of effect."
        },
        {
          "id": "own12303",
          "description": "Circle of the Heavy Blow: 20% increased charged attack area of effect and 80% increased ailment build-up with charged attacks. Build-up is not a flat ailment chance."
        },
        {
          "id": "sp1_5",
          "description": "Travel toward health and Giant's Sweep. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "sp1_6",
          "description": "Travel toward health and Giant's Sweep. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own12230",
          "description": "Travel toward health and Giant's Sweep. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own12356",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own12362",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own12368",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own12374",
          "description": "Flesh and Steel: +1.25 maximum health per 100 points of current armour; its benefit depends on your armour."
        },
        {
          "id": "own11638",
          "description": "Crossbows: 8% increased crossbow damage."
        },
        {
          "id": "own11644",
          "description": "Crossbows: 8% increased crossbow damage."
        },
        {
          "id": "own11650",
          "description": "Crossbows: 8% increased crossbow damage."
        },
        {
          "id": "own11662",
          "description": "Crossbows: 8% increased crossbow damage."
        },
        {
          "id": "own11674",
          "description": "Siege Crossbow: 20% increased crossbow damage and 10% increased crossbow reload speed. A backup for distant enemies; check weapon and bolt availability in game."
        },
        {
          "id": "c3_2_1",
          "description": "Travel toward Held Wrath and True Bludgeon. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "g2_r_6",
          "description": "Travel toward Held Wrath and True Bludgeon. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c3_1_9",
          "description": "Travel toward Held Wrath and True Bludgeon. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own10552",
          "description": "Hold the Rage: 4% reduced rage loss rate."
        },
        {
          "id": "own10558",
          "description": "Hold the Rage: 4% reduced rage loss rate."
        },
        {
          "id": "own10564",
          "description": "Held Wrath slows rage loss and extends the delay; it only helps when rage is actually gained."
        },
        {
          "id": "own10549",
          "description": "Melee Impact: 4% reduced melee stamina cost with attacks."
        },
        {
          "id": "own10555",
          "description": "Melee Impact: 4% reduced melee stamina cost with attacks."
        },
        {
          "id": "own10561",
          "description": "Fighter’s Grip: 10% reduced melee stamina cost with attacks."
        },
        {
          "id": "own9855",
          "description": "General Melee: 8% increased melee damage with attacks."
        },
        {
          "id": "own9861",
          "description": "General Melee: 8% increased melee damage with attacks."
        },
        {
          "id": "own9867",
          "description": "General Melee: 8% increased melee damage with attacks."
        },
        {
          "id": "own9909",
          "description": "Meeting of Blades: 20% increased melee damage with attacks."
        },
        {
          "id": "own9885",
          "description": "General Melee: 8% increased melee damage with attacks."
        },
        {
          "id": "own9897",
          "description": "General Melee: 8% increased melee damage with attacks."
        },
        {
          "id": "own9903",
          "description": "Drengr's Swing: increased melee attack damage and melee attack area, supporting the hammer without committing to a weapon-specific source of fire."
        },
        {
          "id": "g3_r_2",
          "description": "Travel toward Lot of Battle. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9418",
          "description": "Travel toward Lot of Battle. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own11850",
          "description": "Critical strikes: 12% increased critical strike chance +6% critical strike damage."
        },
        {
          "id": "own11844",
          "description": "Lot of Battle: generic critical strike chance and critical damage, useful to attacks and compatible spells."
        },
        {
          "id": "own11856",
          "description": "Critical strikes: 12% increased critical strike chance and 6% increased critical strike damage."
        },
        {
          "id": "own9335",
          "description": "Travel toward Rune Beneath Steel. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9358",
          "description": "Travel toward Rune Beneath Steel. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own11397",
          "description": "Vital Force: 6% increased health regeneration 8% increased damage."
        },
        {
          "id": "own9650",
          "description": "Vital Force: 6% increased health regeneration 8% increased damage."
        },
        {
          "id": "own9638",
          "description": "Vigorous Heart: health regeneration and generic damage, useful to both melee and a compatible spell."
        },
        {
          "id": "g1_r_1",
          "description": "Travel toward Rune Beneath Steel. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "g1_r_2",
          "description": "Travel toward Rune Beneath Steel. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own11517",
          "description": "Armour and Rune Shield: +8 rune shield."
        },
        {
          "id": "own11529",
          "description": "Armour and Rune Shield: +8 rune shield."
        },
        {
          "id": "own11523",
          "description": "Rune Beneath Steel: 15% increased armour and +20 rune shield, with two nearby +8 sources. This is a modest defensive layer."
        },
        {
          "id": "own10834",
          "description": "Clubs: 5% increased club damage."
        },
        {
          "id": "own10840",
          "description": "Clubs: 5% increased club damage."
        },
        {
          "id": "own10846",
          "description": "Drengr's Maul: club damage after a recent block and club stagger build-up. Its conversion mastery is not selected so physical damage remains available."
        },
        {
          "id": "c2_1_9",
          "description": "Travel toward Thorns on the Cuirass. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own10426",
          "description": "Stamina Recovery: 4% increased stamina regeneration."
        },
        {
          "id": "own10420",
          "description": "Stone Breath: 10% increased stamina regeneration."
        },
        {
          "id": "own13058",
          "description": "Slam Shockwave: 4% increased slam knockback."
        },
        {
          "id": "own13070",
          "description": "Slam Shockwave: 4% increased slam knockback."
        },
        {
          "id": "own13082",
          "description": "Giant's Resonance: 10% increased slam knockback 10% increased slam area of effect."
        },
        {
          "id": "own9366",
          "description": "Travel toward Decisive Swing. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "sp3_3",
          "description": "Travel toward Decisive Swing. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9952",
          "description": "Travel toward Decisive Swing. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "sp3_4",
          "description": "Travel toward Decisive Swing. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c2_3_6",
          "description": "Travel toward Decisive Swing. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "sp3_5",
          "description": "Travel toward Decisive Swing. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own12156",
          "description": "Bleeding: 8% increased bleed damage +4% bleed chance."
        },
        {
          "id": "own12162",
          "description": "Bleeding: +4% bleed chance."
        },
        {
          "id": "own12168",
          "description": "Fresh Incision: +30% bleed chance after a recent parry. Two nearby passives add +8% bleed chance; slashing damage is still required. Test Split the Blow with slams."
        },
        {
          "id": "own9429",
          "description": "Travel toward Poll's Song. Choose attributes for equipment and survival needs."
        },
        {
          "id": "own10338",
          "description": "Blunt Damage: 6% increased blunt damage."
        },
        {
          "id": "own10344",
          "description": "Blunt Damage: 6% increased blunt damage."
        },
        {
          "id": "own10350",
          "description": "Poll's Song increases blunt damage. Choose Split the Blow to convert 50% of blunt to slashing: this can enable bleeding with a separate chance source but reduces the blunt available for armour break. Test the slam interaction in game.",
          "mastery": "Split the Blow"
        },
        {
          "id": "own10654",
          "description": "Thorns: +4 thorns."
        },
        {
          "id": "own10672",
          "description": "Thorns: 8% increased thorns."
        },
        {
          "id": "own10666",
          "description": "Thorns: 8% increased thorns."
        },
        {
          "id": "own10660",
          "description": "Thorns on the Cuirass adds flat thorns and more based on equipped body armour. Choose Thorny Carapace to deal thorns to touching enemies, at most once per second per enemy. It supplements ordinary retaliation.",
          "mastery": "Thorny Carapace"
        },
        {
          "id": "own12192",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12198",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12204",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12216",
          "description": "Decisive Swing: increased charged attack damage and critical strike chance, useful after Ready Answer or Rolling Charge."
        },
        {
          "id": "c3_1_8",
          "description": "Travel toward True Bludgeon. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c3_1_7",
          "description": "Travel toward True Bludgeon. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own10714",
          "description": "Clubs: 12% increased club critical strike chance 5% increased club damage."
        },
        {
          "id": "own10750",
          "description": "Clubs: 12% increased club critical strike chance."
        },
        {
          "id": "own10756",
          "description": "Clubs: 12% increased club critical strike chance."
        },
        {
          "id": "own10762",
          "description": "True Bludgeon: 30% increased club critical strike chance."
        },
        {
          "id": "own10738",
          "description": "Clubs: 12% increased club critical strike chance 5% increased club damage."
        },
        {
          "id": "own10732",
          "description": "Oak's Wrath: 12.5% increased club damage 15% increased club area of effect on stagger with clubs recently 10% increased club knockback."
        },
        {
          "id": "own10744",
          "description": "Bonebreaker’s Grip: 10% reduced club stamina cost."
        },
        {
          "id": "own10648",
          "description": "Thorns: +4 thorns."
        },
        {
          "id": "own10678",
          "description": "Thorns: +4 thorns."
        },
        {
          "id": "own10684",
          "description": "Thorns: +4 thorns."
        },
        {
          "id": "own10690",
          "description": "Thorny Carapace: 20% increased thorns."
        },
        {
          "id": "own9585",
          "description": "Attack area: 4% increased attack area of effect."
        },
        {
          "id": "own9597",
          "description": "Rusting Sweep: increased armour break build-up and attack area. Armour break helps physical hits but does not itself guarantee an aftershock."
        },
        {
          "id": "own9359",
          "description": "Travel toward Fiery Trail. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9334",
          "description": "Travel toward Fiery Trail. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9371",
          "description": "Travel toward Fiery Trail. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "sp0_3",
          "description": "Travel toward Fiery Trail. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9955",
          "description": "Travel toward Fiery Trail. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "sp0_4",
          "description": "Travel toward Fiery Trail. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own10205",
          "description": "Fire: 6% increased fire damage 16% increased burning build-up."
        },
        {
          "id": "own10211",
          "description": "Fire: 6% increased fire damage."
        },
        {
          "id": "own10217",
          "description": "Fire: 6% increased fire damage 16% increased burning build-up."
        },
        {
          "id": "own10223",
          "description": "Fiery Trail: fire damage and burning build-up. Fire hits can ignite; wet targets reduce flammability and burning duration."
        },
        {
          "id": "own9723",
          "description": "Burning: 8% increased damage against burning targets."
        },
        {
          "id": "own9735",
          "description": "Burning: 8% increased damage against burning targets."
        },
        {
          "id": "own9747",
          "description": "On Burning Coals: 20% increased damage against burning targets. It requires an existing burn."
        },
        {
          "id": "own10235",
          "description": "Burning: 8% increased burning damage."
        },
        {
          "id": "own10241",
          "description": "Burning: 8% increased burning damage."
        },
        {
          "id": "own10247",
          "description": "Scarlet Glow: burning damage increases after a recent critical hit; this is conditional, not a guaranteed burn."
        },
        {
          "id": "c3_2_6",
          "description": "Travel toward Held Might. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c3_2_7",
          "description": "Travel toward Held Might. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own10852",
          "description": "Slam Shockwave: 4% increased slam knockback."
        },
        {
          "id": "own10858",
          "description": "Slam Shockwave: 4% increased slam knockback."
        },
        {
          "id": "own10864",
          "description": "Slam Shockwave: 4% increased slam knockback."
        },
        {
          "id": "own10870",
          "description": "Jotun's Tread: 10% increased slam area of effect 10% increased slam knockback."
        },
        {
          "id": "own10876",
          "description": "Slam Shockwave: 4% increased slam area of effect."
        },
        {
          "id": "own10882",
          "description": "Fractured Plains: 10% increased slam area of effect."
        },
        {
          "id": "own13118",
          "description": "Slams: 4% reduced slam stamina cost."
        },
        {
          "id": "own13130",
          "description": "Earthquake Stance: 10% reduced slam stamina cost on block recently."
        },
        {
          "id": "c3_1_4",
          "description": "Travel toward Giant's Sweep. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c3_1_3",
          "description": "Travel toward Giant's Sweep. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c3_1_2",
          "description": "Travel toward Giant's Sweep. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c3_1_1",
          "description": "Travel toward Giant's Sweep. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "g1_r_6",
          "description": "Travel toward Giant's Sweep. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "g1_r_5",
          "description": "Travel toward Giant's Sweep. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own12488",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12518",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12524",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12530",
          "description": "Giant's Sweep: 15% increased two-handed damage in melee 10% increased two-handed area of effect in melee +15 Strength."
        },
        {
          "id": "own12500",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12506",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12536",
          "description": "Rumble of Heavy Steel: 15% increased two-handed damage in melee 15% increased area of effect on stagger with two-handed melee weapons recently +15 Strength."
        },
        {
          "id": "c3_2_8",
          "description": "Travel toward Leap Before the Blow. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c3_2_9",
          "description": "Travel toward Leap Before the Blow. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "g3_r_6",
          "description": "Travel toward Leap Before the Blow. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c3_3_1",
          "description": "Travel toward Leap Before the Blow. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own12890",
          "description": "Charge: 8% reduced charged attack stamina cost."
        },
        {
          "id": "own12884",
          "description": "Charge: 8% reduced charged attack stamina cost."
        },
        {
          "id": "own12878",
          "description": "Leap Before the Blow: reduced charged attack stamina cost and a charge after jumping; cooldown 2 s."
        },
        {
          "id": "own12872",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12866",
          "description": "Held Might: 60% increased charged attack damage after a recent block."
        },
        {
          "id": "c2_0_6",
          "description": "Travel toward Blood Within the Circle. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "c2_0_7",
          "description": "Travel toward Blood Within the Circle. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own9446",
          "description": "Travel toward Blood Within the Circle. Choose available attributes for gear, Strength and your survival needs."
        },
        {
          "id": "own12931",
          "description": "Health and Rune Shield: 3% increased maximum health."
        },
        {
          "id": "own12926",
          "description": "Health and Rune Shield: 3% increased maximum health."
        },
        {
          "id": "own12921",
          "description": "Blood Within the Circle adds maximum health and increases the modest rune shield already obtained."
        },
        {
          "id": "own12916",
          "description": "Health and Rune Shield: 3% increased maximum health."
        },
        {
          "id": "own12911",
          "description": "Health and Rune Shield: 3% increased maximum health."
        },
        {
          "id": "own9626",
          "description": "Vital Force: 6% increased health regeneration 8% increased damage."
        },
        {
          "id": "own9470",
          "description": "Seidr Confluence adds generic critical chance and area, spell damage, Strength and Intelligence. A staff is a secondary option, not a separately optimised caster build."
        },
        {
          "id": "own10317",
          "description": "Armour: 6% increased armour."
        },
        {
          "id": "own10323",
          "description": "Iron Circlet: 15% increased armour 10% increased armour from equipped helmet."
        },
        {
          "id": "own9616",
          "description": "Health regeneration: 6% increased health regeneration."
        },
        {
          "id": "own9604",
          "description": "Hearth and Hound: 15% increased health regeneration 22.5% increased health regeneration while fed."
        },
        {
          "id": "own9590",
          "description": "Critical damage: +6% critical strike damage."
        },
        {
          "id": "own9602",
          "description": "Keen Instinct: +15% critical strike damage 30% increased critical strike chance."
        },
        {
          "id": "own10588",
          "description": "General Melee: 12% increased melee critical strike chance."
        },
        {
          "id": "own10582",
          "description": "General Melee: 12% increased melee critical strike chance."
        },
        {
          "id": "own10594",
          "description": "Amid the Fray: 30% increased melee critical strike chance 3% increased melee damage per 30 points of \" Strength \"."
        },
        {
          "id": "own13760",
          "description": "Fire Damage over Time: +2% fire damage over time multiplier."
        },
        {
          "id": "own13766",
          "description": "Fire Damage over Time: +2% fire damage over time multiplier."
        },
        {
          "id": "own13778",
          "description": "Tenacious Embers: +5% fire damage over time multiplier."
        },
        {
          "id": "own10741",
          "description": "Two-Hander's Weight: 40% increased stagger build-up with two-handed weapons."
        },
        {
          "id": "own10669",
          "description": "Blunt Damage: 16% increased armour break build-up."
        },
        {
          "id": "own10663",
          "description": "Blunt Damage: 16% increased armour break build-up."
        },
        {
          "id": "own10657",
          "description": "Broken Carapace: 40% increased armour break build-up."
        },
        {
          "id": "own10813",
          "description": "Carry weight: +12 carry weight."
        },
        {
          "id": "own10819",
          "description": "Carry Weight: 4% increased maximum carry capacity."
        },
        {
          "id": "own10801",
          "description": "Porter's Shoulders: 10% increased maximum carry capacity, increasing the thresholds used by Traveller's Megingjord."
        },
        {
          "id": "own10795",
          "description": "Carry Weight: 4% increased maximum carry capacity."
        },
        {
          "id": "own10825",
          "description": "Carry weight: +12 carry weight."
        },
        {
          "id": "own10789",
          "description": "Traveller's Megingjord: +30 carry weight 2.5% reduced two-handed stamina cost with attacks per 100 points of maximum carry capacity."
        }
      ],
      "asc": [
        {
          "id": "cls:jotun_heir:heart",
          "description": "Jotun Heir: ascendancy start."
        },
        {
          "id": "cls:jotun_heir:rhythm_s",
          "description": "Measured Slams: 10% reduced slam stamina cost"
        },
        {
          "id": "cls:jotun_heir:rhythm_n",
          "description": "Rhythm of the Colossus: Every second slam counts as charged"
        },
        {
          "id": "cls:jotun_heir:second_s",
          "description": "Wide Slams: 10% increased slam area of effect"
        },
        {
          "id": "cls:jotun_heir:second_n",
          "description": "Second Tremor: +100% aftershock chance with charged slams"
        },
        {
          "id": "cls:jotun_heir:leap_s",
          "description": "Long Leap: +10% alternative attack leap distance"
        },
        {
          "id": "cls:jotun_heir:leap_n",
          "description": "Colossus Leap: Club alternative attacks become a forward leap that slams the ground on landing"
        },
        {
          "id": "cls:jotun_heir:weight_s",
          "description": "Heavy swing: 10% reduced two-handed melee stamina cost"
        },
        {
          "id": "cls:jotun_heir:weight_n",
          "description": "With All Your Weight: Fall height increases the area and knockback of a landing slam; maximum carry weight increases its stagger build-up"
        }
      ],
      "steps": {
        "passive": 0,
        "asc": 0
      },
      "mode": "passive"
    }
  },
  {
    "id": "dreng-jotun-heir-level-40",
    "label": "Drengr: Lifestealer 40",
    "description": "40-point fork of Drengr: Runic Sword Lifestealer. The first 40 invested points are exactly 38 unique passive nodes plus Ready Answer and Ground Strike. The equipped two-handed sword is carried early; Heavy Grip enables the shield combination, Ready Answer charges after parry, Ground Strike makes its alternative a slam, Blood for Blood receives the nearby leech foundation, and Breath of Embers grants 15% of physical damage as extra fire without needing an extra mastery before level 40. Three final early points add 0.2% physical leech/regeneration, charged-attack stagger and slam area. After that, the route is rebuilt toward rune shield, sword scaling, trinkets, charged attacks, heavy armour and carry capacity.\n\nA first rune-shield notable cannot fit before 40 without dropping one requested mechanic; the closest useful rune node is added soon after. Invested points are distinct from displayed steps, which can be used to show removal/reconstruction planning; the 40-point statement counts current unique allocations plus masteries, not historical clicks. This remains an indicative path, not a build verified in game. The g2 start is marked unimplemented and its Awakening connection is not established in the dump.",
    "equipment": "At 40 points: use a two-handed sword and a parry-capable shield. Heavy Grip has the x1.5 attack-stamina penalty with an occupied off hand. Ready Answer charges after parry; Ground Strike converts the sword alternative into a slam. Breath of Embers adds extra fire from physical damage, and the selected leech foundation begins sustain. Molten Strike, larger rune-shield branches and sword notables are deferred until the optimisation phase.\n\nLater, restore the full sword, rune-shield, trinket, armour and carry branches following the guide.",
    "ascendancy": "Try the first eligible Halls of Oaths tier when ready for its final boss; choose Jotun Heir at the altar. There is no verified character level for this.\n\nMeasured Slams and Rhythm of the Colossus support charged slams; Wide Slams and Second Tremor then provide area and an actual 100% aftershock chance with charged slams. Strong Back and Shoulders of the Colossus add +25 carry weight and +50% maximum carry capacity. This keeps the carry-boosted stamina economy while replacing the old fortification branch.\n\nColossus Leap's weapon-type restriction matters for a sword: it applies to club alternative attacks, so With All Your Weight is not selected here. Rumble of the Deep would only repeat an existing aftershock; Second Tremor already provides the initial source more reliably. Earn two separate ascendancy points per tier, up to eight.",
    "paths": {
      "format": "pov-path",
      "version": 1,
      "passive": [
        {
          "id": "g2",
          "description": "Suggested Dreng Armour start. The dump marks it unimplemented and does not connect it to Awakening; verify in game."
        },
        {
          "id": "g2_x1",
          "description": "Melee Training: 6% increased melee damage."
        },
        {
          "id": "br2_1",
          "description": "Path: ."
        },
        {
          "id": "br2_2",
          "description": "Path: ."
        },
        {
          "id": "sd2_b_1",
          "description": "Path: ."
        },
        {
          "id": "sd2_b_2",
          "description": "Path: ."
        },
        {
          "id": "sp2_2",
          "description": "Path: ."
        },
        {
          "id": "sp2_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9373",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9330",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9361",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g3_r_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11455",
          "description": "Parry and Buckler: 5% increased parry bonus."
        },
        {
          "id": "own11437",
          "description": "Parry and Buckler: 5% increased parry bonus."
        },
        {
          "id": "own11449",
          "description": "Duelist's Rim improves parry bonus. Choose Ready Answer to charge the next weapon attack after a successful parry; cooldown 2 s.",
          "mastery": "Ready Answer"
        },
        {
          "id": "own9354",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9337",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11407",
          "description": "Life Leech: +0.3 health regeneration +0.2% life leech from physical attack damage."
        },
        {
          "id": "own9324",
          "description": "Path: ."
        },
        {
          "id": "own9353",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_2",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10155",
          "description": "Slam Shockwave: 4% increased slam area of effect."
        },
        {
          "id": "own10161",
          "description": "Slam Shockwave: 4% increased slam area of effect."
        },
        {
          "id": "own10167",
          "description": "Slam Shockwave: 4% increased slam area of effect."
        },
        {
          "id": "own10173",
          "description": "Slam Shockwave: 4% increased slam area of effect."
        },
        {
          "id": "own10185",
          "description": "Old Fighter's Sweep offers Ground Strike: replace a heavy weapon's alternative attack with a ground slam. Sledges already create slams on primary attacks, but the sword needs this mastery.",
          "mastery": "Ground Strike"
        },
        {
          "id": "own9417",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_2_2",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9423",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_2_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13710",
          "description": "Heavy Grip: You can hold two-handed weapons in one hand ×1.5 attack stamina cost while your other hand is occupied."
        },
        {
          "id": "own10335",
          "description": "Fire damage: 6% increased fire damage."
        },
        {
          "id": "own10341",
          "description": "Fire damage: 6% increased fire damage."
        },
        {
          "id": "own10347",
          "description": "Breath of Embers grants 15% of physical damage as extra fire. Choose Molten Strike for another 6%. Neither converts away slashing damage."
        },
        {
          "id": "own11413",
          "description": "Life Leech: +0.3 health regeneration +0.2% life leech from physical attack damage."
        },
        {
          "id": "own11470",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own10179",
          "description": "Slam Shockwave: 4% increased slam area of effect."
        },
        {
          "id": "g2_x0",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "br1_9",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "br1_8",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd1_a_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd1_a_2",
          "description": "Path: ."
        },
        {
          "id": "sp1_2",
          "description": "Path: ."
        },
        {
          "id": "sd1_b_2",
          "description": "Path: ."
        },
        {
          "id": "sd1_b_1",
          "description": "Path: ."
        },
        {
          "id": "own9470",
          "description": "Seidr Confluence: 30% increased critical strike chance 10% increased area of effect 15% increased spell damage +8 Strength +8 Intelligence."
        },
        {
          "id": "own9482",
          "description": "Lasting Resolve: 8% increased effect duration +4% stagger resistance."
        },
        {
          "id": "own9488",
          "description": "Lasting Resolve: 20% increased effect duration +10% stagger resistance."
        },
        {
          "id": "own9476",
          "description": "Lasting Resolve: 8% increased effect duration +4% stagger resistance."
        },
        {
          "id": "own9464",
          "description": "Runeforged Aegis: 15% increased armour 12.5% increased rune shield 10% increased maximum eitr +8 Intelligence +8 Strength."
        },
        {
          "id": "own9459",
          "description": "Ironblood: 15% increased health regeneration +5 armour +15 Strength."
        },
        {
          "id": "own9879",
          "description": "General Melee: 8% increased melee damage with attacks."
        },
        {
          "id": "own9891",
          "description": "General Melee: 8% increased melee damage with attacks."
        },
        {
          "id": "own9897",
          "description": "General Melee: 8% increased melee damage with attacks."
        },
        {
          "id": "own9903",
          "description": "Drengr's Swing: 20% increased melee damage with attacks 10% increased melee area of effect with attacks."
        },
        {
          "id": "own9336",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10029",
          "description": "Blocking: 6% increased block power."
        },
        {
          "id": "own10035",
          "description": "Blocking: 6% increased block power."
        },
        {
          "id": "own10023",
          "description": "Shield After the Blow improves block power, block stamina cost and health on block. Choose Shield Charge: sprint while blocking to push enemies with the shield. Carry weight raises the size of enemies that can be rolled; damage and knockback still scale from block power.",
          "mastery": "Shield Charge"
        },
        {
          "id": "own10017",
          "description": "Blocking: 6% increased block power 2% reduced block stamina cost."
        },
        {
          "id": "g3_r_2",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9418",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11805",
          "description": "Slash Damage: 6% increased slashing damage."
        },
        {
          "id": "own11823",
          "description": "Slash Damage: 6% increased slashing damage."
        },
        {
          "id": "own11829",
          "description": "Slash Damage: 15% increased slashing damage."
        },
        {
          "id": "own11850",
          "description": "Critical strikes: 12% increased critical strike chance +6% critical strike damage."
        },
        {
          "id": "own11844",
          "description": "Lot of Battle: 30% increased critical strike chance +15% critical strike damage."
        },
        {
          "id": "own11856",
          "description": "Critical strikes: 12% increased critical strike chance +6% critical strike damage."
        },
        {
          "id": "own11401",
          "description": "Life Leech: +0.3 health regeneration."
        },
        {
          "id": "own11419",
          "description": "Blood for Blood: +1.5% life leech from physical attack damage on parry recently +2.25 health regeneration on parry recently."
        },
        {
          "id": "own9435",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10299",
          "description": "Armour: +6% equipment ease 6% increased armour."
        },
        {
          "id": "own10317",
          "description": "Armour: 6% increased armour."
        },
        {
          "id": "own10305",
          "description": "Armour: +6% equipment ease."
        },
        {
          "id": "own10311",
          "description": "Lightened Forging improves equipment ease and body armour when hit recently. Choose Tempered Guard for +1 fortification on block.",
          "mastery": "Tempered Guard"
        },
        {
          "id": "own11482",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own11488",
          "description": "Stored Fury: 80% increased stagger build-up with charged attacks 30% increased charged attack damage."
        },
        {
          "id": "own10651",
          "description": "Blunt Damage: 6% increased blunt damage."
        },
        {
          "id": "own10699",
          "description": "Blunt Damage: 16% increased armour break build-up."
        },
        {
          "id": "own10705",
          "description": "Bone Beneath Iron improves blunt damage and armour break on block recently. Choose Ember of the Maul: the next hit after parrying gains 27% of blunt damage as extra fire, while stagger build-up is multiplied by 0.55. On a sword, its fire bonus relies on the blunt damage produced by Ground Strike's slam; ordinary slashes do not become blunt.",
          "mastery": "Ember of the Maul"
        },
        {
          "id": "own10191",
          "description": "Circle of Broken Earth: 15% increased slam knockback on stagger with slams recently 10% increased slam area of effect."
        },
        {
          "id": "sp1_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9956",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_1_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12230",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12236",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12242",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12248",
          "description": "Scarlet Flourish: 60% increased sword damage on parry recently 10% increased bleed damage with swords."
        },
        {
          "id": "c3_1_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11918",
          "description": "Rune shield: +8 rune shield."
        },
        {
          "id": "own11930",
          "description": "Rune shield: +8 rune shield."
        },
        {
          "id": "own11936",
          "description": "Rune shield: +8 rune shield."
        },
        {
          "id": "own11942",
          "description": "Caster's Weave: +20 rune shield 12.5% increased rune shield from equipped body armour."
        },
        {
          "id": "own12098",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12092",
          "description": "Swords: 4% reduced sword stamina cost with attacks."
        },
        {
          "id": "own12086",
          "description": "Swords: 4% reduced sword stamina cost with attacks."
        },
        {
          "id": "own12056",
          "description": "Swords: 8% increased sword damage 4% reduced sword stamina cost with attacks."
        },
        {
          "id": "own12050",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12062",
          "description": "Swords: a travel passive toward Gap in the Mail. Choose Strength or another attribute needed for equipment."
        },
        {
          "id": "own12068",
          "description": "Swords: 16% increased ailment build-up with swords."
        },
        {
          "id": "own12074",
          "description": "Gap in the Mail: 30% increased sword critical strike chance. With Jarl's Verdict, this gives 60% increased sword critical strike chance, which multiplies the sword's base chance rather than adding 60 percentage points."
        },
        {
          "id": "own12044",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12080",
          "description": "Loyalty to the Sword: 20% increased sword damage 10% reduced sword stamina cost with attacks."
        },
        {
          "id": "own12104",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12110",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12116",
          "description": "Iron Song adds sword damage, attack speed after parry and sword critical damage. Choose Elemental Edge: 60% increased elemental damage with swords with charged attacks. Ember and Molten Strike feed this elemental damage, subject to their conditions.",
          "mastery": "Elemental Edge"
        },
        {
          "id": "own13442",
          "description": "Adrenaline and Trinkets: a travel passive toward Rising Thrill and Shield Riposte; choose its available attribute for equipment or sustain."
        },
        {
          "id": "own13454",
          "description": "Adrenaline and Trinkets: travel toward Shield Riposte."
        },
        {
          "id": "own13460",
          "description": "Shield Riposte: 20% increased adrenaline gain on block recently. Supports frequent trinket activation after blocking or parrying."
        },
        {
          "id": "own13472",
          "description": "Adrenaline and Trinkets: shared connector between Shield Riposte and Rising Thrill."
        },
        {
          "id": "own13466",
          "description": "Rising Thrill: 20% increased adrenaline gain on consecutive hits recently. Supports trinket activation during sustained sword attacks."
        },
        {
          "id": "own11638",
          "description": "Crossbows: 8% increased crossbow damage."
        },
        {
          "id": "own11644",
          "description": "Crossbows: 8% increased crossbow damage."
        },
        {
          "id": "own11650",
          "description": "Crossbows: 8% increased crossbow damage."
        },
        {
          "id": "own11662",
          "description": "Crossbows: 8% increased crossbow damage."
        },
        {
          "id": "own11674",
          "description": "Siege Crossbow: 10% increased crossbow reload speed 20% increased crossbow damage."
        },
        {
          "id": "own9951",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10203",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee 2% increased two-handed attack speed in melee."
        },
        {
          "id": "own10209",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own10221",
          "description": "Giant's Grip: 15% increased two-handed damage 5% increased two-handed attack speed."
        },
        {
          "id": "c2_2_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11770",
          "description": "Parry and Buckler: +3 health on parry."
        },
        {
          "id": "own11782",
          "description": "Parry and Buckler: +7.5 eitr on parry."
        },
        {
          "id": "own11794",
          "description": "Rune of the Counterblow restores 18.75 eitr on parry. Choose Quick riposte to recover 15% of health lost recently after a parry.",
          "mastery": "Quick riposte"
        },
        {
          "id": "sp2_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_2_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_2_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13529",
          "description": "Steadfast Bulwark: 2% reduced block stamina cost."
        },
        {
          "id": "own13262",
          "description": "Fire damage: 16% increased burning build-up."
        },
        {
          "id": "own13322",
          "description": "Fire damage: 16% increased burning build-up."
        },
        {
          "id": "own13334",
          "description": "Fire's Bite: 40% increased burning build-up."
        },
        {
          "id": "own13298",
          "description": "Fire damage: 6% increased fire damage."
        },
        {
          "id": "own13310",
          "description": "Hand at the Brazier: 15% increased fire damage."
        },
        {
          "id": "own13274",
          "description": "Fire damage: 6% increased fire damage."
        },
        {
          "id": "own13286",
          "description": "Ashlands Flame: 15% increased fire damage."
        },
        {
          "id": "own12285",
          "description": "Charge: 8% increased charged attack area of effect 8% reduced charged attack stamina cost."
        },
        {
          "id": "own12297",
          "description": "Charge: 8% reduced charged attack stamina cost."
        },
        {
          "id": "own12309",
          "description": "Fist's Release: 10% reduced charged attack stamina cost Deal 30% of hit damage to nearby enemies with charged attacks."
        },
        {
          "id": "own12291",
          "description": "Charge: 8% increased charged attack area of effect."
        },
        {
          "id": "own12303",
          "description": "Circle of the Heavy Blow: 20% increased charged attack area of effect 80% increased ailment build-up with charged attacks."
        },
        {
          "id": "own9366",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9952",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_3_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12192",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12198",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12204",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12216",
          "description": "Decisive Swing: 30% increased charged attack damage 60% increased charged attack critical strike chance."
        },
        {
          "id": "own12210",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12222",
          "description": "Weighty Anticipation: 80% increased stagger build-up with charged attacks."
        },
        {
          "id": "own10951",
          "description": "Health and Stamina: 3% increased maximum health."
        },
        {
          "id": "own10957",
          "description": "Health and Stamina: 3% increased maximum health."
        },
        {
          "id": "own10963",
          "description": "Health and Stamina: 3% increased maximum health."
        },
        {
          "id": "own10969",
          "description": "Blood of the Long Road: 7.5% increased maximum health."
        },
        {
          "id": "c2_1_10",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9429",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_1_9",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10654",
          "description": "Thorns: +4 thorns."
        },
        {
          "id": "own10672",
          "description": "Thorns: 8% increased thorns."
        },
        {
          "id": "own10666",
          "description": "Thorns: 8% increased thorns."
        },
        {
          "id": "own10660",
          "description": "Thorns on the Cuirass adds flat thorns and more based on equipped body armour. Choose Thorny Carapace to deal thorns to touching enemies, at most once per second per enemy. It supplements retaliation but does not leech.",
          "mastery": "Thorny Carapace"
        },
        {
          "id": "own9441",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_2",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g1_r_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_9",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_8",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_7",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13373",
          "description": "Swords: 2% increased sword attack speed 12% increased sword critical strike chance."
        },
        {
          "id": "own13385",
          "description": "Swords: 2% increased sword attack speed 12% increased sword critical strike chance."
        },
        {
          "id": "own13391",
          "description": "Swords: 2% increased sword attack speed."
        },
        {
          "id": "own13397",
          "description": "Retainer's Hand: 5% increased sword attack speed 10% reduced sword stamina cost."
        },
        {
          "id": "own13421",
          "description": "Swords: 12% increased sword critical strike chance."
        },
        {
          "id": "own13415",
          "description": "Jarl's Verdict: 30% increased sword critical strike chance +20% sword critical strike damage."
        },
        {
          "id": "own13379",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own13409",
          "description": "Jagged Wound: 20% increased sword damage +10% bleed chance with swords."
        },
        {
          "id": "own10206",
          "description": "Rage Reserve: +4% rage effect +2 maximum rage."
        },
        {
          "id": "own10212",
          "description": "Rage Reserve: +4% rage effect."
        },
        {
          "id": "own10224",
          "description": "Berserker's Wrath improves rage capacity and effect. Choose Strikes Kindle Rage for +2 rage when hit; confirm triggering with blocks in game and do not take unsafe hits to sustain rage.",
          "mastery": "Strikes Kindle Rage"
        },
        {
          "id": "own10074",
          "description": "General Melee: 2% increased melee attack speed."
        },
        {
          "id": "own10080",
          "description": "General Melee: 2% increased melee attack speed."
        },
        {
          "id": "own10086",
          "description": "Swift Fray improves melee attack speed and ailment build-up. Choose Rolling Charge to charge the next weapon attack after a dodge; normal cooldown 2 s, perfect dodges can bypass it.",
          "mastery": "Rolling Charge"
        },
        {
          "id": "own10813",
          "description": "Carry weight: +12 carry weight."
        },
        {
          "id": "own10819",
          "description": "Carry Weight: +4% maximum carry capacity."
        },
        {
          "id": "own10801",
          "description": "Porter's Shoulders: +10% maximum carry capacity."
        },
        {
          "id": "own10807",
          "description": "Carry weight: +12 carry weight."
        },
        {
          "id": "own10777",
          "description": "Stout Straps: +30 carry weight."
        },
        {
          "id": "own10825",
          "description": "Carry weight: +12 carry weight."
        },
        {
          "id": "own10789",
          "description": "Traveller's Megingjord: +30 carry weight 2.5% reduced two-handed stamina cost with attacks per 100 points of maximum carry capacity."
        },
        {
          "id": "g3_r_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_2_10",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11991",
          "description": "Health Leech: +0.2% life leech from physical attack damage."
        },
        {
          "id": "own11997",
          "description": "Health Leech: +0.2% life leech from physical attack damage."
        },
        {
          "id": "own11835",
          "description": "Battle Hunger: +0.5% life leech from physical attack damage."
        },
        {
          "id": "own9370",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9335",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11409",
          "description": "Health and Recovery: +0.2% life leech from physical attack damage against low life enemies +4 health on kill."
        },
        {
          "id": "own11415",
          "description": "Health and Recovery: +0.2% life leech from physical attack damage against low life enemies +4 health on kill."
        },
        {
          "id": "own11421",
          "description": "Sip of Life: +10 health on kill +0.5% life leech from physical attack damage against low life enemies."
        },
        {
          "id": "g2_r_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_9",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10552",
          "description": "Hold the Rage: −4% rage loss rate."
        },
        {
          "id": "own10558",
          "description": "Hold the Rage: −4% rage loss rate."
        },
        {
          "id": "own10564",
          "description": "Held Wrath: −10% rage loss rate +1.25 s rage loss delay."
        },
        {
          "id": "own9358",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9614",
          "description": "Critical damage: +6% critical strike damage."
        },
        {
          "id": "own9602",
          "description": "Keen Instinct: +15% critical strike damage 30% increased critical strike chance."
        },
        {
          "id": "g1_r_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g1_r_2",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11535",
          "description": "Critical strikes: 12% increased critical strike chance +6% critical strike damage."
        },
        {
          "id": "own11541",
          "description": "Critical strikes: 12% increased critical strike chance +6% critical strike damage."
        },
        {
          "id": "own11547",
          "description": "Weakest Link: 30% increased critical strike chance +15% critical strike damage."
        },
        {
          "id": "own11559",
          "description": "Critical strikes: 12% increased critical strike chance +6% critical strike damage."
        },
        {
          "id": "own9422",
          "description": "Travel toward nearby armour, rune shield, sustain or damage priorities. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11852",
          "description": "Additional Strikes: 6% increased strike damage."
        },
        {
          "id": "own11846",
          "description": "Blade's Echo: 15% increased strike damage +1 additional strikes."
        },
        {
          "id": "own11807",
          "description": "Armour and Rune Shield: 6% increased armour 5% increased rune shield."
        },
        {
          "id": "own11825",
          "description": "Armour and Rune Shield: 6% increased armour 5% increased rune shield."
        },
        {
          "id": "own11831",
          "description": "Armour and Rune Shield: 15% increased armour 12.5% increased rune shield."
        },
        {
          "id": "g1_r_3",
          "description": "Travel toward nearby armour, rune shield, sustain or damage priorities. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_0_10",
          "description": "Travel toward nearby armour, rune shield, sustain or damage priorities. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11993",
          "description": "Armour and Rune Shield: 6% increased armour 5% increased rune shield."
        },
        {
          "id": "own11999",
          "description": "Armour and Rune Shield: 6% increased armour 5% increased rune shield."
        },
        {
          "id": "own11837",
          "description": "Forged Inscription: 10% increased armour from equipped body armour 12.5% increased rune shield from equipped body armour."
        },
        {
          "id": "own11517",
          "description": "Armour and Rune Shield: +8 rune shield."
        },
        {
          "id": "own11529",
          "description": "Armour and Rune Shield: +8 rune shield."
        },
        {
          "id": "own11523",
          "description": "Rune Beneath Steel: 15% increased armour +20 rune shield."
        },
        {
          "id": "own9359",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9334",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9371",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp0_3",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11634",
          "description": "Swords: 16% increased ailment build-up with swords."
        },
        {
          "id": "own11682",
          "description": "Swords: 16% increased ailment build-up with swords."
        },
        {
          "id": "own11688",
          "description": "Blade's Furrow: 40% increased ailment build-up with swords."
        },
        {
          "id": "g1_r_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12485",
          "description": "Recovery Through Defence: 6% increased armour."
        },
        {
          "id": "own12497",
          "description": "Recovery Through Defence: 6% increased armour."
        },
        {
          "id": "own12503",
          "description": "Recovery Through Defence: 6% increased armour."
        },
        {
          "id": "own12533",
          "description": "Old Drengr's Armour: 15% increased armour."
        },
        {
          "id": "own12515",
          "description": "Recovery Through Defence: 6% increased armour."
        },
        {
          "id": "own12521",
          "description": "Recovery Through Defence: 6% increased armour."
        },
        {
          "id": "own12527",
          "description": "Tempered by Scars: 30% increased armour when hit recently."
        },
        {
          "id": "own12488",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12518",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12524",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12530",
          "description": "Giant's Sweep: 15% increased two-handed damage in melee 10% increased two-handed area of effect in melee +15 Strength."
        },
        {
          "id": "own12500",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12506",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee."
        },
        {
          "id": "own12536",
          "description": "Rumble of Heavy Steel: 15% increased two-handed damage in melee 15% increased area of effect on stagger with two-handed melee weapons recently +15 Strength."
        },
        {
          "id": "g3_r_4",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11985",
          "description": "Armour break: 12% increased damage against enemies with broken armour."
        },
        {
          "id": "own11979",
          "description": "Strike Into the Breach: 30% increased damage against enemies with broken armour."
        },
        {
          "id": "g3_r_5",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g3_r_6",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_3_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12842",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12848",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12854",
          "description": "Strength Before the Storm: 120% increased stagger build-up with charged attacks on primary attack hit recently."
        },
        {
          "id": "own12860",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12866",
          "description": "Held Might: 60% increased charged attack damage on block recently."
        },
        {
          "id": "own12872",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12878",
          "description": "Leap Before the Blow: 10% reduced charged attack stamina cost Charge your next attack on jump."
        },
        {
          "id": "own10302",
          "description": "Health and Armour: 3% increased maximum health 6% increased armour."
        },
        {
          "id": "own10308",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own10314",
          "description": "Blood Beneath Mail: 7.5% increased maximum health."
        },
        {
          "id": "own10320",
          "description": "Health and Armour: 6% increased armour."
        },
        {
          "id": "own10326",
          "description": "Forged Heart: 15% increased armour."
        },
        {
          "id": "own12356",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own12362",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own12368",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own12374",
          "description": "Flesh and Steel: +1.25 maximum health per 100 points of current armour."
        },
        {
          "id": "c3_2_1",
          "description": "Travel toward the next sword, sustain or charged-attack priority. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10549",
          "description": "Melee Impact: 4% reduced melee stamina cost with attacks."
        },
        {
          "id": "own10555",
          "description": "Melee Impact: 4% reduced melee stamina cost with attacks."
        },
        {
          "id": "own11397",
          "description": "Vital Force: 6% increased health regeneration 8% increased damage."
        },
        {
          "id": "own9650",
          "description": "Vital Force: 6% increased health regeneration 8% increased damage."
        },
        {
          "id": "own9638",
          "description": "Vigorous Heart: 15% increased health regeneration 20% increased damage."
        },
        {
          "id": "own9616",
          "description": "Health regeneration: 6% increased health regeneration."
        }
      ],
      "asc": [
        {
          "id": "cls:jotun_heir:heart",
          "description": "Jotun Heir: ascendancy start."
        },
        {
          "id": "cls:jotun_heir:rhythm_s",
          "description": "Measured Slams: 10% reduced slam stamina cost"
        },
        {
          "id": "cls:jotun_heir:rhythm_n",
          "description": "Rhythm of the Colossus: Every second slam counts as charged"
        },
        {
          "id": "cls:jotun_heir:stance_s",
          "description": "Rooted: +10% stagger resistance while slamming"
        },
        {
          "id": "cls:jotun_heir:stance_n",
          "description": "Mountain Stance: ×1.3 armour while slamming +30% stagger resistance while slamming +50% knockback taken while slamming"
        },
        {
          "id": "cls:jotun_heir:second_s",
          "description": "Wide Slams: 10% increased slam area of effect"
        },
        {
          "id": "cls:jotun_heir:second_n",
          "description": "Second Tremor: +100% aftershock chance with charged slams"
        },
        {
          "id": "cls:jotun_heir:shoulders_s",
          "description": "Strong Back: +25 carry weight"
        },
        {
          "id": "cls:jotun_heir:shoulders_n",
          "description": "Shoulders of the Colossus: +50% maximum carry capacity"
        }
      ],
      "steps": {
        "passive": 38,
        "asc": 0
      },
      "mode": "passive"
    }
  }
];
