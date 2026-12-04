const PRESETS = [
  {
    "id": "dreng-jotun-heir",
    "label": "Drengr: Runic Sword Lifestealer",
    "description": "Dreng with Jotun Heir, a two-handed sword and a parry-capable shield via Heavy Grip. The route prioritises short, high-value paths: generic damage and area, early rune shield and armour, Heavy Grip, Ready Answer, physical leech, then sword and trinket damage; a crossbow is a short secondary branch. Fire, rage, charged slams and heavy-armour carry synergies support the later game. This is an indicative route, not an in-game-verified optimum.\n\nProgression: Seidr Confluence at step 9 and Runeforged Aegis at 13 establish generic critical/area and rune-shield value. Generic slash and critical branches follow before Heavy Grip at 28 and Shield Charge at 33. Ready Answer arrives at 51, Blood for Blood at 56, and the charged/fire core is completed by Breath of Embers at 70. Ground Strike is step 77; Scarlet Flourish follows at 87, Gap in the Mail at 100 and Iron Song at 105. Rising Thrill and Shield Riposte support vanilla trinkets at 110 and 108 respectively; Siege Crossbow finishes at 115. Fist's Release is at 139, Circle of the Heavy Blow at 141 and Decisive Swing at 152. The route uses 289 passive nodes plus 11 mastery points for exactly 300 points, and 8 separate ascendancy points.\n\nGround Strike turns the sword's alternative attack into a ground slam. Under the local slam rules, half of its slash and pierce becomes blunt and the other half is lost; elemental and other damage remains whole. Ember of the Maul can therefore scale from the blunt damage created during that slam after a parry, but not from an ordinary sword hit without blunt damage. Ember multiplies that hit's stagger build-up by 0.55. Gap in the Mail and Jarl's Verdict provide 60% increased sword critical strike chance together, not 60 percentage points: a 5% base sword chance becomes 8% from those two effects alone.\n\nIron Song's Elemental Edge gives 60% increased elemental damage with swords on charged attacks. Breath of Embers, Molten Strike and conditional Ember fire feed it. Fire's Bite, Circle of the Heavy Blow and Blade's Furrow improve build-up; build-up is not a flat ailment chance. Fist's Release spreads 30% of the first charged hit's damage to nearby enemies, not extra damage to the first target. Charges do not stack and their sources have cooldowns. A crossbow shot consumes a stored charge and can leave the next slam uncharged.\n\nSustain uses physical life leech, Sip of Life, health on kill, Quick riposte, regeneration and heavy-armour value. Life leech does not apply to fire, burning, bleed, thorns or echoed hits. Nearby Sip of Life replaced a distant leech branch; Forged Inscription, Old Drengr's Armour, Tempered by Scars and Armour and Rune Shield replace weak late health or regeneration detours. Porter's Shoulders and Traveller's Megingjord turn carry capacity into reduced two-handed attack stamina cost. Rising Thrill and Shield Riposte improve adrenaline gain on consecutive hits and blocks respectively; verify trinket cooldowns and conditions in game.\n\nSelection rule: short paths are preferred among equally useful effects; a multi-node detour must lead to a named damage, sustain, trinket or defensive target and should not merely cross the tree. The path avoids dead-end Jump/balista travel. The route crosses g1_r_3, g3_r_3 and c3_2_5, marked unimplemented in the dump, and the g2 start is marked unimplemented without a verified Awakening connection. Verify in game. PoV 7.0.0 local DLL data, generated 3 December 2026. Not verified in game.",
    "equipment": "Use a two-handed sword with a parry-capable shield once Heavy Grip is available at step 28. Heavy Grip allows the combination but multiplies attack stamina cost by 1.5 while the other hand is occupied. Prefer enough stamina, armour and food to attack, parry and dodge reliably; confirm the exact sword supports the desired two-handed and Ground Strike interactions in game.\n\nGround Strike at step 77 changes the alternative attack into a ground slam. On a sword, the slam converts half of slashing and piercing damage to blunt and loses the other half. Ember's extra fire therefore matters on that slam, not on a normal physical sword slash without blunt damage. Rising Thrill increases adrenaline gain on consecutive hits and Shield Riposte increases it on block recently. Together they support more frequent vanilla trinket activation without claiming the trinket is guaranteed or always available. Verify the chosen trinket's cooldown and requirements in game. Siege Crossbow at step 115 provides a small, early ranged branch with reload speed and damage; a ranged shot consumes a stored charge.\n\nPhysical attack life leech, regeneration and conditional healing are the sustain plan. Traveller's Megingjord turns maximum carry capacity into reduced two-handed attack stamina cost; Porter's Shoulders and nearby carry nodes improve this threshold while also increasing inventory tolerance. Fire and burning do not leech, and parry-based recovery requires actual successful parries. Poison and spirit bypass rune shield.",
    "ascendancy": "Try the first eligible Halls of Oaths tier when ready for its final boss; choose Jotun Heir at the altar. There is no verified character level for this.\n\nMeasured Slams and Rhythm of the Colossus support charged slams; Wide Slams and Second Tremor then provide area and an actual 100% aftershock chance with charged slams. Strong Back and Shoulders of the Colossus add +25 carry weight and +50% maximum carry capacity. This keeps the carry-boosted stamina economy while replacing the old fortification branch.\n\nColossus Leap's weapon-type restriction matters for a sword: it applies to club alternative attacks, so With All Your Weight is not selected here. Rumble of the Deep would only repeat an existing aftershock; Second Tremor already provides the initial source more reliably. Earn two separate ascendancy points per tier, up to eight.",
    "paths": {
      "format": "pov-path",
      "version": 1,
      "passive": [
        {
          "id": "g2",
          "description": "Suggested Armour start. The 7.0 dump does not establish a visible connection to Awakening; verify it in game."
        },
        {
          "id": "g2_x0",
          "description": "Sound armour: +5 armor flat."
        },
        {
          "id": "br1_9",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "br1_8",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd1_a_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd1_a_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd1_b_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd1_b_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9470",
          "description": "Seidr Confluence: +0.3 crit chance; 10% increased area of effect; 15% increased spell damage; +8 attr might; +8 attr spirit."
        },
        {
          "id": "own9482",
          "description": "Lasting Resolve: 8% increased effect duration pct; 4% increased stagger resist pct."
        },
        {
          "id": "own9488",
          "description": "Lasting Resolve: 20% increased effect duration pct; 10% increased stagger resist pct."
        },
        {
          "id": "own9476",
          "description": "Lasting Resolve: 8% increased effect duration pct; 4% increased stagger resist pct."
        },
        {
          "id": "own9464",
          "description": "Runeforged Aegis: 15% increased armor pct; 12.5% increased shield pct; 10% increased max eitr pct; +8 attr spirit; +8 attr might."
        },
        {
          "id": "own9459",
          "description": "Ironblood: 15% increased health regen tick rate pct; +12.5 armor flat; +15 attr might; +20 max health flat."
        },
        {
          "id": "own9317",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9360",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9879",
          "description": "General Melee: 8% increased melee damage."
        },
        {
          "id": "own9891",
          "description": "General Melee: 8% increased melee damage."
        },
        {
          "id": "own9897",
          "description": "General Melee: 8% increased melee damage."
        },
        {
          "id": "own9903",
          "description": "Drengr's Swing: 20% increased melee damage; 10% increased area of effect."
        },
        {
          "id": "own9417",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_3",
          "description": "Attribute Junction"
        },
        {
          "id": "c2_2_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9423",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_2_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13710",
          "description": "Heavy Grip: +1 heavy grip."
        },
        {
          "id": "own9353",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9336",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10029",
          "description": "Blocking: 6% increased block power pct."
        },
        {
          "id": "own10035",
          "description": "Blocking: 6% increased block power pct."
        },
        {
          "id": "own10023",
          "description": "Shield After the Blow: 15% increased block power pct; 5% reduced block cost; +5 of health restore. Selected mastery: Shield Charge — +1 dual shield.",
          "mastery": "Shield Charge"
        },
        {
          "id": "own10017",
          "description": "Blocking: 6% increased block power pct; 2% reduced block cost."
        },
        {
          "id": "own9365",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9373",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9330",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9361",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g3_r_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g3_r_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9418",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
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
          "description": "Critical Strikes: +0.1 crit chance; +6% crit damage pct."
        },
        {
          "id": "own11844",
          "description": "Lot of Battle: +0.3 crit chance; +15% crit damage pct."
        },
        {
          "id": "own11856",
          "description": "Critical Strikes: +0.1 crit chance; +6% crit damage pct."
        },
        {
          "id": "own11455",
          "description": "Parry and Buckler: 5% increased parry bonus pct."
        },
        {
          "id": "own11437",
          "description": "Parry and Buckler: 5% increased parry bonus pct."
        },
        {
          "id": "own11449",
          "description": "Duelist's Rim: 12.5% increased parry bonus pct; 12.5% increased parry bonus pct. Selected mastery: Ready Answer — +1 next attack charge.",
          "mastery": "Ready Answer"
        },
        {
          "id": "own9354",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9325",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11401",
          "description": "Life Leech: +4 health regen flat."
        },
        {
          "id": "own11413",
          "description": "Life Leech: +4 health regen flat; 0.2% increased lifesteal pct."
        },
        {
          "id": "own11419",
          "description": "Blood for Blood: 1.5% increased lifesteal pct; +30 health regen flat."
        },
        {
          "id": "own9435",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10299",
          "description": "Armour: +6% equipment move penalty reduction pct; 6% increased armor pct."
        },
        {
          "id": "own10317",
          "description": "Armour: 6% increased armor pct."
        },
        {
          "id": "own10305",
          "description": "Armour: +6% equipment move penalty reduction pct."
        },
        {
          "id": "own10311",
          "description": "Lightened Forging: +15% equipment move penalty reduction pct; 60% increased armor pct; 15% increased equipment move penalty reduction pct. Selected mastery: Tempered Guard — +1 of fortification restore.",
          "mastery": "Tempered Guard"
        },
        {
          "id": "own11482",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own11488",
          "description": "Stored Fury: 80% increased ailment build-up; 30% increased charged attack damage."
        },
        {
          "id": "own11470",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own10651",
          "description": "Blunt Damage: 6% increased blunt damage."
        },
        {
          "id": "own10699",
          "description": "Blunt Damage: 16% increased ailment build-up."
        },
        {
          "id": "own10705",
          "description": "Bone Beneath Iron: 30% increased blunt damage; 80% increased ailment build-up. Selected mastery: Ember of the Maul — Gain 9% of blunt damage as extra fire damage; 45% reduced ailment build-up.",
          "mastery": "Ember of the Maul"
        },
        {
          "id": "own10335",
          "description": "Fire Damage: 6% increased fire damage."
        },
        {
          "id": "own10341",
          "description": "Fire Damage: 6% increased fire damage."
        },
        {
          "id": "own10347",
          "description": "Breath of Embers: 22.5% increased fire damage; Gain 5% of physical damage as extra fire damage. Selected mastery: Molten Strike — Gain 6% of physical damage as extra fire damage.",
          "mastery": "Molten Strike"
        },
        {
          "id": "own10155",
          "description": "Slam Shockwave: 4% increased area of effect."
        },
        {
          "id": "own10161",
          "description": "Slam Shockwave: 4% increased area of effect."
        },
        {
          "id": "own10167",
          "description": "Slam Shockwave: 4% increased area of effect."
        },
        {
          "id": "own10179",
          "description": "Slam Shockwave: 4% increased area of effect."
        },
        {
          "id": "own10191",
          "description": "Circle of Broken Earth: 15% increased knockback pct; 10% increased area of effect."
        },
        {
          "id": "own10173",
          "description": "Slam Shockwave: 4% increased area of effect."
        },
        {
          "id": "own10185",
          "description": "Old Fighter's Sweep: 15% increased area of effect. Selected mastery: Ground Strike — +1 mastery slam2.",
          "mastery": "Ground Strike"
        },
        {
          "id": "sp1_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9956",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_1_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12230",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12236",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12242",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12248",
          "description": "Scarlet Flourish: 60% increased swords damage; 10% increased ailment damage."
        },
        {
          "id": "c3_1_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11918",
          "description": "Rune Shield: +4 rune shield."
        },
        {
          "id": "own11930",
          "description": "Rune Shield: +4 rune shield."
        },
        {
          "id": "own11936",
          "description": "Rune Shield: +4 rune shield."
        },
        {
          "id": "own11942",
          "description": "Caster's Weave: +10 rune shield; 12.5% increased shield pct."
        },
        {
          "id": "own12098",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12092",
          "description": "Swords: 4% reduced swords cost."
        },
        {
          "id": "own12086",
          "description": "Swords: 4% reduced swords cost."
        },
        {
          "id": "own12056",
          "description": "Swords: 8% increased swords damage; 4% reduced swords cost."
        },
        {
          "id": "own12050",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12062",
          "description": "Swords: +0.1 swords crit chance."
        },
        {
          "id": "own12068",
          "description": "Swords: +0.1 swords crit chance."
        },
        {
          "id": "own12074",
          "description": "Gap in the Mail: +0.3 swords crit chance."
        },
        {
          "id": "own12044",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12080",
          "description": "Loyalty to the Sword: 20% increased swords damage; 10% reduced swords cost."
        },
        {
          "id": "own12104",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12110",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12116",
          "description": "Iron Song: 20% increased swords damage; 15% increased attack speed pct; +20% swords crit damage pct. Selected mastery: Elemental Edge — 60% increased swords damage.",
          "mastery": "Elemental Edge"
        },
        {
          "id": "own13442",
          "description": "Adrenaline and Trinkets: 8% increased adrenaline gain pct."
        },
        {
          "id": "own13454",
          "description": "Adrenaline and Trinkets: 8% increased adrenaline gain pct."
        },
        {
          "id": "own13460",
          "description": "Shield Riposte: 20% increased adrenaline gain pct."
        },
        {
          "id": "own13472",
          "description": "Adrenaline and Trinkets: 8% increased adrenaline gain pct; 8% increased adrenaline gain pct."
        },
        {
          "id": "own13466",
          "description": "Rising Thrill: 20% increased adrenaline gain pct."
        },
        {
          "id": "own11638",
          "description": "Crossbows: 8% increased crossbows damage."
        },
        {
          "id": "own11644",
          "description": "Crossbows: 8% increased crossbows damage."
        },
        {
          "id": "own11650",
          "description": "Crossbows: 8% increased crossbows damage."
        },
        {
          "id": "own11662",
          "description": "Crossbows: 8% increased crossbows damage."
        },
        {
          "id": "own11674",
          "description": "Siege Crossbow: 10% increased reload speed pct; 20% increased crossbows damage."
        },
        {
          "id": "own9951",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10203",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage; 2% increased attack speed pct."
        },
        {
          "id": "own10209",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own10221",
          "description": "Giant's Grip: 15% increased two handed damage; 5% increased attack speed pct."
        },
        {
          "id": "c2_2_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11770",
          "description": "Parry and Buckler: +3 of health restore."
        },
        {
          "id": "own11782",
          "description": "Parry and Buckler: +7.5 of eitr restore."
        },
        {
          "id": "own11794",
          "description": "Rune of the Counterblow: +18.75 of eitr restore. Selected mastery: Quick riposte — +15% parry recover pct.",
          "mastery": "Quick riposte"
        },
        {
          "id": "sp2_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_2_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_2_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13529",
          "description": "Steadfast Bulwark: 2% reduced block cost."
        },
        {
          "id": "own13262",
          "description": "Fire Damage: 16% increased ailment build-up."
        },
        {
          "id": "own13322",
          "description": "Fire Damage: 16% increased ailment build-up."
        },
        {
          "id": "own13334",
          "description": "Fire's Bite: 40% increased ailment build-up."
        },
        {
          "id": "own13298",
          "description": "Fire Damage: 6% increased fire damage."
        },
        {
          "id": "own13310",
          "description": "Hand at the Brazier: 15% increased fire damage."
        },
        {
          "id": "own13274",
          "description": "Fire Damage: 6% increased fire damage."
        },
        {
          "id": "own13286",
          "description": "Ashlands Flame: 15% increased fire damage."
        },
        {
          "id": "own12285",
          "description": "Charge: 8% increased area of effect; 8% reduced charged attack cost."
        },
        {
          "id": "own12297",
          "description": "Charge: 8% reduced charged attack cost."
        },
        {
          "id": "own12309",
          "description": "Fist's Release: 10% reduced charged attack cost; +30% charged attack splash damage pct."
        },
        {
          "id": "own12291",
          "description": "Charge: 8% increased area of effect."
        },
        {
          "id": "own12303",
          "description": "Circle of the Heavy Blow: 20% increased area of effect; 80% increased ailment build-up."
        },
        {
          "id": "own9337",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9366",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9952",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_3_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12192",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12198",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12204",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12216",
          "description": "Decisive Swing: 30% increased charged attack damage; +0.6 charged attack crit chance."
        },
        {
          "id": "own12210",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12222",
          "description": "Weighty Anticipation: 80% increased ailment build-up."
        },
        {
          "id": "own10951",
          "description": "Health and Stamina: +0.05 max health flat."
        },
        {
          "id": "own10957",
          "description": "Health and Stamina: +0.05 max health flat."
        },
        {
          "id": "own10963",
          "description": "Health and Stamina: +0.05 max health flat."
        },
        {
          "id": "own10969",
          "description": "Blood of the Long Road: +0.125 max health flat."
        },
        {
          "id": "c2_1_10",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9429",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_1_9",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10654",
          "description": "Thorns: +4 thorns."
        },
        {
          "id": "own10672",
          "description": "Thorns: +0.08 thorns."
        },
        {
          "id": "own10666",
          "description": "Thorns: +0.08 thorns."
        },
        {
          "id": "own10660",
          "description": "Thorns on the Cuirass: +10 thorns; +0.0625 thorns. Selected mastery: Thorny Carapace — +1 thorns contact.",
          "mastery": "Thorny Carapace"
        },
        {
          "id": "own9441",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_1_7",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g1_r_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_9",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_8",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_7",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13373",
          "description": "Swords: 2% increased attack speed pct; +0.1 swords crit chance."
        },
        {
          "id": "own13385",
          "description": "Swords: 2% increased attack speed pct; +0.1 swords crit chance."
        },
        {
          "id": "own13391",
          "description": "Swords: 2% increased attack speed pct."
        },
        {
          "id": "own13397",
          "description": "Retainer's Hand: 5% increased attack speed pct; 10% reduced swords cost."
        },
        {
          "id": "own13421",
          "description": "Swords: +0.1 swords crit chance."
        },
        {
          "id": "own13415",
          "description": "Jarl's Verdict: +0.3 swords crit chance; +20% swords crit damage pct."
        },
        {
          "id": "own13379",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own13409",
          "description": "Jagged Wound: 20% increased swords damage; +10% bleeding ailment build-up."
        },
        {
          "id": "own10206",
          "description": "Rage Reserve: 4% increased rage effect pct; +2 rage flat."
        },
        {
          "id": "own10212",
          "description": "Rage Reserve: 4% increased rage effect pct."
        },
        {
          "id": "own10224",
          "description": "Berserker's Wrath: +5 rage flat; 10% increased rage effect pct. Selected mastery: Strikes Kindle Rage — +2 rage gain.",
          "mastery": "Strikes Kindle Rage"
        },
        {
          "id": "own10074",
          "description": "General Melee: 2% increased attack speed pct."
        },
        {
          "id": "own10080",
          "description": "General Melee: 2% increased attack speed pct."
        },
        {
          "id": "own10086",
          "description": "Swift Fray: 5% increased attack speed pct; 40% increased ailment build-up. Selected mastery: Rolling Charge — +1 next attack charge; Performing a dodge roll charges your next attack. Cooldown: 2 s; a perfect dodge ignores it and always charges the attack. The charge is consumed when that attack is performed, even if it misses; spells do not consume it..",
          "mastery": "Rolling Charge"
        },
        {
          "id": "own10813",
          "description": "Carry Weight: +12 carry weight flat."
        },
        {
          "id": "own10819",
          "description": "Carry Weight: 4% increased carry capacity pct."
        },
        {
          "id": "own10801",
          "description": "Porter's Shoulders: 10% increased carry capacity pct."
        },
        {
          "id": "own10807",
          "description": "Carry Weight: +12 carry weight flat."
        },
        {
          "id": "own10777",
          "description": "Stout Straps: +30 carry weight flat."
        },
        {
          "id": "own10825",
          "description": "Carry Weight: +12 carry weight flat."
        },
        {
          "id": "own10789",
          "description": "Traveller's Megingjord: +30 carry weight flat; 2.5% reduced two handed cost."
        },
        {
          "id": "g3_r_3",
          "description": "Attribute Junction"
        },
        {
          "id": "c2_2_10",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11991",
          "description": "Health Leech: +0.2% lifesteal pct."
        },
        {
          "id": "own11997",
          "description": "Health Leech: +0.2% lifesteal pct."
        },
        {
          "id": "own11835",
          "description": "Battle Hunger: +0.5% lifesteal pct."
        },
        {
          "id": "own9370",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9335",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11409",
          "description": "Health and Recovery: +0.2% vs low life lifesteal pct; +4 of health restore."
        },
        {
          "id": "own11415",
          "description": "Health and Recovery: +0.2% vs low life lifesteal pct; +4 of health restore."
        },
        {
          "id": "own11421",
          "description": "Sip of Life: +10 of health restore; +0.5% vs low life lifesteal pct."
        },
        {
          "id": "g2_r_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_9",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10552",
          "description": "Hold the Rage: 4% reduced rage loss rate pct."
        },
        {
          "id": "own10558",
          "description": "Hold the Rage: 4% reduced rage loss rate pct."
        },
        {
          "id": "own10564",
          "description": "Held Wrath: 10% reduced rage loss rate pct; +1.25 rage loss delay seconds."
        },
        {
          "id": "own9358",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9614",
          "description": "Critical Damage: 6% increased crit damage pct."
        },
        {
          "id": "own9602",
          "description": "Keen Instinct: 15% increased crit damage pct; +0.3 crit chance."
        },
        {
          "id": "g1_r_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g1_r_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11535",
          "description": "Critical Strikes: +0.1 crit chance; +6% crit damage pct."
        },
        {
          "id": "own11541",
          "description": "Critical Strikes: +0.1 crit chance; +6% crit damage pct."
        },
        {
          "id": "own11547",
          "description": "Weakest Link: +0.3 crit chance; +15% crit damage pct."
        },
        {
          "id": "own11559",
          "description": "Critical Strikes: +0.1 crit chance; +6% crit damage pct."
        },
        {
          "id": "own9422",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11852",
          "description": "Additional Strikes: 6% increased strike damage."
        },
        {
          "id": "own11846",
          "description": "Blade's Echo: 15% increased strike damage; +1 extra strikes."
        },
        {
          "id": "own11807",
          "description": "Armour and Rune Shield: 6% increased armor pct; 5% increased shield pct."
        },
        {
          "id": "own11825",
          "description": "Armour and Rune Shield: 6% increased armor pct; 5% increased shield pct."
        },
        {
          "id": "own11831",
          "description": "Armour and Rune Shield: 15% increased armor pct; 12.5% increased shield pct."
        },
        {
          "id": "g1_r_3",
          "description": "Attribute Junction"
        },
        {
          "id": "c2_0_10",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11993",
          "description": "Armour and Rune Shield: 6% increased armor pct; 5% increased shield pct."
        },
        {
          "id": "own11999",
          "description": "Armour and Rune Shield: 6% increased armor pct; 5% increased shield pct."
        },
        {
          "id": "own11837",
          "description": "Forged Inscription: 10% increased armor pct; 12.5% increased shield pct."
        },
        {
          "id": "own11517",
          "description": "Armour and Rune Shield: +4 rune shield."
        },
        {
          "id": "own11529",
          "description": "Armour and Rune Shield: +4 rune shield."
        },
        {
          "id": "own11523",
          "description": "Rune Beneath Steel: 15% increased armor pct; +10 rune shield."
        },
        {
          "id": "own9359",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9334",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9371",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp0_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11634",
          "description": "Swords: 16% increased ailment build-up."
        },
        {
          "id": "own11682",
          "description": "Swords: 16% increased ailment build-up."
        },
        {
          "id": "own11688",
          "description": "Blade's Furrow: 40% increased ailment build-up."
        },
        {
          "id": "g1_r_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12485",
          "description": "Recovery Through Defence: 6% increased armor pct."
        },
        {
          "id": "own12497",
          "description": "Recovery Through Defence: 6% increased armor pct."
        },
        {
          "id": "own12503",
          "description": "Recovery Through Defence: 6% increased armor pct."
        },
        {
          "id": "own12533",
          "description": "Old Drengr's Armour: 15% increased armor pct."
        },
        {
          "id": "own12515",
          "description": "Recovery Through Defence: 6% increased armor pct."
        },
        {
          "id": "own12521",
          "description": "Recovery Through Defence: 6% increased armor pct."
        },
        {
          "id": "own12527",
          "description": "Tempered by Scars: 30% increased armor pct."
        },
        {
          "id": "own12488",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12518",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12524",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12530",
          "description": "Giant's Sweep: 15% increased two handed damage; 10% increased area of effect; +15 attr might."
        },
        {
          "id": "own12500",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12506",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12536",
          "description": "Rumble of Heavy Steel: 15% increased two handed damage; 15% increased area of effect; +15 attr might."
        },
        {
          "id": "g3_r_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11985",
          "description": "Armour Break: 12% increased vs armour broken damage."
        },
        {
          "id": "own11979",
          "description": "Strike Into the Breach: 30% increased vs armour broken damage."
        },
        {
          "id": "g3_r_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g3_r_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_3_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12842",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12848",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12854",
          "description": "Strength Before the Storm: 120% increased ailment build-up."
        },
        {
          "id": "own12860",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12866",
          "description": "Held Might: 60% increased charged attack damage."
        },
        {
          "id": "own12872",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12878",
          "description": "Leap Before the Blow: 10% reduced charged attack cost; +1 next attack charge; Jumping charges your next attack. Cooldown: 2 s. The charged attack keeps its weapon type and works with charged-attack effects.."
        },
        {
          "id": "own10302",
          "description": "Health and Armour: +0.05 max health flat; 6% increased armor pct."
        },
        {
          "id": "own10308",
          "description": "Health and Armour: +0.05 max health flat."
        },
        {
          "id": "own10314",
          "description": "Blood Beneath Mail: +0.125 max health flat."
        },
        {
          "id": "own10320",
          "description": "Health and Armour: 6% increased armor pct."
        },
        {
          "id": "own10326",
          "description": "Forged Heart: 15% increased armor pct."
        },
        {
          "id": "own12356",
          "description": "Health and Armour: +0.05 max health flat."
        },
        {
          "id": "own12362",
          "description": "Health and Armour: +0.05 max health flat."
        },
        {
          "id": "own12368",
          "description": "Health and Armour: +0.05 max health flat."
        },
        {
          "id": "own12374",
          "description": "Flesh and Steel: +6 max health flat."
        },
        {
          "id": "c3_2_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10549",
          "description": "Melee Impact: 4% reduced melee cost."
        },
        {
          "id": "own10555",
          "description": "Melee Impact: 4% reduced melee cost."
        },
        {
          "id": "own10561",
          "description": "Fighter’s Grip: 10% reduced melee cost."
        },
        {
          "id": "own11397",
          "description": "Vital Force: 8% increased health regen pct; 8% increased damage."
        },
        {
          "id": "own9650",
          "description": "Vital Force: 8% increased health regen pct; 8% increased damage."
        },
        {
          "id": "own9638",
          "description": "Vigorous Heart: 20% increased health regen pct; 20% increased damage."
        },
        {
          "id": "own9616",
          "description": "Health regeneration: 8% increased health regen pct."
        },
        {
          "id": "own9604",
          "description": "Hearth and Hound: 20% increased health regen pct; 30% increased health regen pct."
        }
      ],
      "asc": [
        {
          "id": "cls:jotun_heir:heart",
          "description": "Jotun Heir"
        },
        {
          "id": "cls:jotun_heir:rhythm_s",
          "description": "Measured Slams: 10% reduced slam cost."
        },
        {
          "id": "cls:jotun_heir:rhythm_n",
          "description": "Rhythm of the Giant: +1 slam charge every nth."
        },
        {
          "id": "cls:jotun_heir:stance_s",
          "description": "Rooted: +10% slam stagger resist pct."
        },
        {
          "id": "cls:jotun_heir:stance_n",
          "description": "Mountain Stance: 30% increased armor pct; +30% slam stagger resist pct; +50% slam knockback taken pct."
        },
        {
          "id": "cls:jotun_heir:second_s",
          "description": "Wide Slams: 10% increased area of effect."
        },
        {
          "id": "cls:jotun_heir:second_n",
          "description": "Second Tremor: +100% slam aftershock chance."
        },
        {
          "id": "cls:jotun_heir:shoulders_s",
          "description": "Strong Back: +25 carry weight flat."
        },
        {
          "id": "cls:jotun_heir:shoulders_n",
          "description": "Giant's Shoulders: 50% increased carry capacity pct."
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
    "description": "Dreng/Jotun Heir frontline fighter for team tanking and solo damage: use a two-handed sledge and a parry-capable shield via Heavy Grip, with a crossbow as a ranged backup. Charged slams, fire, burning and rage support damage while health, armour, stamina, blocking, physical leech and fortification support survival. Thorns are supplementary; this route does not guarantee enemy attention, tank performance or kill speed.\n\nProgression prioritises Heavy Grip and powerful charged slams: Heavy Grip at step 20, Shield Charge at 29, Ready Answer at 23, Blood of the Long Road at 39, Blood for Blood at 51 and Stored Fury at 61. Ember of the Maul follows at 64, Breath of Embers at 68, Berserker's Wrath at 92, Rolling Charge at 95, Fist's Release at 120 and Circle of the Heavy Blow at 122. Porter's Shoulders arrives at 287 before Traveller's Megingjord at 290. Steps count nodes, not levels: 290 passive nodes plus 10 mastery points use the 300-point passive budget, with 8 separate ascendancy points.\n\nHeavy Grip is reached first along the shortest route within this plan; stamina, shield and health follow before later offensive branches. A three-node Forged Thorns detour was replaced by adjacent block, club and armour-dependent health bonuses; the Thorny Carapace mastery remains. Two travel-node loops remain to reach Heavy Grip and health earlier: removing either makes its route longer, while removing both disconnects this plan. The health and leech sources support a tank but leech needs physical attack hits, Blood for Blood's extra recovery requires a recent parry, and sustain depends on gear, food and encounters. Tempered Guard grants fortification on block; the ascendancy can add it when a slam or aftershock staggers. Fortification reduces damage from hits, not all damage, and needs repeated gains. The passive-tree Stone Stance capacity and effect bonuses are not selected. These priorities are a planning compromise, not a proven optimal progression or in-game levels.\n\nParry to charge the next attack, then strike; a dodge is a backup. Charges do not stack and their sources have cooldowns. Fist's Release spreads 30% of the first hit's damage to other nearby enemies, not extra damage to the first target; Circle of the Heavy Blow adds charged-attack area and ailment build-up, not a flat ailment chance. Their benefits depend on charged attacks; test their interactions with slams, bolts and aftershocks. The shared route crosses a jewel socket marked unimplemented in the dump: its availability and cost require an in-game check. The named sledges in the dump slam on primary attacks, so Ground Strike is not selected; do not assume every hammer has that property. Confirm your weapon counts as a club and that Heavy Grip, shield, parry and slam work together in game. Heavy Grip multiplies attack stamina cost by 1.5 while the other hand is occupied.\n\nBreath of Embers and Molten Strike add fire without converting the physical hit. Ember of the Maul adds fire after a parry but multiplies the next hit's stagger build-up by 0.55. Split the Blow converts half of blunt to slashing; Fresh Incision provides bleed chance. Conversion leaves less blunt for armour break, and its interaction with slam bleeding needs an in-game check. Fire's Bite and nearby nodes improve burning build-up, not a flat ignite chance. Fire hits may ignite; wet enemies are harder to ignite and burn out faster. Rage requires a gain source and does not benefit spells; the chosen Thorny Carapace mastery adds contact damage, while thorns also retaliate when hit and do not leech. Physical attack leech does not apply to fire, burning or thorns.\n\nThe suggested g2 Armour start is marked unimplemented and its connection to Awakening is not established in the dump. This is a planning hypothesis, not a tested build. PoV 7.0.0 local DLL data, generated 3 December 2026. Not verified in game.\n\nThe small maximum-stamina branch was removed because this plan favours fewer, stronger attacks and recovery between them. Stamina regeneration, reduced attack costs, Heavy Grip's cost, food and armour remain relevant. Shield Charge uses block power for its hit and knockback and carrying weight for which enemies can be rolled; it is a mobility and stagger option, not a proven taunt. Thorny Carapace remains selected.",
    "equipment": "Early: use the best available weapon and a parry-capable shield. Heavy Grip at step 20 proposes using a two-handed sledge with that shield when both are available; Giant's Grip at step 26 adds two-handed damage and attack speed. Heavy Grip's occupied off-hand penalty is x1.5 attack stamina cost: test the combination and adjust food or gear if needed. Shield Charge at step 29 uses block power for its hit and knockback; carrying weight affects which enemies it can roll over.\n\nKeep a crossbow and bolts as a backup against flying or distant enemies when available; the branch ending in Siege Crossbow at step 134 improves its damage and reload speed. Swap equipment as needed, and check crafting, ammunition, reload and weapon availability in game. A ranged weapon attack consumes a stored charge, so using one may leave the next slam uncharged. Melee-specific and club bonuses do not apply to crossbows; their physical hits can benefit from physical attack leech.\n\nArmour, health and a small rune shield support survival. Traveller's Megingjord reduces two-handed attack stamina cost per 100 points of maximum carry capacity, so Porter's Shoulders and flat carry weight support both inventory tolerance and attack economy. Poison and spirit bypass rune shield; fire damage and burning do not provide physical attack leech.",
    "ascendancy": "Try the first eligible Halls of Oaths tier when ready to defeat its final boss; choose Jotun Heir at the altar. There is no verified character level for this.\n\nMeasured Slams and Rhythm of the Colossus support early charged slams. Wide Slams and Second Tremor provide area and a 100% initial aftershock chance with charged slams. Long Leap and Colossus Leap then turn the club alternative attack into a forward-landing slam; Heavy swing reduces two-handed melee stamina cost, and With All Your Weight scales landing-slam area, knockback with fall height and stagger build-up with maximum carry weight. This replaces the old stance and fortification branch to prioritise carry-weight synergy and repeated AoE damage.\n\nRumble of the Deep is not taken: its +50% repeat chance only matters after an initial aftershock already exists, and its repeats deal half damage. Second Tremor supplies the reliable initial source; the two repeat nodes would therefore cost another branch of points. Earn two separate ascendancy points per tier, up to eight.",
    "paths": {
      "format": "pov-path",
      "version": 1,
      "passive": [
        {
          "id": "g2",
          "description": "Suggested Armour start. The 7.0 dump does not establish a visible connection to Awakening; verify it in game."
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
          "description": "Hammerfall: 40% increased ailment build-up; 15% increased melee damage; +15 attr might."
        },
        {
          "id": "sd2_b_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd2_b_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9681",
          "description": "Armour Effectiveness: 2% increased effectiveness pct."
        },
        {
          "id": "own9669",
          "description": "Armour Effectiveness: 2% increased effectiveness pct."
        },
        {
          "id": "own9657",
          "description": "Armour Effectiveness: 2% increased effectiveness pct."
        },
        {
          "id": "own9336",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9365",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9951",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_2_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_2_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9435",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_2_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13710",
          "description": "Heavy Grip: +1 heavy grip."
        },
        {
          "id": "own11770",
          "description": "Parry and Buckler: +3 of health restore."
        },
        {
          "id": "own11776",
          "description": "Parry and Buckler: 5% increased parry bonus pct."
        },
        {
          "id": "own11788",
          "description": "Gliding Riposte: 18.75% increased parry bonus pct. Selected mastery: Ready Answer — +1 next attack charge.",
          "mastery": "Ready Answer"
        },
        {
          "id": "own10203",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage; 2% increased attack speed pct."
        },
        {
          "id": "own10215",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage; 2% increased attack speed pct."
        },
        {
          "id": "own10221",
          "description": "Giant's Grip: 15% increased two handed damage; 5% increased attack speed pct."
        },
        {
          "id": "own10029",
          "description": "Blocking: 6% increased block power pct."
        },
        {
          "id": "own10035",
          "description": "Blocking: 6% increased block power pct."
        },
        {
          "id": "own10023",
          "description": "Shield After the Blow: 15% increased block power pct; 5% reduced block cost; +5 of health restore. Selected mastery: Shield Charge — +1 dual shield.",
          "mastery": "Shield Charge"
        },
        {
          "id": "own10011",
          "description": "Blocking: 6% increased block power pct; 2% reduced block cost."
        },
        {
          "id": "own10017",
          "description": "Blocking: 6% increased block power pct; 2% reduced block cost."
        },
        {
          "id": "own11782",
          "description": "Parry and Buckler: +7.5 of eitr restore."
        },
        {
          "id": "own11794",
          "description": "Rune of the Counterblow: +18.75 of eitr restore. Selected mastery: Quick riposte — +15% parry recover pct.",
          "mastery": "Quick riposte"
        },
        {
          "id": "sp2_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10951",
          "description": "Health and Stamina: +0.05 max health flat."
        },
        {
          "id": "own10957",
          "description": "Health and Stamina: +0.05 max health flat."
        },
        {
          "id": "own10963",
          "description": "Health and Stamina: +0.05 max health flat."
        },
        {
          "id": "own10969",
          "description": "Blood of the Long Road: +0.125 max health flat."
        },
        {
          "id": "own10975",
          "description": "Stamina Recovery: 4% increased stamina regen pct."
        },
        {
          "id": "own10981",
          "description": "Stamina Recovery: 4% increased stamina regen pct."
        },
        {
          "id": "own10987",
          "description": "Wolf's Breath: 10% increased stamina regen pct."
        },
        {
          "id": "own9373",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9330",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9361",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g3_r_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9354",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9337",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11407",
          "description": "Life Leech: +4 health regen flat; 0.2% increased lifesteal pct."
        },
        {
          "id": "own11413",
          "description": "Life Leech: +4 health regen flat; 0.2% increased lifesteal pct."
        },
        {
          "id": "own11419",
          "description": "Blood for Blood: 1.5% increased lifesteal pct; +30 health regen flat."
        },
        {
          "id": "own10299",
          "description": "Armour: +6% equipment move penalty reduction pct; 6% increased armor pct."
        },
        {
          "id": "own10305",
          "description": "Armour: +6% equipment move penalty reduction pct."
        },
        {
          "id": "own10311",
          "description": "Lightened Forging: +15% equipment move penalty reduction pct; 60% increased armor pct; 15% increased equipment move penalty reduction pct. Selected mastery: Tempered Guard — +1 of fortification restore.",
          "mastery": "Tempered Guard"
        },
        {
          "id": "own9693",
          "description": "Tempered Defence: 5% increased effectiveness pct."
        },
        {
          "id": "own9621",
          "description": "Melee damage: 6% increased melee damage."
        },
        {
          "id": "own9633",
          "description": "Giant-Toppler: 15% increased melee damage; 30% increased melee damage."
        },
        {
          "id": "own9477",
          "description": "Armour: 6% increased armor pct."
        },
        {
          "id": "own9483",
          "description": "Forged Hauberk: 10% increased armor pct."
        },
        {
          "id": "own11470",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own11488",
          "description": "Stored Fury: 80% increased ailment build-up; 30% increased charged attack damage."
        },
        {
          "id": "own10651",
          "description": "Blunt Damage: 6% increased blunt damage."
        },
        {
          "id": "own10699",
          "description": "Blunt Damage: 16% increased ailment build-up."
        },
        {
          "id": "own10705",
          "description": "Bone Beneath Iron: 30% increased blunt damage; 80% increased ailment build-up. Selected mastery: Ember of the Maul — Gain 9% of blunt damage as extra fire damage; 45% reduced ailment build-up.",
          "mastery": "Ember of the Maul"
        },
        {
          "id": "own9423",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10335",
          "description": "Fire Damage: 6% increased fire damage."
        },
        {
          "id": "own10341",
          "description": "Fire Damage: 6% increased fire damage."
        },
        {
          "id": "own10347",
          "description": "Breath of Embers: 22.5% increased fire damage; Gain 5% of physical damage as extra fire damage. Selected mastery: Molten Strike — Gain 6% of physical damage as extra fire damage.",
          "mastery": "Molten Strike"
        },
        {
          "id": "own9353",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9360",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9329",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10032",
          "description": "Clubs: 4% reduced clubs cost."
        },
        {
          "id": "own10038",
          "description": "Clubs: 4% reduced clubs cost."
        },
        {
          "id": "own10026",
          "description": "Troll's Knuckle: 12.5% increased clubs damage; 5% increased attack speed pct; 10% reduced clubs cost."
        },
        {
          "id": "own10014",
          "description": "Clubs: 4% reduced clubs cost; 2% increased attack speed pct."
        },
        {
          "id": "own9651",
          "description": "Stagger resistance: 4% increased stagger resist pct."
        },
        {
          "id": "own9639",
          "description": "Wanderer's Footing: 20% increased stagger resist pct; 25% increased health regen pct."
        },
        {
          "id": "own9372",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9956",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_1_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_1_7",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9441",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10302",
          "description": "Health and Armour: +0.05 max health flat; 6% increased armor pct."
        },
        {
          "id": "own10308",
          "description": "Health and Armour: +0.05 max health flat."
        },
        {
          "id": "own10314",
          "description": "Blood Beneath Mail: +0.125 max health flat."
        },
        {
          "id": "own10332",
          "description": "Health and Armour: +0.05 max health flat; 6% increased armor pct."
        },
        {
          "id": "own10206",
          "description": "Rage Reserve: 4% increased rage effect pct; +2 rage flat."
        },
        {
          "id": "own10212",
          "description": "Rage Reserve: 4% increased rage effect pct."
        },
        {
          "id": "own10224",
          "description": "Berserker's Wrath: +5 rage flat; 10% increased rage effect pct. Selected mastery: Strikes Kindle Rage — +2 rage gain.",
          "mastery": "Strikes Kindle Rage"
        },
        {
          "id": "own10074",
          "description": "General Melee: 2% increased attack speed pct."
        },
        {
          "id": "own10080",
          "description": "General Melee: 2% increased attack speed pct."
        },
        {
          "id": "own10086",
          "description": "Swift Fray: 5% increased attack speed pct; 40% increased ailment build-up. Selected mastery: Rolling Charge — +1 next attack charge; Performing a dodge roll charges your next attack. Cooldown: 2 s; a perfect dodge ignores it and always charges the attack. The charge is consumed when that attack is performed, even if it misses; spells do not consume it..",
          "mastery": "Rolling Charge"
        },
        {
          "id": "own9370",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11511",
          "description": "Stamina Recovery: 4% increased stamina regen pct."
        },
        {
          "id": "own11505",
          "description": "Steady Breath: 10% increased stamina regen pct."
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
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_2_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_2_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13262",
          "description": "Fire Damage: 16% increased ailment build-up."
        },
        {
          "id": "own13322",
          "description": "Fire Damage: 16% increased ailment build-up."
        },
        {
          "id": "own13334",
          "description": "Fire's Bite: 40% increased ailment build-up."
        },
        {
          "id": "own13298",
          "description": "Fire Damage: 6% increased fire damage."
        },
        {
          "id": "own13310",
          "description": "Hand at the Brazier: 15% increased fire damage."
        },
        {
          "id": "own10711",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage; 4% reduced two handed cost."
        },
        {
          "id": "own10717",
          "description": "Two-handed Melee Weapons: 4% reduced two handed cost."
        },
        {
          "id": "own10723",
          "description": "Two-handed Melee Weapons: 4% reduced two handed cost."
        },
        {
          "id": "own10729",
          "description": "Two Steady Hands: 10% reduced two handed cost; +15 attr might."
        },
        {
          "id": "own10735",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage; 4% reduced two handed cost."
        },
        {
          "id": "own10759",
          "description": "Drengr's Answer: 30% increased two handed damage."
        },
        {
          "id": "own13274",
          "description": "Fire Damage: 6% increased fire damage."
        },
        {
          "id": "own13286",
          "description": "Ashlands Flame: 15% increased fire damage."
        },
        {
          "id": "c3_2_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12285",
          "description": "Charge: 8% increased area of effect; 8% reduced charged attack cost."
        },
        {
          "id": "own12297",
          "description": "Charge: 8% reduced charged attack cost."
        },
        {
          "id": "own12309",
          "description": "Fist's Release: 10% reduced charged attack cost; +30% charged attack splash damage pct."
        },
        {
          "id": "own12291",
          "description": "Charge: 8% increased area of effect."
        },
        {
          "id": "own12303",
          "description": "Circle of the Heavy Blow: 20% increased area of effect; 80% increased ailment build-up."
        },
        {
          "id": "sp1_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12230",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12356",
          "description": "Health and Armour: +0.05 max health flat."
        },
        {
          "id": "own12362",
          "description": "Health and Armour: +0.05 max health flat."
        },
        {
          "id": "own12368",
          "description": "Health and Armour: +0.05 max health flat."
        },
        {
          "id": "own12374",
          "description": "Flesh and Steel: +6 max health flat."
        },
        {
          "id": "own11638",
          "description": "Crossbows: 8% increased crossbows damage."
        },
        {
          "id": "own11644",
          "description": "Crossbows: 8% increased crossbows damage."
        },
        {
          "id": "own11650",
          "description": "Crossbows: 8% increased crossbows damage."
        },
        {
          "id": "own11662",
          "description": "Crossbows: 8% increased crossbows damage."
        },
        {
          "id": "own11674",
          "description": "Siege Crossbow: 10% increased reload speed pct; 20% increased crossbows damage."
        },
        {
          "id": "c3_2_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_9",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10552",
          "description": "Hold the Rage: 4% reduced rage loss rate pct."
        },
        {
          "id": "own10558",
          "description": "Hold the Rage: 4% reduced rage loss rate pct."
        },
        {
          "id": "own10564",
          "description": "Held Wrath: 10% reduced rage loss rate pct; +1.25 rage loss delay seconds."
        },
        {
          "id": "own10549",
          "description": "Melee Impact: 4% reduced melee cost."
        },
        {
          "id": "own10555",
          "description": "Melee Impact: 4% reduced melee cost."
        },
        {
          "id": "own10561",
          "description": "Fighter’s Grip: 10% reduced melee cost."
        },
        {
          "id": "own9855",
          "description": "General Melee: 8% increased melee damage."
        },
        {
          "id": "own9861",
          "description": "General Melee: 8% increased melee damage."
        },
        {
          "id": "own9867",
          "description": "General Melee: 8% increased melee damage."
        },
        {
          "id": "own9909",
          "description": "Meeting of Blades: 20% increased melee damage."
        },
        {
          "id": "own9885",
          "description": "General Melee: 8% increased melee damage."
        },
        {
          "id": "own9897",
          "description": "General Melee: 8% increased melee damage."
        },
        {
          "id": "own9903",
          "description": "Drengr's Swing: 20% increased melee damage; 10% increased area of effect."
        },
        {
          "id": "g3_r_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9418",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11850",
          "description": "Critical Strikes: +0.1 crit chance; +6% crit damage pct."
        },
        {
          "id": "own11844",
          "description": "Lot of Battle: +0.3 crit chance; +15% crit damage pct."
        },
        {
          "id": "own11856",
          "description": "Critical Strikes: +0.1 crit chance; +6% crit damage pct."
        },
        {
          "id": "own9335",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9358",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11397",
          "description": "Vital Force: 8% increased health regen pct; 8% increased damage."
        },
        {
          "id": "own9650",
          "description": "Vital Force: 8% increased health regen pct; 8% increased damage."
        },
        {
          "id": "own9638",
          "description": "Vigorous Heart: 20% increased health regen pct; 20% increased damage."
        },
        {
          "id": "g1_r_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g1_r_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11517",
          "description": "Armour and Rune Shield: +4 rune shield."
        },
        {
          "id": "own11529",
          "description": "Armour and Rune Shield: +4 rune shield."
        },
        {
          "id": "own11523",
          "description": "Rune Beneath Steel: 15% increased armor pct; +10 rune shield."
        },
        {
          "id": "own10834",
          "description": "Clubs: 5% increased clubs damage."
        },
        {
          "id": "own10840",
          "description": "Clubs: 5% increased clubs damage."
        },
        {
          "id": "own10846",
          "description": "Drengr's Maul: 25% increased clubs damage; 40% increased ailment build-up."
        },
        {
          "id": "c2_1_9",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10426",
          "description": "Stamina Recovery: 4% increased stamina regen pct."
        },
        {
          "id": "own10420",
          "description": "Stone Breath: 10% increased stamina regen pct."
        },
        {
          "id": "own13058",
          "description": "Slam Shockwave: 4% increased knockback pct."
        },
        {
          "id": "own13070",
          "description": "Slam Shockwave: 4% increased knockback pct."
        },
        {
          "id": "own13082",
          "description": "Giant's Resonance: 10% increased knockback pct; 10% increased area of effect."
        },
        {
          "id": "own9366",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9952",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_3_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12156",
          "description": "Bleeding: 8% increased ailment damage; +4% bleeding ailment build-up."
        },
        {
          "id": "own12162",
          "description": "Bleeding: +4% bleeding ailment build-up."
        },
        {
          "id": "own12168",
          "description": "Fresh Incision: +30% bleeding ailment build-up."
        },
        {
          "id": "own9429",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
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
          "description": "Poll's Song: 15% increased blunt damage. Selected mastery: Split the Blow — 50% blunt damage converted to slashing.",
          "mastery": "Split the Blow"
        },
        {
          "id": "own10654",
          "description": "Thorns: +4 thorns."
        },
        {
          "id": "own10672",
          "description": "Thorns: +0.08 thorns."
        },
        {
          "id": "own10666",
          "description": "Thorns: +0.08 thorns."
        },
        {
          "id": "own10660",
          "description": "Thorns on the Cuirass: +10 thorns; +0.0625 thorns. Selected mastery: Thorny Carapace — +1 thorns contact.",
          "mastery": "Thorny Carapace"
        },
        {
          "id": "own12192",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12198",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12204",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12216",
          "description": "Decisive Swing: 30% increased charged attack damage; +0.6 charged attack crit chance."
        },
        {
          "id": "c3_1_8",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_7",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10714",
          "description": "Clubs: +0.1 clubs crit chance; 5% increased clubs damage."
        },
        {
          "id": "own10750",
          "description": "Clubs: +0.1 clubs crit chance."
        },
        {
          "id": "own10756",
          "description": "Clubs: +0.1 clubs crit chance."
        },
        {
          "id": "own10762",
          "description": "True Bludgeon: +0.3 clubs crit chance."
        },
        {
          "id": "own10738",
          "description": "Clubs: +0.1 clubs crit chance; 5% increased clubs damage."
        },
        {
          "id": "own10732",
          "description": "Oak's Wrath: 12.5% increased clubs damage; 15% increased area of effect; 10% increased knockback pct."
        },
        {
          "id": "own10744",
          "description": "Bonebreaker’s Grip: 10% reduced clubs cost."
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
          "description": "Thorny Carapace: +0.2 thorns."
        },
        {
          "id": "own9585",
          "description": "Attack area: 4% increased area of effect."
        },
        {
          "id": "own9597",
          "description": "Rusting Sweep: 40% increased ailment build-up; 10% increased area of effect."
        },
        {
          "id": "own9359",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9334",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9371",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp0_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9955",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp0_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10205",
          "description": "Fire: 6% increased fire damage; 16% increased ailment build-up."
        },
        {
          "id": "own10211",
          "description": "Fire: 6% increased fire damage."
        },
        {
          "id": "own10217",
          "description": "Fire: 6% increased fire damage; 16% increased ailment build-up."
        },
        {
          "id": "own10223",
          "description": "Fiery Trail: 15% increased fire damage; 40% increased ailment build-up."
        },
        {
          "id": "own9723",
          "description": "Burning: 8% increased vs burning damage."
        },
        {
          "id": "own9735",
          "description": "Burning: 8% increased vs burning damage."
        },
        {
          "id": "own9747",
          "description": "On Burning Coals: 20% increased vs burning damage."
        },
        {
          "id": "own10235",
          "description": "Burning: 8% increased ailment damage."
        },
        {
          "id": "own10241",
          "description": "Burning: 8% increased ailment damage."
        },
        {
          "id": "own10247",
          "description": "Scarlet Glow: 50% increased ailment damage."
        },
        {
          "id": "c3_2_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_2_7",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10852",
          "description": "Slam Shockwave: 4% increased knockback pct."
        },
        {
          "id": "own10858",
          "description": "Slam Shockwave: 4% increased knockback pct."
        },
        {
          "id": "own10864",
          "description": "Slam Shockwave: 4% increased knockback pct."
        },
        {
          "id": "own10870",
          "description": "Jotun's Tread: 10% increased area of effect; 10% increased knockback pct."
        },
        {
          "id": "own10876",
          "description": "Slam Shockwave: 4% increased area of effect."
        },
        {
          "id": "own10882",
          "description": "Fractured Plains: 10% increased area of effect."
        },
        {
          "id": "own13118",
          "description": "Slams: 4% reduced slam cost."
        },
        {
          "id": "own13130",
          "description": "Earthquake Stance: 10% reduced slam cost."
        },
        {
          "id": "c3_1_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g1_r_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g1_r_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12488",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12518",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12524",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12530",
          "description": "Giant's Sweep: 15% increased two handed damage; 10% increased area of effect; +15 attr might."
        },
        {
          "id": "own12500",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12506",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12536",
          "description": "Rumble of Heavy Steel: 15% increased two handed damage; 15% increased area of effect; +15 attr might."
        },
        {
          "id": "c3_2_8",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_2_9",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g3_r_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_3_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12890",
          "description": "Charge: 8% reduced charged attack cost."
        },
        {
          "id": "own12884",
          "description": "Charge: 8% reduced charged attack cost."
        },
        {
          "id": "own12878",
          "description": "Leap Before the Blow: 10% reduced charged attack cost; +1 next attack charge; Jumping charges your next attack. Cooldown: 2 s. The charged attack keeps its weapon type and works with charged-attack effects.."
        },
        {
          "id": "own12872",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12866",
          "description": "Held Might: 60% increased charged attack damage."
        },
        {
          "id": "c2_0_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_0_7",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9446",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12931",
          "description": "Health and Rune Shield: +0.05 max health flat."
        },
        {
          "id": "own12926",
          "description": "Health and Rune Shield: +0.05 max health flat."
        },
        {
          "id": "own12921",
          "description": "Blood Within the Circle: +0.125 max health flat; +0.125 rune shield."
        },
        {
          "id": "own12916",
          "description": "Health and Rune Shield: +0.05 max health flat."
        },
        {
          "id": "own12911",
          "description": "Health and Rune Shield: +0.05 max health flat."
        },
        {
          "id": "own9626",
          "description": "Vital Force: 8% increased health regen pct; 8% increased damage."
        },
        {
          "id": "own9470",
          "description": "Seidr Confluence: +0.3 crit chance; 10% increased area of effect; 15% increased spell damage; +8 attr might; +8 attr spirit."
        },
        {
          "id": "own10317",
          "description": "Armour: 6% increased armor pct."
        },
        {
          "id": "own10323",
          "description": "Iron Circlet: 15% increased armor pct; 10% increased armor pct."
        },
        {
          "id": "own9616",
          "description": "Health regeneration: 8% increased health regen pct."
        },
        {
          "id": "own9604",
          "description": "Hearth and Hound: 20% increased health regen pct; 30% increased health regen pct."
        },
        {
          "id": "own9590",
          "description": "Critical Damage: 6% increased crit damage pct."
        },
        {
          "id": "own9602",
          "description": "Keen Instinct: 15% increased crit damage pct; +0.3 crit chance."
        },
        {
          "id": "own10588",
          "description": "General Melee: +0.1 melee crit chance."
        },
        {
          "id": "own10582",
          "description": "General Melee: +0.1 melee crit chance."
        },
        {
          "id": "own10594",
          "description": "Amid the Fray: +0.3 melee crit chance; 3% increased melee damage."
        },
        {
          "id": "own13760",
          "description": "Fire Damage over Time: +0.02 fire damage over time multiplier."
        },
        {
          "id": "own13766",
          "description": "Fire Damage over Time: +0.02 fire damage over time multiplier."
        },
        {
          "id": "own13778",
          "description": "Tenacious Embers: +0.05 fire damage over time multiplier."
        },
        {
          "id": "own10741",
          "description": "Two-Hander's Weight: 40% increased ailment build-up."
        },
        {
          "id": "own10669",
          "description": "Blunt Damage: 16% increased ailment build-up."
        },
        {
          "id": "own10663",
          "description": "Blunt Damage: 16% increased ailment build-up."
        },
        {
          "id": "own10657",
          "description": "Broken Carapace: 40% increased ailment build-up."
        },
        {
          "id": "own10813",
          "description": "Carry Weight: +12 carry weight flat."
        },
        {
          "id": "own10819",
          "description": "Carry Weight: 4% increased carry capacity pct."
        },
        {
          "id": "own10801",
          "description": "Porter's Shoulders: 10% increased carry capacity pct."
        },
        {
          "id": "own10795",
          "description": "Carry Weight: 4% increased carry capacity pct."
        },
        {
          "id": "own10825",
          "description": "Carry Weight: +12 carry weight flat."
        },
        {
          "id": "own10789",
          "description": "Traveller's Megingjord: +30 carry weight flat; 2.5% reduced two handed cost."
        }
      ],
      "asc": [
        {
          "id": "cls:jotun_heir:heart",
          "description": "Jotun Heir"
        },
        {
          "id": "cls:jotun_heir:rhythm_s",
          "description": "Measured Slams: 10% reduced slam cost."
        },
        {
          "id": "cls:jotun_heir:rhythm_n",
          "description": "Rhythm of the Giant: +1 slam charge every nth."
        },
        {
          "id": "cls:jotun_heir:second_s",
          "description": "Wide Slams: 10% increased area of effect."
        },
        {
          "id": "cls:jotun_heir:second_n",
          "description": "Second Tremor: +100% slam aftershock chance."
        },
        {
          "id": "cls:jotun_heir:leap_s",
          "description": "Long Leap: +10% alt attack leap distance pct."
        },
        {
          "id": "cls:jotun_heir:leap_n",
          "description": "Giant's Leap: +1 clubs giant leap."
        },
        {
          "id": "cls:jotun_heir:weight_s",
          "description": "Heavy Swing: 10% reduced two handed melee cost."
        },
        {
          "id": "cls:jotun_heir:weight_n",
          "description": "With All the Weight: +1 heavy landing."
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
    "description": "Path of Valheiman 7.0 fork. 40-point fork of Drengr: Runic Sword Lifestealer. The first 40 invested points are exactly 38 unique passive nodes plus Ready Answer and Ground Strike. The equipped two-handed sword is carried early; Heavy Grip enables the shield combination, Ready Answer charges after parry, Ground Strike makes its alternative a slam, Blood for Blood receives the nearby leech foundation, and Breath of Embers grants 5% of physical damage as extra fire without needing an extra mastery before level 40. Three final early points add 0.2% physical leech/regeneration, charged-attack stagger and slam area. After that, the route is rebuilt toward rune shield, sword scaling, trinkets, charged attacks, heavy armour and carry capacity.\n\nA first rune-shield notable cannot fit before 40 without dropping one requested mechanic; the closest useful rune node is added soon after. Invested points are distinct from displayed steps, which can be used to show removal/reconstruction planning; the 40-point statement counts current unique allocations plus masteries, not historical clicks. This remains an indicative path, not a build verified in game. The g2 start is marked unimplemented and its Awakening connection is not established in the dump.",
    "equipment": "At 40 points: use a two-handed sword and a parry-capable shield. Heavy Grip has the x1.5 attack-stamina penalty with an occupied off hand. Ready Answer charges after parry; Ground Strike converts the sword alternative into a slam. Breath of Embers adds extra fire from physical damage, and the selected leech foundation begins sustain. Molten Strike, larger rune-shield branches and sword notables are deferred until the optimisation phase.\n\nLater, restore the full sword, rune-shield, trinket, armour and carry branches following the guide.",
    "ascendancy": "Try the first eligible Halls of Oaths tier when ready for its final boss; choose Jotun Heir at the altar. There is no verified character level for this.\n\nMeasured Slams and Rhythm of the Colossus support charged slams; Wide Slams and Second Tremor then provide area and an actual 100% aftershock chance with charged slams. Strong Back and Shoulders of the Colossus add +25 carry weight and +50% maximum carry capacity. This keeps the carry-boosted stamina economy while replacing the old fortification branch.\n\nColossus Leap's weapon-type restriction matters for a sword: it applies to club alternative attacks, so With All Your Weight is not selected here. Rumble of the Deep would only repeat an existing aftershock; Second Tremor already provides the initial source more reliably. Earn two separate ascendancy points per tier, up to eight.",
    "paths": {
      "format": "pov-path",
      "version": 1,
      "passive": [
        {
          "id": "g2",
          "description": "Suggested Armour start. The 7.0 dump does not establish a visible connection to Awakening; verify it in game."
        },
        {
          "id": "g2_x1",
          "description": "Melee Training: 6% increased melee damage."
        },
        {
          "id": "br2_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "br2_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd2_b_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd2_b_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9373",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9330",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9361",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g3_r_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11455",
          "description": "Parry and Buckler: 5% increased parry bonus pct."
        },
        {
          "id": "own11437",
          "description": "Parry and Buckler: 5% increased parry bonus pct."
        },
        {
          "id": "own11449",
          "description": "Duelist's Rim: 12.5% increased parry bonus pct; 12.5% increased parry bonus pct. Selected mastery: Ready Answer — +1 next attack charge.",
          "mastery": "Ready Answer"
        },
        {
          "id": "own9354",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9337",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11407",
          "description": "Life Leech: +4 health regen flat; 0.2% increased lifesteal pct."
        },
        {
          "id": "own9324",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9353",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10155",
          "description": "Slam Shockwave: 4% increased area of effect."
        },
        {
          "id": "own10161",
          "description": "Slam Shockwave: 4% increased area of effect."
        },
        {
          "id": "own10167",
          "description": "Slam Shockwave: 4% increased area of effect."
        },
        {
          "id": "own10173",
          "description": "Slam Shockwave: 4% increased area of effect."
        },
        {
          "id": "own10185",
          "description": "Old Fighter's Sweep: 15% increased area of effect. Selected mastery: Ground Strike — +1 mastery slam2.",
          "mastery": "Ground Strike"
        },
        {
          "id": "own9417",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_3",
          "description": "Attribute Junction"
        },
        {
          "id": "c2_2_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9423",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_2_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13710",
          "description": "Heavy Grip: +1 heavy grip."
        },
        {
          "id": "own10335",
          "description": "Fire Damage: 6% increased fire damage."
        },
        {
          "id": "own10341",
          "description": "Fire Damage: 6% increased fire damage."
        },
        {
          "id": "own10347",
          "description": "Breath of Embers: 22.5% increased fire damage; Gain 5% of physical damage as extra fire damage."
        },
        {
          "id": "own11413",
          "description": "Life Leech: +4 health regen flat; 0.2% increased lifesteal pct."
        },
        {
          "id": "own11470",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own10179",
          "description": "Slam Shockwave: 4% increased area of effect."
        },
        {
          "id": "g2_x0",
          "description": "Sound armour: +5 armor flat."
        },
        {
          "id": "br1_9",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "br1_8",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd1_a_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd1_a_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd1_b_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sd1_b_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9470",
          "description": "Seidr Confluence: +0.3 crit chance; 10% increased area of effect; 15% increased spell damage; +8 attr might; +8 attr spirit."
        },
        {
          "id": "own9482",
          "description": "Lasting Resolve: 8% increased effect duration pct; 4% increased stagger resist pct."
        },
        {
          "id": "own9488",
          "description": "Lasting Resolve: 20% increased effect duration pct; 10% increased stagger resist pct."
        },
        {
          "id": "own9476",
          "description": "Lasting Resolve: 8% increased effect duration pct; 4% increased stagger resist pct."
        },
        {
          "id": "own9464",
          "description": "Runeforged Aegis: 15% increased armor pct; 12.5% increased shield pct; 10% increased max eitr pct; +8 attr spirit; +8 attr might."
        },
        {
          "id": "own9459",
          "description": "Ironblood: 15% increased health regen tick rate pct; +12.5 armor flat; +15 attr might; +20 max health flat."
        },
        {
          "id": "own9879",
          "description": "General Melee: 8% increased melee damage."
        },
        {
          "id": "own9891",
          "description": "General Melee: 8% increased melee damage."
        },
        {
          "id": "own9897",
          "description": "General Melee: 8% increased melee damage."
        },
        {
          "id": "own9903",
          "description": "Drengr's Swing: 20% increased melee damage; 10% increased area of effect."
        },
        {
          "id": "own9336",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10029",
          "description": "Blocking: 6% increased block power pct."
        },
        {
          "id": "own10035",
          "description": "Blocking: 6% increased block power pct."
        },
        {
          "id": "own10023",
          "description": "Shield After the Blow: 15% increased block power pct; 5% reduced block cost; +5 of health restore. Selected mastery: Shield Charge — +1 dual shield.",
          "mastery": "Shield Charge"
        },
        {
          "id": "own10017",
          "description": "Blocking: 6% increased block power pct; 2% reduced block cost."
        },
        {
          "id": "g3_r_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9418",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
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
          "description": "Critical Strikes: +0.1 crit chance; +6% crit damage pct."
        },
        {
          "id": "own11844",
          "description": "Lot of Battle: +0.3 crit chance; +15% crit damage pct."
        },
        {
          "id": "own11856",
          "description": "Critical Strikes: +0.1 crit chance; +6% crit damage pct."
        },
        {
          "id": "own11401",
          "description": "Life Leech: +4 health regen flat."
        },
        {
          "id": "own11419",
          "description": "Blood for Blood: 1.5% increased lifesteal pct; +30 health regen flat."
        },
        {
          "id": "own9435",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10299",
          "description": "Armour: +6% equipment move penalty reduction pct; 6% increased armor pct."
        },
        {
          "id": "own10317",
          "description": "Armour: 6% increased armor pct."
        },
        {
          "id": "own10305",
          "description": "Armour: +6% equipment move penalty reduction pct."
        },
        {
          "id": "own10311",
          "description": "Lightened Forging: +15% equipment move penalty reduction pct; 60% increased armor pct; 15% increased equipment move penalty reduction pct. Selected mastery: Tempered Guard — +1 of fortification restore.",
          "mastery": "Tempered Guard"
        },
        {
          "id": "own11482",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own11488",
          "description": "Stored Fury: 80% increased ailment build-up; 30% increased charged attack damage."
        },
        {
          "id": "own10651",
          "description": "Blunt Damage: 6% increased blunt damage."
        },
        {
          "id": "own10699",
          "description": "Blunt Damage: 16% increased ailment build-up."
        },
        {
          "id": "own10705",
          "description": "Bone Beneath Iron: 30% increased blunt damage; 80% increased ailment build-up. Selected mastery: Ember of the Maul — Gain 9% of blunt damage as extra fire damage; 45% reduced ailment build-up.",
          "mastery": "Ember of the Maul"
        },
        {
          "id": "own10191",
          "description": "Circle of Broken Earth: 15% increased knockback pct; 10% increased area of effect."
        },
        {
          "id": "sp1_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9956",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_1_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp1_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12230",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12236",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12242",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12248",
          "description": "Scarlet Flourish: 60% increased swords damage; 10% increased ailment damage."
        },
        {
          "id": "c3_1_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11918",
          "description": "Rune Shield: +4 rune shield."
        },
        {
          "id": "own11930",
          "description": "Rune Shield: +4 rune shield."
        },
        {
          "id": "own11936",
          "description": "Rune Shield: +4 rune shield."
        },
        {
          "id": "own11942",
          "description": "Caster's Weave: +10 rune shield; 12.5% increased shield pct."
        },
        {
          "id": "own12098",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12092",
          "description": "Swords: 4% reduced swords cost."
        },
        {
          "id": "own12086",
          "description": "Swords: 4% reduced swords cost."
        },
        {
          "id": "own12056",
          "description": "Swords: 8% increased swords damage; 4% reduced swords cost."
        },
        {
          "id": "own12050",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12062",
          "description": "Swords: +0.1 swords crit chance."
        },
        {
          "id": "own12068",
          "description": "Swords: +0.1 swords crit chance."
        },
        {
          "id": "own12074",
          "description": "Gap in the Mail: +0.3 swords crit chance."
        },
        {
          "id": "own12044",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12080",
          "description": "Loyalty to the Sword: 20% increased swords damage; 10% reduced swords cost."
        },
        {
          "id": "own12104",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12110",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own12116",
          "description": "Iron Song: 20% increased swords damage; 15% increased attack speed pct; +20% swords crit damage pct. Selected mastery: Elemental Edge — 60% increased swords damage.",
          "mastery": "Elemental Edge"
        },
        {
          "id": "own13442",
          "description": "Adrenaline and Trinkets: 8% increased adrenaline gain pct."
        },
        {
          "id": "own13454",
          "description": "Adrenaline and Trinkets: 8% increased adrenaline gain pct."
        },
        {
          "id": "own13460",
          "description": "Shield Riposte: 20% increased adrenaline gain pct."
        },
        {
          "id": "own13472",
          "description": "Adrenaline and Trinkets: 8% increased adrenaline gain pct; 8% increased adrenaline gain pct."
        },
        {
          "id": "own13466",
          "description": "Rising Thrill: 20% increased adrenaline gain pct."
        },
        {
          "id": "own11638",
          "description": "Crossbows: 8% increased crossbows damage."
        },
        {
          "id": "own11644",
          "description": "Crossbows: 8% increased crossbows damage."
        },
        {
          "id": "own11650",
          "description": "Crossbows: 8% increased crossbows damage."
        },
        {
          "id": "own11662",
          "description": "Crossbows: 8% increased crossbows damage."
        },
        {
          "id": "own11674",
          "description": "Siege Crossbow: 10% increased reload speed pct; 20% increased crossbows damage."
        },
        {
          "id": "own9951",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10203",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage; 2% increased attack speed pct."
        },
        {
          "id": "own10209",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own10221",
          "description": "Giant's Grip: 15% increased two handed damage; 5% increased attack speed pct."
        },
        {
          "id": "c2_2_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11770",
          "description": "Parry and Buckler: +3 of health restore."
        },
        {
          "id": "own11782",
          "description": "Parry and Buckler: +7.5 of eitr restore."
        },
        {
          "id": "own11794",
          "description": "Rune of the Counterblow: +18.75 of eitr restore. Selected mastery: Quick riposte — +15% parry recover pct.",
          "mastery": "Quick riposte"
        },
        {
          "id": "sp2_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp2_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_2_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_2_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13529",
          "description": "Steadfast Bulwark: 2% reduced block cost."
        },
        {
          "id": "own13262",
          "description": "Fire Damage: 16% increased ailment build-up."
        },
        {
          "id": "own13322",
          "description": "Fire Damage: 16% increased ailment build-up."
        },
        {
          "id": "own13334",
          "description": "Fire's Bite: 40% increased ailment build-up."
        },
        {
          "id": "own13298",
          "description": "Fire Damage: 6% increased fire damage."
        },
        {
          "id": "own13310",
          "description": "Hand at the Brazier: 15% increased fire damage."
        },
        {
          "id": "own13274",
          "description": "Fire Damage: 6% increased fire damage."
        },
        {
          "id": "own13286",
          "description": "Ashlands Flame: 15% increased fire damage."
        },
        {
          "id": "own12285",
          "description": "Charge: 8% increased area of effect; 8% reduced charged attack cost."
        },
        {
          "id": "own12297",
          "description": "Charge: 8% reduced charged attack cost."
        },
        {
          "id": "own12309",
          "description": "Fist's Release: 10% reduced charged attack cost; +30% charged attack splash damage pct."
        },
        {
          "id": "own12291",
          "description": "Charge: 8% increased area of effect."
        },
        {
          "id": "own12303",
          "description": "Circle of the Heavy Blow: 20% increased area of effect; 80% increased ailment build-up."
        },
        {
          "id": "own9366",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9952",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_3_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp3_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12192",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12198",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12204",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12216",
          "description": "Decisive Swing: 30% increased charged attack damage; +0.6 charged attack crit chance."
        },
        {
          "id": "own12210",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12222",
          "description": "Weighty Anticipation: 80% increased ailment build-up."
        },
        {
          "id": "own10951",
          "description": "Health and Stamina: +0.05 max health flat."
        },
        {
          "id": "own10957",
          "description": "Health and Stamina: +0.05 max health flat."
        },
        {
          "id": "own10963",
          "description": "Health and Stamina: +0.05 max health flat."
        },
        {
          "id": "own10969",
          "description": "Blood of the Long Road: +0.125 max health flat."
        },
        {
          "id": "c2_1_10",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9429",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c2_1_9",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10654",
          "description": "Thorns: +4 thorns."
        },
        {
          "id": "own10672",
          "description": "Thorns: +0.08 thorns."
        },
        {
          "id": "own10666",
          "description": "Thorns: +0.08 thorns."
        },
        {
          "id": "own10660",
          "description": "Thorns on the Cuirass: +10 thorns; +0.0625 thorns. Selected mastery: Thorny Carapace — +1 thorns contact.",
          "mastery": "Thorny Carapace"
        },
        {
          "id": "own9441",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g1_r_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_9",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_8",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_7",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_0_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own13373",
          "description": "Swords: 2% increased attack speed pct; +0.1 swords crit chance."
        },
        {
          "id": "own13385",
          "description": "Swords: 2% increased attack speed pct; +0.1 swords crit chance."
        },
        {
          "id": "own13391",
          "description": "Swords: 2% increased attack speed pct."
        },
        {
          "id": "own13397",
          "description": "Retainer's Hand: 5% increased attack speed pct; 10% reduced swords cost."
        },
        {
          "id": "own13421",
          "description": "Swords: +0.1 swords crit chance."
        },
        {
          "id": "own13415",
          "description": "Jarl's Verdict: +0.3 swords crit chance; +20% swords crit damage pct."
        },
        {
          "id": "own13379",
          "description": "Swords: 8% increased swords damage."
        },
        {
          "id": "own13409",
          "description": "Jagged Wound: 20% increased swords damage; +10% bleeding ailment build-up."
        },
        {
          "id": "own10206",
          "description": "Rage Reserve: 4% increased rage effect pct; +2 rage flat."
        },
        {
          "id": "own10212",
          "description": "Rage Reserve: 4% increased rage effect pct."
        },
        {
          "id": "own10224",
          "description": "Berserker's Wrath: +5 rage flat; 10% increased rage effect pct. Selected mastery: Strikes Kindle Rage — +2 rage gain.",
          "mastery": "Strikes Kindle Rage"
        },
        {
          "id": "own10074",
          "description": "General Melee: 2% increased attack speed pct."
        },
        {
          "id": "own10080",
          "description": "General Melee: 2% increased attack speed pct."
        },
        {
          "id": "own10086",
          "description": "Swift Fray: 5% increased attack speed pct; 40% increased ailment build-up. Selected mastery: Rolling Charge — +1 next attack charge; Performing a dodge roll charges your next attack. Cooldown: 2 s; a perfect dodge ignores it and always charges the attack. The charge is consumed when that attack is performed, even if it misses; spells do not consume it..",
          "mastery": "Rolling Charge"
        },
        {
          "id": "own10813",
          "description": "Carry Weight: +12 carry weight flat."
        },
        {
          "id": "own10819",
          "description": "Carry Weight: 4% increased carry capacity pct."
        },
        {
          "id": "own10801",
          "description": "Porter's Shoulders: 10% increased carry capacity pct."
        },
        {
          "id": "own10807",
          "description": "Carry Weight: +12 carry weight flat."
        },
        {
          "id": "own10777",
          "description": "Stout Straps: +30 carry weight flat."
        },
        {
          "id": "own10825",
          "description": "Carry Weight: +12 carry weight flat."
        },
        {
          "id": "own10789",
          "description": "Traveller's Megingjord: +30 carry weight flat; 2.5% reduced two handed cost."
        },
        {
          "id": "g3_r_3",
          "description": "Attribute Junction"
        },
        {
          "id": "c2_2_10",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11991",
          "description": "Health Leech: +0.2% lifesteal pct."
        },
        {
          "id": "own11997",
          "description": "Health Leech: +0.2% lifesteal pct."
        },
        {
          "id": "own11835",
          "description": "Battle Hunger: +0.5% lifesteal pct."
        },
        {
          "id": "own9370",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9335",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11409",
          "description": "Health and Recovery: +0.2% vs low life lifesteal pct; +4 of health restore."
        },
        {
          "id": "own11415",
          "description": "Health and Recovery: +0.2% vs low life lifesteal pct; +4 of health restore."
        },
        {
          "id": "own11421",
          "description": "Sip of Life: +10 of health restore; +0.5% vs low life lifesteal pct."
        },
        {
          "id": "g2_r_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g2_r_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_1_9",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10552",
          "description": "Hold the Rage: 4% reduced rage loss rate pct."
        },
        {
          "id": "own10558",
          "description": "Hold the Rage: 4% reduced rage loss rate pct."
        },
        {
          "id": "own10564",
          "description": "Held Wrath: 10% reduced rage loss rate pct; +1.25 rage loss delay seconds."
        },
        {
          "id": "own9358",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9614",
          "description": "Critical Damage: 6% increased crit damage pct."
        },
        {
          "id": "own9602",
          "description": "Keen Instinct: 15% increased crit damage pct; +0.3 crit chance."
        },
        {
          "id": "g1_r_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g1_r_2",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11535",
          "description": "Critical Strikes: +0.1 crit chance; +6% crit damage pct."
        },
        {
          "id": "own11541",
          "description": "Critical Strikes: +0.1 crit chance; +6% crit damage pct."
        },
        {
          "id": "own11547",
          "description": "Weakest Link: +0.3 crit chance; +15% crit damage pct."
        },
        {
          "id": "own11559",
          "description": "Critical Strikes: +0.1 crit chance; +6% crit damage pct."
        },
        {
          "id": "own9422",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11852",
          "description": "Additional Strikes: 6% increased strike damage."
        },
        {
          "id": "own11846",
          "description": "Blade's Echo: 15% increased strike damage; +1 extra strikes."
        },
        {
          "id": "own11807",
          "description": "Armour and Rune Shield: 6% increased armor pct; 5% increased shield pct."
        },
        {
          "id": "own11825",
          "description": "Armour and Rune Shield: 6% increased armor pct; 5% increased shield pct."
        },
        {
          "id": "own11831",
          "description": "Armour and Rune Shield: 15% increased armor pct; 12.5% increased shield pct."
        },
        {
          "id": "g1_r_3",
          "description": "Attribute Junction"
        },
        {
          "id": "c2_0_10",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11993",
          "description": "Armour and Rune Shield: 6% increased armor pct; 5% increased shield pct."
        },
        {
          "id": "own11999",
          "description": "Armour and Rune Shield: 6% increased armor pct; 5% increased shield pct."
        },
        {
          "id": "own11837",
          "description": "Forged Inscription: 10% increased armor pct; 12.5% increased shield pct."
        },
        {
          "id": "own11517",
          "description": "Armour and Rune Shield: +4 rune shield."
        },
        {
          "id": "own11529",
          "description": "Armour and Rune Shield: +4 rune shield."
        },
        {
          "id": "own11523",
          "description": "Rune Beneath Steel: 15% increased armor pct; +10 rune shield."
        },
        {
          "id": "own9359",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9334",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own9371",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "sp0_3",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11634",
          "description": "Swords: 16% increased ailment build-up."
        },
        {
          "id": "own11682",
          "description": "Swords: 16% increased ailment build-up."
        },
        {
          "id": "own11688",
          "description": "Blade's Furrow: 40% increased ailment build-up."
        },
        {
          "id": "g1_r_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12485",
          "description": "Recovery Through Defence: 6% increased armor pct."
        },
        {
          "id": "own12497",
          "description": "Recovery Through Defence: 6% increased armor pct."
        },
        {
          "id": "own12503",
          "description": "Recovery Through Defence: 6% increased armor pct."
        },
        {
          "id": "own12533",
          "description": "Old Drengr's Armour: 15% increased armor pct."
        },
        {
          "id": "own12515",
          "description": "Recovery Through Defence: 6% increased armor pct."
        },
        {
          "id": "own12521",
          "description": "Recovery Through Defence: 6% increased armor pct."
        },
        {
          "id": "own12527",
          "description": "Tempered by Scars: 30% increased armor pct."
        },
        {
          "id": "own12488",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12518",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12524",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12530",
          "description": "Giant's Sweep: 15% increased two handed damage; 10% increased area of effect; +15 attr might."
        },
        {
          "id": "own12500",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12506",
          "description": "Two-Handed Melee Weapons: 6% increased two handed damage."
        },
        {
          "id": "own12536",
          "description": "Rumble of Heavy Steel: 15% increased two handed damage; 15% increased area of effect; +15 attr might."
        },
        {
          "id": "g3_r_4",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own11985",
          "description": "Armour Break: 12% increased vs armour broken damage."
        },
        {
          "id": "own11979",
          "description": "Strike Into the Breach: 30% increased vs armour broken damage."
        },
        {
          "id": "g3_r_5",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "g3_r_6",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "c3_3_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own12842",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12848",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12854",
          "description": "Strength Before the Storm: 120% increased ailment build-up."
        },
        {
          "id": "own12860",
          "description": "Charged Attacks: 32% increased ailment build-up."
        },
        {
          "id": "own12866",
          "description": "Held Might: 60% increased charged attack damage."
        },
        {
          "id": "own12872",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12878",
          "description": "Leap Before the Blow: 10% reduced charged attack cost; +1 next attack charge; Jumping charges your next attack. Cooldown: 2 s. The charged attack keeps its weapon type and works with charged-attack effects.."
        },
        {
          "id": "own10302",
          "description": "Health and Armour: +0.05 max health flat; 6% increased armor pct."
        },
        {
          "id": "own10308",
          "description": "Health and Armour: +0.05 max health flat."
        },
        {
          "id": "own10314",
          "description": "Blood Beneath Mail: +0.125 max health flat."
        },
        {
          "id": "own10320",
          "description": "Health and Armour: 6% increased armor pct."
        },
        {
          "id": "own10326",
          "description": "Forged Heart: 15% increased armor pct."
        },
        {
          "id": "own12356",
          "description": "Health and Armour: +0.05 max health flat."
        },
        {
          "id": "own12362",
          "description": "Health and Armour: +0.05 max health flat."
        },
        {
          "id": "own12368",
          "description": "Health and Armour: +0.05 max health flat."
        },
        {
          "id": "own12374",
          "description": "Flesh and Steel: +6 max health flat."
        },
        {
          "id": "c3_2_1",
          "description": "Travel. Choose available attributes for equipment, Strength and survival needs."
        },
        {
          "id": "own10549",
          "description": "Melee Impact: 4% reduced melee cost."
        },
        {
          "id": "own10555",
          "description": "Melee Impact: 4% reduced melee cost."
        },
        {
          "id": "own11397",
          "description": "Vital Force: 8% increased health regen pct; 8% increased damage."
        },
        {
          "id": "own9650",
          "description": "Vital Force: 8% increased health regen pct; 8% increased damage."
        },
        {
          "id": "own9638",
          "description": "Vigorous Heart: 20% increased health regen pct; 20% increased damage."
        },
        {
          "id": "own9616",
          "description": "Health regeneration: 8% increased health regen pct."
        }
      ],
      "asc": [
        {
          "id": "cls:jotun_heir:heart",
          "description": "Jotun Heir"
        },
        {
          "id": "cls:jotun_heir:rhythm_s",
          "description": "Measured Slams: 10% reduced slam cost."
        },
        {
          "id": "cls:jotun_heir:rhythm_n",
          "description": "Rhythm of the Giant: +1 slam charge every nth."
        },
        {
          "id": "cls:jotun_heir:stance_s",
          "description": "Rooted: +10% slam stagger resist pct."
        },
        {
          "id": "cls:jotun_heir:stance_n",
          "description": "Mountain Stance: 30% increased armor pct; +30% slam stagger resist pct; +50% slam knockback taken pct."
        },
        {
          "id": "cls:jotun_heir:second_s",
          "description": "Wide Slams: 10% increased area of effect."
        },
        {
          "id": "cls:jotun_heir:second_n",
          "description": "Second Tremor: +100% slam aftershock chance."
        },
        {
          "id": "cls:jotun_heir:shoulders_s",
          "description": "Strong Back: +25 carry weight flat."
        },
        {
          "id": "cls:jotun_heir:shoulders_n",
          "description": "Giant's Shoulders: 50% increased carry capacity pct."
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
