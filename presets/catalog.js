const PRESETS = [
  {
    "id": "dreng-jotun-heir",
    "label": "Runic Blood Drengr",
    "description": "Starting point: Dreng, a two-handed sword, Heavy Grip and a parry-capable shield or buckler, heavy or semi-heavy armour, and Jotun Heir. The suggested Armour (g2) start is marked unimplemented in the wiki and has no established connection to Awakening; verify the class-to-start mapping in game. This proposal uses PoVDB's game 6.0.14 data extracted 16 November 2026, not a tested or guaranteed build.\n\nGoal: effective melee damage throughout progression, prioritising sword hits, criticals, parry counters, health regeneration and physical life leech, with a rune shield and armour as extra layers. Use a charged slam as a situational area tool against groups, not as the only attack. The connected route contains 299 passive points after the start and leaves one of the approximate 300-point budget free, plus eight separate ascendancy points. Steps count allocated nodes, not player levels. Adapt to available points and gear; shortest connections between selected targets are a heuristic, not a proven global optimum.\n\nEarly: Hammerfall and Giant-Toppler improve melee and stagger; Giant's Grip at step 21 adds two-handed damage and speed. Mountain Endurance and Shield After the Blow help stamina and blocking. Heavy Grip arrives at 32: with the other hand occupied, attack stamina cost is multiplied by 1.5. Try a buckler or other parry-capable shield, but test in game that two-handed bonuses and Ground Strike still apply with this setup. Heavy Grip can be postponed if stamina or equipment is inadequate.\n\nGround Strike at 40 replaces a compatible heavy weapon's alternative attack with a ground slam. The game code for 6.0.15 treats that slam as an alternative attack; test the complete Heavy Grip combination in game. Sword slashing and piercing damage is folded into blunt at 50% after other conversions and the remainder is lost, so compare the slam with ordinary sword hits, especially against bosses. Slams are not strikes and do not normally initiate sword bleed. Elemental damage remains and direct physical damage can leech; bleed is damage over time, not life leech.\n\nAt 58, select Ready Answer on Duelist's Rim: a successful parry charges the next weapon attack, without a shield requirement on the mastery. A charge grants 25% increased damage, added to other increases, and is spent on the next eligible attack even if it misses. It can normally be spent by Ground Strike's alternative slam. On Brief Reply at 65, select Quick riposte as a separate mastery to recover 15% of health lost recently on parry. At Broad Fray select Second edge to charge the next attack after an alternative hit. Avoid Alternate Leads if the slam should consume the charge; Choose the Spend is an optional later choice that reserves stored charges for alternative attacks, so ordinary sword hits cannot use them. Check mastery choices and cooldowns in game.\n\nRecovery: Blood for Blood at 63 grants physical attack leech and health regeneration after a recent parry. Warm Vein adds flat regeneration; Vigorous Heart and Hearth and Hound enhance regeneration, with a fed condition on part of the latter. Draught of Another's Life and Battle Hunger add leech without the parry condition. Leech depends on actual physical hit damage after defenses, pays out gradually and is capped; it is support rather than a substitute for health, armour and stamina.\n\nRune Beneath Steel at 96 and Caster's Weave at 105 provide flat rune shield. Shield starts at zero by default without tree, gear or food. It absorbs damage remaining after defenses but spirit and poison bypass it; it recharges after a delay. Between Wound and Rune is an optional mastery that converts some maximum health to shield: weigh the loss of health against poison and spirit exposure. Avoid redirecting health regeneration to shield if relying on it for life sustain.\n\nDamage progression: Scarlet Flourish and Iron Song reward recent parries; Decisive Swing at 125, Held Might and Stored Fury strengthen charged attacks. Critical chance increases scale base chance rather than adding percentage points; Iron Song and Jarl's Verdict also add critical damage. Later sword, two-handed, armour, food, stamina, block and health nodes reinforce the route. Bleed bonuses encountered on the way are incidental, not a required propagation strategy. Conditional bonuses, intermediate attribute nodes and resource costs mean continuous efficiency is not guaranteed.\n\nJotun Heir: Measured Slams leads to Rhythm of the Colossus (every second slam counts as charged), then Wide Slams and Second Tremor (+100% aftershock chance with charged slams). Rooted and Mountain Stance lead to Thick Plate and Stone Skin for body armour. Mountain Stance works while slamming and increases knockback taken. Verify how the automatic charged slam interacts with a stored charge; ascendancy points are earned separately.",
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
          "description": "Old Fighter's Sweep: choose Ground Strike in game to replace a compatible heavy melee weapon's alternative attack with a ground slam."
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
          "description": "Lightened Forging improves equipment ease and body armour when hit recently. Tempered Guard can grant fortification on block; choose the mastery in game."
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
          "description": "Duelist's Rim: parry bonus, plus an extra buckler-specific bonus. Choose Ready Answer to charge the next attack after a successful parry; cooldown 2 s."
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
          "description": "Brief Reply: stagger recovery after a recent dodge. Select Quick riposte here to recover 15% of health lost recently after a parry, separately from Ready Answer."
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
          "description": "Bone Beneath Iron: 30% increased blunt damage on block recently 80% increased armour break build-up on block recently."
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
          "id": "own9360",
          "description": "Travel toward Vigorous Heart. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9329",
          "description": "Travel toward Vigorous Heart. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9372",
          "description": "Travel toward Vigorous Heart. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp1_3",
          "description": "Travel toward Vigorous Heart. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9370",
          "description": "Travel toward Vigorous Heart. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9335",
          "description": "Travel toward Vigorous Heart. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9358",
          "description": "Travel toward Vigorous Heart. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "own9956",
          "description": "Travel toward Caster's Weave. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp1_4",
          "description": "Travel toward Caster's Weave. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_1_6",
          "description": "Travel toward Caster's Weave. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_1_5",
          "description": "Travel toward Caster's Weave. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9440",
          "description": "Travel toward Caster's Weave. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own11924",
          "description": "Rune shield: +8 rune shield."
        },
        {
          "id": "own11954",
          "description": "Rune shield: +8 rune shield."
        },
        {
          "id": "own11948",
          "description": "Rune shield: +8 rune shield."
        },
        {
          "id": "own11942",
          "description": "Caster's Weave: +20 rune shield and more shield from body armour. Between Wound and Rune adds shield at a health cost; compare it with retaining health and armour."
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
          "id": "own11482",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own11488",
          "description": "Stored Fury: charged attack damage and stagger build-up; useful for a charged sword hit or compatible slam."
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
          "id": "c2_2_7",
          "description": "Travel toward Battle Hunger. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9442",
          "description": "Travel toward Battle Hunger. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_2_9",
          "description": "Travel toward Battle Hunger. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Broad Fray: alternative attack speed, area and stagger. Choose Second edge to charge the next attack after an alternative attack hits; cooldown 2 s."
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
          "id": "own9446",
          "description": "Travel toward Retainer's Hand. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_0_7",
          "description": "Travel toward Retainer's Hand. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_0_6",
          "description": "Travel toward Retainer's Hand. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp0_5",
          "description": "Travel toward Retainer's Hand. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp0_6",
          "description": "Travel toward Retainer's Hand. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own12227",
          "description": "Travel toward Retainer's Hand. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_0_6",
          "description": "Travel toward Retainer's Hand. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "own13415",
          "description": "Jarl's Verdict: 30% increased sword critical strike chance +20% sword critical strike damage."
        },
        {
          "id": "own12050",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "own12044",
          "description": "Swords: 8% increased sword damage."
        },
        {
          "id": "g1_r_4",
          "description": "Travel toward Giant's Sweep. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "own12282",
          "description": "Passing Blow: +5% glancing blow chance."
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
          "id": "own12593",
          "description": "Rest and Vigour: 6% increased Rested duration."
        },
        {
          "id": "own12587",
          "description": "Rest and Vigour: 6% increased Rested duration."
        },
        {
          "id": "own12581",
          "description": "Evening by the Fireplace: 15% increased Rested duration 17.5% increased stamina regeneration while rested."
        },
        {
          "id": "own13377",
          "description": "Strength from the Meal: 5% increased stamina regeneration while fed."
        },
        {
          "id": "own13407",
          "description": "Bread for the Road: 12.5% increased stamina regeneration while fed 0.5% increased attack speed per 30 points of stamina from food."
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
          "description": "Amid the Fray: melee critical chance and damage scaling with Strength. Rolling Charge is an optional additional source after a dodge."
        },
        {
          "id": "own12860",
          "description": "Charged Attacks: 32% increased stagger build-up with charged attacks."
        },
        {
          "id": "own12854",
          "description": "Strength Before the Storm: charged attack stagger after a recent primary hit. Choose the Spend optionally reserves stored charges for alternative attacks, not primary hits."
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
          "description": "Jotun Heir starting node. Ascendancy points are separate from passive points."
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
