const PRESETS = [
  {
    "id": "dreng-jotun-heir",
    "label": "Runic Blood Drengr",
    "description": "Starting point: Dreng, a two-handed sword, Jotun Heir, and heavy or semi-heavy armour. The suggested Armour (g2) starting node is marked unimplemented in the wiki, and its connection to Awakening is not established. The class-to-branch match and the build must be checked in game.\n\nGoal and budget: durable melee damage through armour, health, blocking and well-timed parries, with bleeding and slams as tools against groups. The route plans 299 passive nodes after the starting node, using your stated approximate 300-point cap and leaving one point free. Steps count allocated nodes, not character levels: your level and points from bosses, monoliths and dungeons do not necessarily match the slider. Apply only as many steps as you have points. This is a proposal, not a verified or globally optimal build.\n\nEarly progression: melee damage, stagger and armour effectiveness come first; Giant's Grip, stamina and block follow. Heavy Grip is reached at step 32, then Old Fighter's Sweep at step 40. Choose Ground Strike there in game to turn the heavy weapon's alternative attack into a slam. Shield Wall, Lightened Forging and Iron Circlet reinforce block and armour; Blood of the Long Road adds maximum health. Some attribute-only travel nodes are unavoidable: choose attributes for equipment requirements and your stamina or recovery needs instead of always choosing Strength.\n\nWeapons and stamina: compare a two-handed sword held normally with Heavy Grip and a parry-capable shield or buckler. Heavy Grip lets you hold a two-handed weapon in one hand, but multiplies attack stamina cost by 1.5 while the other hand is occupied; parries also spend stamina. Test in game whether two-handed bonuses and Ground Strike apply as expected with this equipment. When stamina is tight, try an empty off hand, improve food and stamina recovery, or postpone the shield setup.\n\nParry and recovery: Duelist's Rim improves parry and has an additional buckler bonus. Consider its Quick riposte mastery to recover 15% of health lost recently after a parry, or Stunning Answer to stagger nearby enemies. Choose in game and verify its conditions. Blood for Blood grants physical attack life leech and health regeneration after a recent parry; it is supplemental, not the build's only defence. Direct physical hits can leech from several enemies, but healing is paid over time and capped; actual recovery depends on damage dealt after defences.\n\nBleeding is damage over time, not life leech, and bleeding damage does not leech. Slash hits have no base chance to cause it: Fresh Incision supplies chance after a parry, while Scarlet Stream, Crimson Thread's Trace and nearby nodes add chance. Blood Trail Hunt offers Wound Transfer: a primary-attack killing blow transfers 50% of the remaining bleed to one enemy within 6 m. Blood Burst is a different mastery choice: a bleeding enemy's death causes an area hit, not a transfer of bleeding. Test which works for your encounters; choose the mastery in game.\n\nSlams are not a reliable way to start a sword bleed: according to the glossary, after other conversions their slash and pierce damage becomes blunt at 50%, while the other half is lost. Apply bleed with primary slashing hits first. The Earth Remembers can move part of ailments already on enemies hit by slams onto the ground; test its interaction with bleeding and its coverage in game. A direct physical slam can still contribute to life leech. Masteries are not automatically allocated; avoid unfinished options.\n\nMid and late progression: add sword damage and stamina efficiency, more maximum health and armour, then two-handed damage, defensive layers, food and stamina bonuses. Some effects are conditional on parrying, blocking, being hit, being fed or equipped armour; read each step and adapt the order to your actual gear and needs. The route to some bleeding nodes passes through one-handed bonuses: verify whether they work with Heavy Grip, and consider reallocating if they do not. This is a connected heuristic route, not a guarantee of uninterrupted gains or optimal damage.\n\nRage is experimental: by default each point provides 1% more attack damage, up to 30 base rage, but rage does not appear without a source of gain. After 4 seconds without gaining rage or taking damage, it decays by 5 per second. Berserker's Wrath improves maximum rage and effect; its Strikes Kindle Rage mastery offers +2 rage when hit. Do not deliberately take unsafe hits to sustain it, and verify in game whether the gain triggers in your actual fights. Held Wrath reduces loss and extends the delay; without reliable rage gains, these points are candidates to reassign.\n\nJotun Heir: start with Rooted and Mountain Stance, then Thick Plate and Stone Skin for body armour. Broad Slams and Splitting the Earth improve the slam route; Sweeping Slams leads to The Earth Remembers for an experimental ground-ailment interaction. Mountain Stance's armour and stagger benefits apply while slamming and it increases knockback taken. Ascendancy points are separate and limited to eight.",
    "paths": {
      "format": "pov-path",
      "version": 1,
      "passive": [
        {
          "id": "g2",
          "description": "Suggested Armour starting node. The wiki marks it unimplemented and does not connect it to Awakening; verify in game."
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
          "description": "Heavy Grip: hold a two-handed weapon in one hand; attacks cost ×1.5 stamina while the other hand is occupied. Test shield, slam and two-handed interactions in game."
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
          "description": "Old Fighter's Sweep: choose Ground Strike in game to replace a heavy melee weapon's alternative attack with a ground slam."
        },
        {
          "id": "own9360",
          "description": "Travel toward Shield Wall. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9615",
          "description": "Block power: 6% increased block power."
        },
        {
          "id": "own9603",
          "description": "Shield Wall: 15% increased block power +20% stagger resistance."
        },
        {
          "id": "own9609",
          "description": "Attack area: 4% increased attack area of effect."
        },
        {
          "id": "own9597",
          "description": "Rusting Sweep: 40% increased armour break build-up 10% increased attack area of effect."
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
          "id": "own10299",
          "description": "Armour: +6% equipment ease 6% increased armour."
        },
        {
          "id": "own10305",
          "description": "Armour: +6% equipment ease."
        },
        {
          "id": "own10311",
          "description": "Lightened Forging supports heavy armour. Consider Tempered Guard in game for +1 fortification on block."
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
          "description": "Duelist's Rim improves parry, especially with a buckler. Consider Quick riposte for recovery or Stunning Answer for crowd control; choose in game and avoid unfinished options."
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
          "description": "Blood for Blood: +1.5% physical attack life leech and +2.25 health regeneration after a recent parry. Leech heals over time; bleed does not leech."
        },
        {
          "id": "own9366",
          "description": "Travel toward Fresh Incision. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp3_3",
          "description": "Travel toward Fresh Incision. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9952",
          "description": "Travel toward Fresh Incision. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp3_4",
          "description": "Travel toward Fresh Incision. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_3_6",
          "description": "Travel toward Fresh Incision. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "sp3_5",
          "description": "Travel toward Fresh Incision. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Fresh Incision: +30% bleed chance after a recent parry. A slash hit is still required; slam damage does not preserve the slash component."
        },
        {
          "id": "own11506",
          "description": "Bleeding: 8% increased damage against bleeding enemies."
        },
        {
          "id": "own11500",
          "description": "Blood Trail Hunt: increased damage against bleeding enemies. Choose Wound Transfer to transfer half the remaining bleed to one enemy on a primary-attack killing blow, or Blood Burst for a death explosion rather than bleed propagation."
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
          "description": "Sweeping Reply: 7.5% increased alternative attack speed 10% increased alternative attack area of effect."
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
          "description": "Scarlet Flourish: 60% increased sword damage after a recent parry and 10% increased bleed damage with swords. Bleed is not life leech."
        },
        {
          "id": "c3_2_6",
          "description": "Travel toward Scarlet Stream. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own11913",
          "description": "One-Handed Weapons: 2% increased one-handed attack speed."
        },
        {
          "id": "own11925",
          "description": "One-Handed Weapons: 2% increased one-handed attack speed."
        },
        {
          "id": "own11931",
          "description": "One-Handed Weapons: 2% increased one-handed attack speed."
        },
        {
          "id": "own11937",
          "description": "Free Fist: 5% increased one-handed attack speed 10% increased one-handed knockback."
        },
        {
          "id": "own12093",
          "description": "Bleeding: +4% bleed chance."
        },
        {
          "id": "own12087",
          "description": "Bleeding: 8% increased bleed damage."
        },
        {
          "id": "own12081",
          "description": "Bleeding: 8% increased bleed damage."
        },
        {
          "id": "own12051",
          "description": "Bleeding: +4% bleed chance 8% increased bleed damage."
        },
        {
          "id": "own12075",
          "description": "Scarlet Stream: +10% bleed chance and increased bleed damage after a recent parry."
        },
        {
          "id": "own12099",
          "description": "Bleeding: +4% bleed chance."
        },
        {
          "id": "own12105",
          "description": "Bleeding: +4% bleed chance."
        },
        {
          "id": "own12111",
          "description": "Crimson Thread's Trace: +10% bleed chance. Its bleed masteries are alternatives to select in game."
        },
        {
          "id": "c3_1_4",
          "description": "Travel toward Loyalty to the Sword. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Iron Song: sword damage and critical damage, plus attack speed after a recent parry. Elemental conversion is optional and can reduce slash-based bleeding and physical life leech."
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
          "id": "own10206",
          "description": "Rage Reserve: +4% rage effect +2 maximum rage."
        },
        {
          "id": "own10212",
          "description": "Rage Reserve: +4% rage effect."
        },
        {
          "id": "own10224",
          "description": "Berserker's Wrath improves maximum rage and effect. For a rage source, consider Strikes Kindle Rage (+2 rage when hit) in game; do not rely on being hit for survival."
        },
        {
          "id": "own9370",
          "description": "Travel toward Rhythm of the Fray. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9335",
          "description": "Travel toward Rhythm of the Fray. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9358",
          "description": "Travel toward Rhythm of the Fray. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "g1_r_1",
          "description": "Travel toward Rhythm of the Fray. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "g1_r_2",
          "description": "Travel toward Rhythm of the Fray. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Travel toward Fighter’s Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_2_1",
          "description": "Travel toward Fighter’s Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "g2_r_6",
          "description": "Travel toward Held Wrath. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_1_9",
          "description": "Travel toward Held Wrath. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Held Wrath slows rage loss and extends its delay. Its value depends on having a reliable source of rage."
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
          "id": "c3_2_7",
          "description": "Travel toward Spark on the Rim. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_2_8",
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
          "id": "c2_3_5",
          "description": "Travel toward Precise Interception. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9436",
          "description": "Travel toward Precise Interception. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "sp3_6",
          "description": "Travel toward Life Beneath the Helm. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own12228",
          "description": "Travel toward Life Beneath the Helm. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "g3_r_6",
          "description": "Travel toward Drengr's Greaves. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_3_1",
          "description": "Travel toward Drengr's Greaves. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "id": "c2_1_5",
          "description": "Travel toward Shieldbearer's Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own9440",
          "description": "Travel toward Shieldbearer's Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c2_1_3",
          "description": "Travel toward Shieldbearer's Grip. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own11864",
          "description": "Blocking: 6% increased block power."
        },
        {
          "id": "own11870",
          "description": "Blocking: 6% increased block power."
        },
        {
          "id": "own11876",
          "description": "Shieldbearer's Grip: 15% increased block power."
        },
        {
          "id": "c3_3_4",
          "description": "Travel toward Hearty Feast. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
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
          "description": "Hearty Feast supports health, elemental resistance and physical damage while fed; check food and conditional effects in game."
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
          "id": "c3_0_7",
          "description": "Travel toward Horn Before the Road. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "c3_0_8",
          "description": "Travel toward Horn Before the Road. Where attributes are selectable, choose for equipment requirements and your stamina or recovery needs."
        },
        {
          "id": "own12653",
          "description": "Meads: 6% increased consumed mead effect."
        },
        {
          "id": "own12763",
          "description": "Meads: 6% increased consumed mead effect."
        },
        {
          "id": "own12769",
          "description": "Meads: 6% increased consumed mead effect."
        },
        {
          "id": "own12775",
          "description": "Meads: 6% increased consumed mead effect."
        },
        {
          "id": "own12781",
          "description": "Horn Before the Road: 15% increased consumed mead effect 20% increased consumed mead duration 12.5% increased stamina regeneration while a mead effect is active."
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
        },
        {
          "id": "own10003",
          "description": "Stamina: 5% increased maximum stamina 4% increased stamina regeneration."
        },
        {
          "id": "own9997",
          "description": "Stamina: 5% increased maximum stamina 4% increased stamina regeneration."
        },
        {
          "id": "own9991",
          "description": "Elk's Heart: 12.5% increased maximum stamina 10% increased stamina regeneration."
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
        }
      ],
      "asc": [
        {
          "id": "cls:jotun_heir:heart",
          "description": "Jotun Heir starting node. Ascendancy points are separate from passive points."
        },
        {
          "id": "cls:jotun_heir:stance_s",
          "description": "Rooted: gain stagger resistance while slamming."
        },
        {
          "id": "cls:jotun_heir:stance_n",
          "description": "Mountain Stance: gain armour and stagger resistance while slamming, but take increased knockback."
        },
        {
          "id": "cls:jotun_heir:stoneskin_s",
          "description": "Thick Plate: increase armour from equipped body armour."
        },
        {
          "id": "cls:jotun_heir:stoneskin_n",
          "description": "Stone Skin: multiply armour from equipped body armour by 1.5."
        },
        {
          "id": "cls:jotun_heir:crack_s",
          "description": "Broad Slams: increase slam area of effect."
        },
        {
          "id": "cls:jotun_heir:crack_n",
          "description": "Splitting the Earth: slams leave a fissure that the next slam can spread along."
        },
        {
          "id": "cls:jotun_heir:memory_s",
          "description": "Sweeping Slams: further increase slam area of effect."
        },
        {
          "id": "cls:jotun_heir:memory_n",
          "description": "The Earth Remembers: slams move part of remaining ailments from enemies hit onto the ground. Test bleeding interaction and coverage in game."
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
