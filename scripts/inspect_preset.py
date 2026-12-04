#!/usr/bin/env python3
"""Inspect a local preset and calculate paths within its planned passive nodes."""

import argparse
import collections
import json
import re
import sys
from pathlib import Path

from plan_route import UNIMPLEMENTED, direct_effect


ROOT = Path(__file__).resolve().parents[1]


def load_catalog(path):
    source = path.read_text(encoding="utf-8")
    match = re.fullmatch(r"\s*const\s+PRESETS\s*=\s*(\[.*\])\s*;\s*", source, re.S)
    if not match:
        raise ValueError("Catalog is not a PRESETS array of JSON data")
    return json.loads(match.group(1))


def inspect_path(entries, kind, nodes, indexes, adjacency):
    if not isinstance(entries, list) or not entries:
        raise ValueError(f"{kind}: missing node list")
    seen = set()
    details = []
    asc_prefix = None
    for step, entry in enumerate(entries):
        if not isinstance(entry, dict) or not isinstance(entry.get("id"), str):
            raise ValueError(f"{kind}: invalid entry at step {step}")
        node_id = entry["id"]
        index = indexes.get(node_id)
        if index is None:
            raise ValueError(f"{kind}: unknown node {node_id}")
        if index in seen:
            raise ValueError(f"{kind}: duplicate node {node_id}")
        node = nodes[index]
        if node[7] & 2:
            raise ValueError(f"{kind}: hidden node {node_id}")
        if kind == "asc":
            if step == 0:
                match = re.fullmatch(r"cls:([^:]+):(.+)", node_id)
                asc_prefix = f"cls:{match.group(1)}:" if match and node[3] == 8 else None
                valid = asc_prefix is not None
            else:
                valid = asc_prefix is not None and node_id.startswith(asc_prefix)
        else:
            valid = bool(re.fullmatch(r"g[0-5]", node_id)) if step == 0 else (
                node[4] != -1 and not node_id.startswith("cls:") and
                not re.fullmatch(r"g[0-5]", node_id)
            )
        if not valid:
            raise ValueError(f"{kind}: wrong tree or start at {node_id}")
        if step and not adjacency[index].intersection(seen):
            raise ValueError(f"{kind}: node {node_id} is not connected to an earlier step")
        mastery = entry.get("mastery")
        if "mastery" in entry and (kind != "passive" or step == 0 or not isinstance(mastery, str)):
            raise ValueError(f"{kind}: invalid mastery at {node_id}")
        seen.add(index)
        details.append({
            "step": step,
            "id": node_id,
            "name": node[5],
            "effect": direct_effect(node),
            "mastery": mastery,
            "unimplemented": bool(UNIMPLEMENTED.search(node[6])),
        })
    if kind == "asc" and len(entries) > 9:
        raise ValueError("asc: more than eight ascendancy points")
    return details


def shortest_planned_path(entries, target, at, indexes, adjacency, nodes):
    if at < 0 or at >= len(entries):
        raise ValueError("Selected step is outside the passive route")
    allowed = {indexes[entry["id"]] for entry in entries}
    target_index = indexes.get(target)
    if target_index not in allowed:
        raise ValueError(f"Target is not in the planned passive route: {target}")
    sources = [indexes[entry["id"]] for entry in entries[:at + 1]]
    previous = {index: None for index in sources}
    queue = collections.deque(sources)
    while queue and target_index not in previous:
        current = queue.popleft()
        for neighbor in sorted(adjacency[current]):
            if neighbor in allowed and neighbor not in previous:
                previous[neighbor] = current
                queue.append(neighbor)
    if target_index not in previous:
        raise ValueError(f"No planned path to {target}")
    path = []
    current = target_index
    while previous[current] is not None:
        path.append(nodes[current][0])
        current = previous[current]
    return {"target": target, "from": nodes[current][0], "additional_nodes": len(path),
            "path": list(reversed(path))}


def redundant_paths(entries, indexes, adjacency, nodes):
    planned = {indexes[entry["id"]] for entry in entries}
    start = indexes[entries[0]["id"]]
    result = []
    for step, entry in enumerate(entries[1:], 1):
        index = indexes[entry["id"]]
        if nodes[index][5] != "Path":
            continue
        remaining = planned - {index}
        seen = {start}
        queue = collections.deque([start])
        while queue:
            for neighbor in adjacency[queue.popleft()] & remaining:
                if neighbor not in seen:
                    seen.add(neighbor)
                    queue.append(neighbor)
        if seen != remaining:
            continue
        earlier = set()
        first_broken = None
        for later_step, item in enumerate(entries):
            current = indexes[item["id"]]
            if current == index:
                continue
            if earlier and not adjacency[current] & earlier:
                first_broken = {"step": later_step, "id": item["id"]}
                break
            earlier.add(current)
        result.append({"id": entry["id"], "step": step, "first_broken_step": first_broken})
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("preset", help="Preset ID in presets/catalog.js")
    parser.add_argument("--details", action="store_true", help="Include each step and its direct effects")
    parser.add_argument("--target", action="append", default=[], metavar="ID",
                        help="Find a shortest path to this planned passive node; repeatable")
    parser.add_argument("--redundant", action="store_true",
                        help="Find individually removable Path nodes in the completed passive graph")
    parser.add_argument("--at", type=int, default=0, metavar="STEP",
                        help="Use passive nodes through this step as BFS sources (default: 0)")
    args = parser.parse_args()
    try:
        data = json.loads((ROOT / "resources/tree-data.json").read_text(encoding="utf-8"))
        presets = load_catalog(ROOT / "presets/catalog.js")
        matches = [preset for preset in presets if preset.get("id") == args.preset]
        if len(matches) != 1:
            raise ValueError(f"Preset ID not found or duplicated: {args.preset}")
        paths = matches[0]["paths"]
        if paths.get("format") != "pov-path" or paths.get("version") != 1:
            raise ValueError("Unsupported path format")
        if paths.get("mode") not in ("passive", "asc"):
            raise ValueError("Invalid selected tree")
        nodes = data["nodes"]
        indexes = {node[0]: i for i, node in enumerate(nodes)}
        adjacency = [set() for _ in nodes]
        for a, b, *_ in data["links"]:
            adjacency[a].add(b)
            adjacency[b].add(a)
        result = {"preset": args.preset}
        for kind in ("passive", "asc"):
            entries = paths.get(kind)
            details = inspect_path(entries, kind, nodes, indexes, adjacency)
            step = paths.get("steps", {}).get(kind)
            if type(step) is not int or not 0 <= step < len(entries):
                raise ValueError(f"{kind}: invalid cursor")
            summary = {
                "nodes_excluding_start": len(entries) - 1,
                "masteries": sum(item["mastery"] is not None for item in details),
                "estimated_points": len(entries) - 1 + sum(item["mastery"] is not None for item in details),
                "cursor": step,
                "unimplemented": [item["id"] for item in details if item["unimplemented"]],
            }
            if args.details:
                summary["steps"] = details
            result[kind] = summary
        if args.target:
            result["shortest_paths"] = [
                shortest_planned_path(paths["passive"], target, args.at, indexes, adjacency, nodes)
                for target in args.target
            ]
        if args.redundant:
            result["redundant_paths"] = redundant_paths(paths["passive"], indexes, adjacency, nodes)
    except (ValueError, KeyError, TypeError, IndexError, OSError) as exc:
        print(exc, file=sys.stderr)
        return 1
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
