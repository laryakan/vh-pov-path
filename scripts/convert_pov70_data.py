#!/usr/bin/env python3
"""Normalize embedded Path of Valheiman 7.0 tree data for the local planner."""

import argparse
import html
import json
import re
import shutil
import math
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SIZE_INDEX = {"Small": 0, "Travel": 1, "Notable": 2, "Keystone": 3,
              "Socket": 4, "Mastery": 5, "Starter": 6, "Portal": 7,
              "Root": 8, "Start": 8}
BRANCHES = [
    {"name": "Core", "color": "#f5d999"},
    {"name": "Eitr", "color": "#ad80f2"},
    {"name": "Flesh", "color": "#d9ad52"},
    {"name": "Steel", "color": "#82a6de"},
    {"name": "War", "color": "#e85945"},
    {"name": "Wind", "color": "#57ccc7"},
    {"name": "Toil", "color": "#cc6e9c"},
]
BRANCH_INDEX = {item["name"]: index for index, item in enumerate(BRANCHES)}
STAT_LABELS = {
    "DamagePct": "damage",
    "AilmentDamagePct": "ailment damage",
    "AilmentBuildPct": "ailment build-up",
    "GainAsExtra": "damage as extra",
    "AreaPct": "area of effect",
    "RangePct": "range",
    "CostPct": "cost",
    "ShieldFlat": "rune shield",
    "HealthFlat": "maximum health",
    "HealthRegen": "health regeneration",
    "LifeLeechPct": "life leech from physical attack damage",
    "AftershockChance": "aftershock chance",
    "ChargeNextAttack": "next attack charge",
    "Staggering": "stagger build-up",
}


def legacy_options(path):
    data = json.loads(path.read_text(encoding="utf-8"))
    result = {}
    for node in data["nodes"]:
        names = re.findall(r'<div class="pov-tt-opt"><b>(.*?)</b>', node[6])
        if names:
            result[node[0]] = [html.unescape(name) for name in names]
    return result


def camel_words(value):
    value = re.sub(r"([a-z0-9])([A-Z])", r"\1 \2", value)
    return value.replace("_", " ").lower()


def subject_name(mod):
    subjects = mod.get("subjects") or []
    subject = mod.get("subject")
    if subjects:
        return " ".join(camel_words(str(value)) for value in subjects)
    return camel_words(str(subject)) if subject else ""


def format_mod(mod):
    stat = mod.get("stat", "Modifier")
    value = mod.get("value", 0)
    subjects = mod.get("subjects") or []
    subject = camel_words(str(mod.get("subject", "")))
    label = STAT_LABELS.get(stat, camel_words(stat))
    qualifier = []
    if mod.get("kind") == "cond":
        if mod.get("cond"):
            qualifier.append("after " + camel_words(str(mod["cond"])))
        elif mod.get("after"):
            qualifier.append("recently after " + camel_words(str(mod["after"])))
    if stat == "GainAsExtra":
        if len(subjects) >= 2:
            return f"Gain {value * 100:g}% of {camel_words(str(subjects[0]))} damage as extra {camel_words(str(subjects[1]))} damage"
        return f"Gain {value * 100:g}% of physical damage as extra {subject or 'elemental'} damage"
    if stat == "Conversion" and len(subjects) >= 2:
        return f"{value * 100:g}% {camel_words(str(subjects[0]))} damage converted to {camel_words(str(subjects[1]))}"
    if stat == "CostPct":
        amount = abs(value) * 100
        return f"{amount:g}% {'reduced' if value < 0 else 'increased'} {subject + ' ' if subject else ''}cost"
    if stat.endswith("Pct") or stat in {"AftershockChance"}:
        amount = abs(value) * 100
        direction = "reduced" if value < 0 else "increased"
        if mod.get("form") == "flat" or stat.endswith("Chance") or stat == "AftershockChance":
            sign = "+" if value >= 0 else "−"
            return f"{sign}{amount:g}% {subject + ' ' if subject else ''}{label}"
        return f"{amount:g}% {direction} {subject + ' ' if subject and label == 'damage' else ''}{label}"
    sign = "+" if value >= 0 else "−"
    return f"{sign}{abs(value):g} {subject + ' ' if subject and subject not in label else ''}{label}"


def direct_html(node):
    lines = []
    for mod in node.get("mods") or []:
        lines.append(f'<div class="pov-tt-line">{html.escape(format_mod(mod))}</div>')
    if node.get("extra"):
        lines.append(f'<div class="pov-tt-extra">{html.escape(str(node["extra"]))}</div>')
    return "".join(lines)


def node_html(node, legacy_names):
    result = direct_html(node)
    options = node.get("options") or []
    if options:
        old_names = legacy_names.get(node["id"], [])
        result += '<div class="pov-tt-head">Mastery options</div>'
        for index, option in enumerate(options):
            name = old_names[index] if index < len(old_names) else option.get("name", "Mastery")
            if re.fullmatch(r"◇\s*Свободный вариант\s*(\d+)", str(name)):
                name = "Free choice " + re.fullmatch(
                    r"◇\s*Свободный вариант\s*(\d+)", str(name)).group(1)
            result += f'<div class="pov-tt-opt"><b>{html.escape(str(name))}</b>'
            effects = [format_mod(mod) for mod in option.get("mods") or []]
            if option.get("extra"):
                effects.append(str(option["extra"]))
            if effects:
                result += ": " + "; ".join(html.escape(effect) for effect in effects)
            result += "</div>"
    return result


def icon_name(reference):
    if reference == "armor":
        return "v2.icon.armour.png"
    if reference == "tree:dodge":
        return "v2.icon.dodge.png"
    if not reference or ":" not in reference:
        return reference
    prefix, name = reference.split(":", 1)
    family = {"v2": "icon", "v2m": "mastery"}.get(prefix, prefix)
    return f"v2.{family}.{name}.png" if family in {"icon", "mastery"} else None


def copy_icons(nodes, classes, resources_dir, target):
    references = set()
    for node in nodes:
        if node.get("icon"):
            references.add(node["icon"])
    target.mkdir(parents=True, exist_ok=True)
    copied = 0
    missing = set()
    for reference in references:
        destination = icon_name(reference)
        if not destination:
            missing.add(reference)
            continue
        if reference == "armor":
            resource = "PassiveTree.v2.icon.armour.png"
            name = "armour"
            prefix = "v2"
        elif reference == "tree:dodge":
            resource = "PassiveTree.v2.icon.dodge.png"
            name = "dodge"
            prefix = "v2"
        elif ":" not in reference:
            missing.add(reference)
            continue
        else:
            prefix, name = reference.split(":", 1)
            resource = f"PassiveTree.v2.{'icon' if prefix == 'v2' else 'mastery'}.{name}.png"
        source = resources_dir / resource
        if not source.exists():
            source = resources_dir / f"PassiveTree.v2.halo.{name}.png"
        if reference == "v2:food" and not source.exists():
            source = resources_dir / "PassiveTree.v2.crafthalo.nutrition.png"
        if source.exists():
            shutil.copyfile(source, target / destination)
            copied += 1
        else:
            missing.add(reference)
    for item in classes:
        reference = str(item.get("art", ""))
        if ":" in reference:
            reference = reference.split(":", 1)[1]
        filename = f"v2.icon.classart.{reference}-512.png"
        source = resources_dir / f"PassiveTree.classart.{reference}-512.png"
        if not reference or not source.exists():
            source = resources_dir / f"PassiveTree.classart.{reference}.png"
        if source.exists():
            shutil.copyfile(source, target / filename)
            copied += 1
        else:
            missing.add(f"classart:{reference}")
    return copied, sorted(missing)


def class_nodes(classes):
    all_nodes = []
    all_links = []
    class_meta = []
    english_names = {
        "jotun_heir": "Jotun Heir",
        "asc-berserker": "Berserker",
        "asc-mead-reaver": "Mead Jarl",
        "asc-forge-master": "Steelskaldr",
        "asc-gatesguard": "Gatesguard",
        "asc-marksman-draft": "Dusk Marksman",
        "asc-venom-keeper": "Serpent Keeper",
        "asc-storm-lord": "Storm Lord",
        "asc-gladiator-concept": "Arena Spearman",
        "asc-phantom": "Phantom",
        "asc-ballista-master": "Siege Master",
        "asc-link-warden": "Fatebinder",
        "asc-elementalist": "Element Weaver",
        "asc-seeress": "Seeress",
        "asc-soulkeeper": "Soulkeeper",
        "asc_raven": "Raven's Shadow",
    }
    radius = 5300.0
    # Place ascendancy rings in equal 360 / 16-degree slots. 22.5 degrees
    # provides one uniform layout and prevents two classes from colliding.
    screen_angles = {
        "jotun_heir": 135,
        "asc-berserker": 157.5,
        "asc-mead-reaver": 180,
        "asc-link-warden": 202.5,
        "asc-soulkeeper": 225,
        "asc-forge-master": 247.5,
        "asc-storm-lord": 270,
        "asc-elementalist": 292.5,
        "asc-seeress": 315,
        "asc-venom-keeper": 337.5,
        "asc_raven": 0,
        "asc-marksman-draft": 22.5,
        "asc-gladiator-concept": 45,
        "asc-phantom": 67.5,
        "asc-ballista-master": 90,
        "asc-gatesguard": 112.5,
    }
    for class_index, item in enumerate(classes):
        art_reference = str(item.get("art", item["id"]))
        if ":" in art_reference:
            art_reference = art_reference.split(":", 1)[1]
        prefix = f"cls:{item['id']}:"
        local = {}
        angle = math.radians(-screen_angles.get(item["id"], class_index * 360 / len(classes)))
        cx = radius * math.cos(angle)
        cy = radius * math.sin(angle)
        for node in item.get("nodes", []):
            node_id = prefix + node["id"]
            local[node["id"]] = node_id
            html_value = node_html(node, {})
            all_nodes.append([
                node_id, float(node["x"]) + cx, -float(node["y"]) + cy,
                8 if node.get("role") == "start" else 0 if node.get("type") == "Small" else 2,
                -1, str(node.get("name", node["id"])), html_value, 0,
                icon_name(node.get("icon")) or "", 0 if node.get("type") == "Small" else 2,
            ])
        for link in item.get("links", []):
            if link["a"] in local and link["b"] in local:
                all_links.append([local[link["a"]], local[link["b"]]])
        class_meta.append({
            "id": item["id"], "name": english_names.get(item["id"], item["name"]),
            "startId": next((node["id"] for node in item.get("nodes", [])
                             if node.get("role") == "start"), "heart"),
            "access": item.get("access", "common"),
            "status": "maintenance" if item["id"] == "asc-soulkeeper"
            else item.get("status", ""),
            "x": cx, "y": cy, "r": 500.0,
            "art": f"../../assets/icons/v2.icon.classart.{art_reference}-512.png",
            "href": "",
        })
    return all_nodes, all_links, class_meta


def localization(resources):
    translations = {}
    path = resources / "PassiveTree.loc.english.txt"
    if not path.exists():
        return translations
    for line in path.read_text(encoding="utf-8").splitlines():
        if not line or line.startswith("#") or "\t" not in line:
            continue
        source, translated = line.split("\t", 1)
        if translated:
            translations[source] = translated.replace("\\n", "\n")
    return translations


def translate_classes(classes, strings):
    for item in classes:
        class_id = item["id"]
        item["name"] = strings.get(f"@class.{class_id}.name", item["name"])
        for node in item.get("nodes", []):
            node["name"] = strings.get(f"@class.{class_id}.{node['id']}", node["name"])
            extra_key = f"@class.{class_id}.{node['id']}.extra"
            node["extra"] = strings.get(extra_key, "")
            node["prompt"] = ""
            for option in node.get("options") or []:
                option["name"] = strings.get(option["name"], option["name"])


def translate_tree(tree, strings):
    for node in tree["nodes"]:
        node["name"] = strings.get(f"@{node['id']}", node["name"])
        for option in node.get("options") or []:
            option["name"] = strings.get(f"@opt.{option.get('id', '')}",
                                        strings.get(option["name"], option["name"]))
            extra_key = f"@opt.{option.get('id', '')}.extra"
            if extra_key in strings:
                option["extra"] = strings[extra_key]


def normalize(tree, classes, legacy_names):
    nodes = []
    for node in tree["nodes"]:
        icon = icon_name(node.get("icon"))
        display_name = "Jewel socket" if node.get("size") == "Socket" \
            else str(node.get("name", node["id"]))
        nodes.append([
            node["id"], float(node["x"]), float(node["y"]),
            SIZE_INDEX[node.get("size", "Small")], BRANCH_INDEX.get(node.get("branch"), 0),
            display_name, node_html(node, legacy_names), 0,
            icon or "", 5 if node.get("size") == "Socket" else
            3 if node.get("size") == "Notable" else
            3 if node.get("size") == "Keystone" else 0,
        ])
    asc_nodes, asc_links, class_meta = class_nodes(classes)
    nodes.extend(asc_nodes)
    indexes = {node[0]: index for index, node in enumerate(nodes)}
    links = []
    for source, target in tree["links"]:
        if source not in indexes or target not in indexes:
            continue
        entry = [indexes[source], indexes[target]]
        curve = tree.get("linkCurve", {}).get(f"{source}|{target}") or \
            tree.get("linkCurve", {}).get(f"{target}|{source}")
        if curve:
            entry.extend(curve)
        links.append(entry)
    for source, target in asc_links:
        links.append([indexes[source], indexes[target]])
    return {
        "nodes": nodes,
        "links": links,
        "sizes": [
            {"name": "Passive", "d": 30},
            {"name": "Travel passive", "d": 30},
            {"name": "Notable", "d": 43.84},
            {"name": "Keystone", "d": 58},
            {"name": "Jewel socket", "d": 50},
            {"name": "Mastery", "d": 50},
            {"name": "Starting passive", "d": 43.84},
            {"name": "Portal", "d": 76},
            {"name": "Root", "d": 64},
        ],
        "branches": BRANCHES,
        "ui": {
            "search": "Search nodes (name or stat text)",
            "matches": "{count} matches",
            "reset": "Reset",
            "hint": "Drag to pan, scroll or pinch to zoom. Click nodes to build a path.",
        },
        "iconBase": "../../assets/icons/",
        "frames": ["keystone", "notable", "mastery-notable", "normal", "mastery", "socket"],
        "classes": class_meta,
        "meta": {
            "minimumVersion": tree.get("min"),
            "generated": tree.get("generated"),
            "revision": tree.get("revision"),
            "rawNodeCount": len(tree["nodes"]),
            "ascendancyClasses": len(classes),
        },
    }


def assert_english_ascendancies(nodes):
    cyrillic = []
    for node in nodes:
        if node[0].startswith("cls:") and re.search(r"[А-Яа-я]", node[5] + " " + node[6]):
            cyrillic.append(node[0])
    if cyrillic:
        raise ValueError("Ascendancy translation failed for: " + ", ".join(cyrillic[:10]))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--tree", type=Path, required=True)
    parser.add_argument("--classes", type=Path, required=True)
    parser.add_argument("--resources", type=Path, required=True)
    parser.add_argument("--legacy", type=Path, default=ROOT / "resources/tree-data.json")
    parser.add_argument("--output", type=Path, default=ROOT / "resources/tree-data.json")
    parser.add_argument("--icons", type=Path, default=ROOT / "resources/assets/icons")
    args = parser.parse_args()
    tree = json.loads(args.tree.read_text(encoding="utf-8"))
    classes = json.loads(args.classes.read_text(encoding="utf-8"))["classes"]
    strings = localization(args.resources)
    translate_classes(classes, strings)
    translate_tree(tree, strings)
    legacy = legacy_options(args.legacy) if args.legacy.exists() else {}
    normalized = normalize(tree, classes, legacy)
    assert_english_ascendancies(normalized["nodes"])
    args.output.write_text(json.dumps(normalized, ensure_ascii=False, separators=(",", ":")) + "\n",
                           encoding="utf-8")
    copied, missing = copy_icons(tree["nodes"] + [node for item in classes for node in item.get("nodes", [])],
                                 classes, args.resources, args.icons)
    print(f"Wrote {len(normalized['nodes'])} nodes and {len(normalized['links'])} links; "
          f"copied {copied} icons; {len(missing)} icon references unavailable")
    if missing:
        print("Unavailable icon references: " + ", ".join(missing))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
