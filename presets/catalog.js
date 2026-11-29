const PRESETS = [
  {
    "id": "dreng-jotun-heir",
    "label": "Runic Blood Drengr",
    "description": "Dreng with a two-handed sword, Jotun Heir and heavy armour: use Heavy Grip with a parry-capable shield. Focus on sword damage and criticals, with leech, regeneration, armour and rune shield for survival.\n\nProgression: Heavy Grip at step 32, Ground Strike at 40, Ready Answer at 47, Quick riposte at 54, Stored Fury at 56 and Rolling Charge at 67. Iron Song follows at 85, Jarl's Verdict at 101 and Bone Beneath Iron at 104. Steps count nodes, not character levels or total points. The route uses 294 passive nodes and 6 mastery points, plus 8 separate ascendancy points.\n\nPlay: parry or dodge to charge the next weapon attack; later, Second edge can charge it after an alternative attack hits. Charges do not stack and their sources have cooldowns. Use Ground Strike's slam against groups; a sword slam loses half its slashing damage. Heavy Grip costs x1.5 attack stamina with the other hand occupied; test its shield and slam interactions in game. Life leech comes from physical hits, not bleed; poison and spirit bypass rune shield.\n\nPoVDB: game 6.0.14, extracted 16 November 2026.",
    "equipment": "Early: use your best available weapon; a one-handed sword and a parry-capable shield suit the eventual playstyle. One-handed weapons do not benefit from two-handed bonuses.\n\nStep 21: Giant's Grip rewards a two-handed weapon; try one when you have a suitable weapon and enough stamina.\n\nStep 32: Heavy Grip allows a two-handed sword with a shield, but multiplies attack stamina cost by 1.5 while the other hand is occupied. Test this combination in game. Parry recovery becomes more useful at steps 47–54; sword bonuses improve at steps 76–101.\n\nTwo axes can be a temporary alternative if you have a usable pair. Two separate one-handed weapons require Free Pair, which is not on this route and costs extra points. Dual-wielding does not benefit from two-handed bonuses; check how it affects your ability to parry.\n\nChoose armour that leaves enough stamina to attack, parry and dodge; semi-heavy armour may be more practical than heavy armour. These are node steps, not character levels: there is no verified level for switching equipment.",
    "ascendancy": "Try the first eligible Halls of Oaths tier (Black Forest or Swamp) once your party is ready to defeat its final boss; choose Jotun Heir at the altar. There is no verified character level for this.\n\nFor this route, the first two ascendancy points are especially useful after Ground Strike at passive step 40: Measured Slams reduces slam stamina cost, then Rhythm of the Colossus makes every second slam count as charged. You can ascend earlier if ready; step 40 is a node milestone, not a requirement or a proven optimum.\n\nAscendancy points are separate: earn two per tier, up to eight.",
    "paths": {
      "format": "pov-path",
      "version": 1,
      "passive": [
        {
          "id": "g2",
          "description": "Suggested Armour start. The wiki marks it unimplemented and does not connect it to Awakening; verify in game."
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
          "description": "Travel toward Tempered Defence. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sd2_b_2",
          "description": "Travel toward Tempered Defence. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9681",
          "description": "Armour Effectiveness: 2% increased armour effectiveness."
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
          "id": "own9669",
          "description": "Armour Effectiveness: 2% increased armour effectiveness."
        },
        {
          "id": "own9657",
          "description": "Armour Effectiveness: 2% increased armour effectiveness."
        },
        {
          "id": "own9336",
          "description": "Travel toward Giant's Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9365",
          "description": "Travel toward Giant's Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp2_3",
          "description": "Travel toward Giant's Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9951",
          "description": "Travel toward Giant's Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp2_4",
          "description": "Travel toward Giant's Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Giant's Grip: 15% increased two-handed damage 5% increased two-handed attack speed."
        },
        {
          "id": "own11632",
          "description": "Stamina: 5% increased maximum stamina 4% increased stamina regeneration."
        },
        {
          "id": "own11680",
          "description": "Stamina: 5% increased maximum stamina 4% increased stamina regeneration."
        },
        {
          "id": "own11686",
          "description": "Mountain Endurance: 12.5% increased maximum stamina 10% increased stamina regeneration."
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
          "description": "Shield After the Blow: 15% increased block power 5% reduced block stamina cost +5 health on block."
        },
        {
          "id": "c2_2_6",
          "description": "Travel toward Heavy Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_2_5",
          "description": "Travel toward Heavy Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9435",
          "description": "Travel toward Heavy Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_2_3",
          "description": "Travel toward Heavy Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own13710",
          "description": "Heavy Grip allows a two-handed weapon in one hand. Attacks cost x1.5 stamina while the other hand is occupied; test the sword, shield and Ground Strike together."
        },
        {
          "id": "own9353",
          "description": "Travel toward Old Fighter's Sweep. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "g2_r_1",
          "description": "Travel toward Old Fighter's Sweep. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "g2_r_2",
          "description": "Travel toward Old Fighter's Sweep. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Old Fighter's Sweep: choose Ground Strike in game to replace a compatible heavy melee weapon's alternative attack with a ground slam.",
          "mastery": "Ground Strike"
        },
        {
          "id": "own9373",
          "description": "Travel toward Duelist's Rim. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9330",
          "description": "Travel toward Duelist's Rim. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9361",
          "description": "Travel toward Duelist's Rim. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "g3_r_1",
          "description": "Travel toward Duelist's Rim. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Duelist's Rim: parry bonus, plus an extra buckler-specific bonus. Choose Ready Answer to charge the next attack after a successful parry; cooldown 2 s.",
          "mastery": "Ready Answer"
        },
        {
          "id": "own9354",
          "description": "Travel toward Blood for Blood. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9337",
          "description": "Travel toward Blood for Blood. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Blood for Blood: +1.5% physical attack life leech and +2.25 health regeneration after a recent parry. Leech is gradual and bleed does not leech."
        },
        {
          "id": "own11467",
          "description": "Parry and Buckler: +4% stagger recovery."
        },
        {
          "id": "own11461",
          "description": "Brief Reply: stagger recovery after a recent dodge. Select Quick riposte here to recover 15% of health lost recently after a parry, separately from Ready Answer.",
          "mastery": "Quick riposte"
        },
        {
          "id": "own11482",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own11488",
          "description": "Stored Fury: 30% increased charged attack damage and 80% increased stagger build-up, useful for a charged sword hit or compatible slam."
        },
        {
          "id": "g3_r_2",
          "description": "Travel toward Lot of Battle. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9418",
          "description": "Travel toward Lot of Battle. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "own9360",
          "description": "Travel toward Scarlet Flourish. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9329",
          "description": "Travel toward Scarlet Flourish. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9372",
          "description": "Travel toward Scarlet Flourish. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp1_3",
          "description": "Travel toward Scarlet Flourish. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Swift Fray: melee attack speed and ailment build-up. Choose Rolling Charge to charge your next attack on dodge roll; cooldown 2 s, with perfect-dodge exceptions.",
          "mastery": "Rolling Charge"
        },
        {
          "id": "own9956",
          "description": "Travel toward Scarlet Flourish. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp1_4",
          "description": "Travel toward Scarlet Flourish. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_1_6",
          "description": "Travel toward Scarlet Flourish. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp1_5",
          "description": "Travel toward Scarlet Flourish. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp1_6",
          "description": "Travel toward Scarlet Flourish. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own12230",
          "description": "Travel toward Scarlet Flourish. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Scarlet Flourish: 60% increased sword damage after a recent parry; its bleed damage bonus needs a separate bleed source."
        },
        {
          "id": "c3_1_4",
          "description": "Travel toward Iron Song. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Caster's Weave: +20 rune shield and more shield from body armour. Between Wound and Rune adds shield at a health cost; compare it with retaining health and armour."
        },
        {
          "id": "own12098",
          "description": "Swords: 8% increased sword damage."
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
          "description": "Iron Song: sword damage and critical damage, plus sword attack speed after a recent parry. Elemental conversion is optional and can reduce physical leech."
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
          "id": "own12080",
          "description": "Loyalty to the Sword: 20% increased sword damage 10% reduced sword stamina cost with attacks."
        },
        {
          "id": "c3_1_3",
          "description": "Travel toward Jarl's Verdict. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_1_2",
          "description": "Travel toward Jarl's Verdict. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_1_1",
          "description": "Travel toward Jarl's Verdict. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "g1_r_6",
          "description": "Travel toward Jarl's Verdict. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_0_9",
          "description": "Travel toward Jarl's Verdict. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_0_8",
          "description": "Travel toward Jarl's Verdict. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_0_7",
          "description": "Travel toward Jarl's Verdict. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_0_6",
          "description": "Travel toward Jarl's Verdict. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "own13421",
          "description": "Swords: 12% increased sword critical strike chance."
        },
        {
          "id": "own13415",
          "description": "Jarl's Verdict: 30% increased sword critical strike chance +20% sword critical strike damage."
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
          "description": "Bone Beneath Iron: 30% increased blunt damage and 80% increased armour break build-up after a recent block, useful for a slam."
        },
        {
          "id": "own9366",
          "description": "Travel toward Decisive Swing. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp3_3",
          "description": "Travel toward Decisive Swing. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9952",
          "description": "Travel toward Decisive Swing. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp3_4",
          "description": "Travel toward Decisive Swing. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_3_6",
          "description": "Travel toward Decisive Swing. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp3_5",
          "description": "Travel toward Decisive Swing. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Decisive Swing: 30% increased charged attack damage and 60% increased charged attack critical strike chance. Increased chance scales the weapon's base chance."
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
          "description": "Lightened Forging improves equipment ease and body armour when hit recently. Tempered Guard can grant fortification on block; choose the mastery in game.",
          "mastery": "Tempered Guard"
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
          "id": "sp2_5",
          "description": "Travel toward Blood of the Long Road. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp2_6",
          "description": "Travel toward Blood of the Long Road. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "own9370",
          "description": "Travel toward Rune Beneath Steel. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9335",
          "description": "Travel toward Rune Beneath Steel. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9358",
          "description": "Travel toward Rune Beneath Steel. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "g1_r_1",
          "description": "Travel toward Rune Beneath Steel. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "g1_r_2",
          "description": "Travel toward Rune Beneath Steel. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Rune Beneath Steel: 15% increased armour and +20 rune shield; a flat source makes shield modifiers useful without shield gear."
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
          "description": "Travel toward Warm Vein. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_2_1",
          "description": "Travel toward Warm Vein. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "g2_r_6",
          "description": "Travel toward Warm Vein. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_1_9",
          "description": "Travel toward Warm Vein. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own11120",
          "description": "Health and Recovery: +8 maximum health 6% increased health regeneration."
        },
        {
          "id": "own11119",
          "description": "Health and Recovery: +8 maximum health."
        },
        {
          "id": "own11115",
          "description": "Viking Blood: +20 maximum health."
        },
        {
          "id": "own11116",
          "description": "Health and Recovery: +8 maximum health."
        },
        {
          "id": "own11117",
          "description": "Warm Vein: +0.75 health regeneration. Its mastery is optional; read its conditions in game."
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
          "description": "Vigorous Heart: 15% increased health regeneration and 20% increased damage."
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
          "id": "sp3_6",
          "description": "Travel toward Held Might. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own12228",
          "description": "Travel toward Held Might. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_3_4",
          "description": "Travel toward Held Might. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_3_3",
          "description": "Travel toward Held Might. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_3_2",
          "description": "Travel toward Held Might. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_3_1",
          "description": "Travel toward Held Might. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Leap Before the Blow: 10% reduced charged attack stamina cost Charge your next attack on jump."
        },
        {
          "id": "own12872",
          "description": "Charged Attacks: 12% increased charged attack damage."
        },
        {
          "id": "own12866",
          "description": "Held Might: 60% increased charged attack damage after a recent block, including a successful parry."
        },
        {
          "id": "c2_3_5",
          "description": "Travel toward Draught of Another's Life. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9436",
          "description": "Travel toward Draught of Another's Life. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own12932",
          "description": "Life Leech: +0.2% life leech from physical attack damage."
        },
        {
          "id": "own12927",
          "description": "Life Leech: +0.2% life leech from physical attack damage."
        },
        {
          "id": "own12922",
          "description": "Draught of Another's Life: unconditional physical attack leech, health regeneration and health on kill; leech remains gradual."
        },
        {
          "id": "own11856",
          "description": "Critical strikes: 12% increased critical strike chance +6% critical strike damage."
        },
        {
          "id": "own9430",
          "description": "Travel toward Battle Hunger. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_2_10",
          "description": "Travel toward Battle Hunger. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Battle Hunger: +0.5% physical attack life leech, without a recent-parry condition."
        },
        {
          "id": "own11916",
          "description": "Ballista durability: 10% increased ballista durability."
        },
        {
          "id": "own11928",
          "description": "Ballista durability: 10% increased ballista durability."
        },
        {
          "id": "own11934",
          "description": "Ballista durability: 10% increased ballista durability."
        },
        {
          "id": "own11940",
          "description": "Siege Line: +1 ballista limit 25% increased ballista durability."
        },
        {
          "id": "own12096",
          "description": "Alternate Attacks: 16% increased stagger build-up with alternative attacks."
        },
        {
          "id": "own12102",
          "description": "Alternate Attacks: 16% increased stagger build-up with alternative attacks."
        },
        {
          "id": "own12108",
          "description": "Alternate Attacks: 16% increased stagger build-up with alternative attacks."
        },
        {
          "id": "own12114",
          "description": "Broad Fray: alternative attack speed, area and stagger. Choose Second edge to charge the next attack after an alternative attack hits; cooldown 2 s.",
          "mastery": "Second edge"
        },
        {
          "id": "own12225",
          "description": "Travel toward Sweeping Reply. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own12351",
          "description": "Alternate Attacks: 3% increased alternative attack speed."
        },
        {
          "id": "own12357",
          "description": "Alternate Attacks: 3% increased alternative attack speed."
        },
        {
          "id": "own12363",
          "description": "Alternate Attacks: 3% increased alternative attack speed."
        },
        {
          "id": "own12369",
          "description": "Sweeping Reply: alternative attack speed and area. Avoid Alternate Leads if you want the alternative slam to consume a stored charge."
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
          "id": "c3_2_3",
          "description": "Travel toward Two Steady Hands. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Two Steady Hands: 10% reduced two-handed stamina cost with attacks +15 Strength."
        },
        {
          "id": "own10735",
          "description": "Two-Handed Melee Weapons: 6% increased two-handed damage in melee 4% reduced two-handed stamina cost with attacks."
        },
        {
          "id": "own10759",
          "description": "Drengr's Answer: 30% increased two-handed damage in melee on block recently."
        },
        {
          "id": "own10741",
          "description": "Two-Hander's Weight: 40% increased stagger build-up with two-handed weapons."
        },
        {
          "id": "c2_1_7",
          "description": "Travel toward Blood Beneath Mail. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9441",
          "description": "Travel toward Blood Beneath Mail. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "own10326",
          "description": "Forged Heart: 15% increased armour."
        },
        {
          "id": "own9422",
          "description": "Travel toward Rhythm of the Fray. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "own11858",
          "description": "Additional Strikes: 6% increased strike damage."
        },
        {
          "id": "own9434",
          "description": "Travel toward Rhythm of the Fray. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_0_9",
          "description": "Travel toward Rhythm of the Fray. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own11861",
          "description": "Combat Rhythm: 3% increased attack speed on stagger recently."
        },
        {
          "id": "own11867",
          "description": "Combat Rhythm: 3% increased attack speed on stagger recently."
        },
        {
          "id": "own11873",
          "description": "Rhythm of the Fray: 7.5% increased attack speed on stagger recently 5% increased attack speed."
        },
        {
          "id": "c2_1_9",
          "description": "Travel toward Stone Breath. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "own11511",
          "description": "Stamina Recovery: 4% increased stamina regeneration."
        },
        {
          "id": "own11505",
          "description": "Steady breath: 10% increased stamina regeneration."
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
          "id": "g3_r_6",
          "description": "Travel toward Spark on the Rim. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_2_9",
          "description": "Travel toward Spark on the Rim. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own12839",
          "description": "Glancing blow: +2% glancing blow damage reduction."
        },
        {
          "id": "own12845",
          "description": "Glancing blow: +2% glancing blow damage reduction."
        },
        {
          "id": "own12851",
          "description": "Spark on the Rim: +15% glancing blow damage reduction on parry recently."
        },
        {
          "id": "c2_3_3",
          "description": "Travel toward Precise Interception. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9424",
          "description": "Travel toward Precise Interception. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_3_2",
          "description": "Travel toward Precise Interception. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own11994",
          "description": "Parry: 5% increased parry bonus."
        },
        {
          "id": "own12000",
          "description": "Parry: 5% increased parry bonus."
        },
        {
          "id": "own11838",
          "description": "Precise Interception: 12.5% increased parry bonus."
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
          "id": "own13403",
          "description": "Swords: 2% increased sword attack speed 12% increased sword critical strike chance."
        },
        {
          "id": "own13427",
          "description": "Swords: 2% increased sword attack speed 12% increased sword critical strike chance."
        },
        {
          "id": "own13433",
          "description": "Steel in a Half Turn: 5% increased sword attack speed 30% increased sword critical strike chance."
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
          "id": "g1_r_5",
          "description": "Travel toward Giant's Sweep. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "own12354",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own12360",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own12366",
          "description": "Health and Armour: 3% increased maximum health."
        },
        {
          "id": "own12372",
          "description": "Life Beneath the Helm: 7.5% increased maximum health +1.25 maximum health per point of armour from your equipped helmet."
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
          "id": "own12480",
          "description": "Armour: 6% increased armour."
        },
        {
          "id": "own12492",
          "description": "Armour: +2 armour."
        },
        {
          "id": "own12510",
          "description": "Drengr's Greaves: 30% increased armour when hit recently 10% increased armour from equipped leg armour."
        },
        {
          "id": "own12911",
          "description": "Health and Rune Shield: 3% increased maximum health."
        },
        {
          "id": "own12916",
          "description": "Health and Rune Shield: 3% increased maximum health."
        },
        {
          "id": "own12921",
          "description": "Blood Within the Circle: 7.5% increased maximum health 12.5% increased rune shield."
        },
        {
          "id": "g3_r_5",
          "description": "Travel toward Deer's Stature. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "g3_r_4",
          "description": "Travel toward Deer's Stature. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own11958",
          "description": "Health and Stamina: 3% increased maximum health."
        },
        {
          "id": "own11964",
          "description": "Health and Stamina: 3% increased maximum health."
        },
        {
          "id": "own11970",
          "description": "Deer's Stature: 7.5% increased maximum health."
        },
        {
          "id": "own12270",
          "description": "Glancing blow: +2% glancing blow chance."
        },
        {
          "id": "own12276",
          "description": "Glancing blow: +2% glancing blow chance."
        },
        {
          "id": "own12857",
          "description": "Glancing blow: +2% glancing blow damage reduction."
        },
        {
          "id": "own12863",
          "description": "Yielding Guard: +5% glancing blow damage reduction."
        },
        {
          "id": "c3_1_8",
          "description": "Travel toward Weary Shieldbearer. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_1_7",
          "description": "Travel toward Weary Shieldbearer. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_1_6",
          "description": "Travel toward Weary Shieldbearer. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own13268",
          "description": "Blocking: 2% reduced block stamina cost."
        },
        {
          "id": "own13304",
          "description": "Blocking: 6% increased block power."
        },
        {
          "id": "own13316",
          "description": "Weary Shieldbearer: 30% increased block power at low stamina 10% reduced block stamina cost at low stamina."
        },
        {
          "id": "own13280",
          "description": "Blocking: 6% increased block power."
        },
        {
          "id": "own13292",
          "description": "Guard at the Gate: 22.5% increased block power while standing still 15% increased block power from equipped shield."
        },
        {
          "id": "own13371",
          "description": "Long Road Rations: 6% increased food duration 8% increased food nourishment health."
        },
        {
          "id": "own13383",
          "description": "Health from Food: 6% increased food duration 8% increased food nourishment health."
        },
        {
          "id": "own13419",
          "description": "Health from Food: 8% increased food nourishment health."
        },
        {
          "id": "own13413",
          "description": "Hearty Feast: 20% increased food nourishment health +9.375% elemental resistance while fed 2.5% increased physical damage per 15 points of health from food."
        },
        {
          "id": "own13401",
          "description": "Long Road Rations: 6% increased food duration 8% increased food nourishment health."
        },
        {
          "id": "own13395",
          "description": "Roadside Feast: 20% increased food nourishment stamina 15% increased food duration 12.5% increased stamina regeneration while fed."
        },
        {
          "id": "own13425",
          "description": "Health from Food: 6% increased food duration 8% increased food nourishment health."
        },
        {
          "id": "own13431",
          "description": "Food for a Long Life: 20% increased food nourishment health 15% increased food duration 18.75% increased health regeneration while fed."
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
          "description": "Amid the Fray: melee critical chance and damage scaling with Strength. Rolling Charge is already selected on Swift Fray."
        },
        {
          "id": "c2_3_7",
          "description": "Travel toward Deep Reserves. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9443",
          "description": "Travel toward Deep Reserves. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_3_9",
          "description": "Travel toward Deep Reserves. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own10817",
          "description": "Measured Evasion: 4% reduced cost when evading."
        },
        {
          "id": "own10829",
          "description": "Stamina: 5% increased maximum stamina."
        },
        {
          "id": "own10793",
          "description": "Deep Reserves: 12.5% increased maximum stamina."
        }
      ],
      "asc": [
        {
          "id": "cls:jotun_heir:heart",
          "description": "Jotun Heir: try the first eligible Halls of Oaths when ready to defeat its final boss and choose your class at the altar. The first two points support slams, especially after Ground Strike at passive step 40. Points are separate; readiness depends on gear and skill, not a proven level."
        },
        {
          "id": "cls:jotun_heir:rhythm_s",
          "description": "Measured Slams: 10% reduced slam stamina cost."
        },
        {
          "id": "cls:jotun_heir:rhythm_n",
          "description": "Rhythm of the Colossus: every second slam counts as charged. Verify its interaction with stored charges in game."
        },
        {
          "id": "cls:jotun_heir:second_s",
          "description": "Wide Slams: 10% increased slam area of effect."
        },
        {
          "id": "cls:jotun_heir:second_n",
          "description": "Second Tremor: +100% aftershock chance with charged slams."
        },
        {
          "id": "cls:jotun_heir:stance_s",
          "description": "Rooted: +10% stagger resistance while slamming."
        },
        {
          "id": "cls:jotun_heir:stance_n",
          "description": "Mountain Stance: armour and stagger resistance while slamming, but increased knockback taken."
        },
        {
          "id": "cls:jotun_heir:stoneskin_s",
          "description": "Thick Plate: 30% increased armour from equipped body armour."
        },
        {
          "id": "cls:jotun_heir:stoneskin_n",
          "description": "Stone Skin: x1.5 armour from equipped body armour."
        }
      ],
      "steps": {
        "passive": 0,
        "asc": 0
      },
      "mode": "passive"
    }
  }
];
