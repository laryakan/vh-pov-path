#!/usr/bin/env python3
"""Plan a connected passive route through ordered target IDs."""

import argparse
import collections
import html
import json
import re
import sys
from pathlib import Path


TREE = Path(__file__).resolve().parents[1] / "resources" / "tree-data.json"
UNIMPLEMENTED = re.compile(
    r'<div class="pov-tt-head"><span class="pov-badge">Unimplemented</span>',
    re.IGNORECASE,
)


def direct_effect(node):
    lines = re.findall(r'<div class="pov-tt-line">([\s\S]*?)</div>', node[6])
    return " ".join(
        re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", line))).strip()
        for line in lines
    )


def plan_route(data, start, targets, prefer=(), avoid=(), allow_unimplemented=False,
               exclude=(), allow_nodes=()):
    nodes = data["nodes"]
    indexes = {node[0]: i for i, node in enumerate(nodes)}
    if start not in indexes or not re.fullmatch(r"g[0-5]", start):
        raise ValueError(f"Unknown passive start: {start}")
    unknown = [target for target in targets if target not in indexes]
    if unknown:
        raise ValueError(f"Unknown target: {unknown[0]}")
    unknown_allowed = [node_id for node_id in allow_nodes if node_id not in indexes]
    if unknown_allowed:
        raise ValueError(f"Unknown allowed node: {unknown_allowed[0]}")
    excluded_terms = [term.lower() for term in exclude]
    allowed_indexes = {indexes[node_id] for node_id in allow_nodes}

    links = [[] for _ in nodes]
    for link in data["links"]:
        a, b = link[:2]
        links[a].append(b)
        links[b].append(a)

    selected = {indexes[start]}
    result = [indexes[start]]
    for target_id in targets:
        target = indexes[target_id]
        if target in selected:
            continue

        def eligible(index):
            node = nodes[index]
            description = f"{node[5]} {direct_effect(node)}".lower()
            permitted = index in allowed_indexes or index == target or index in selected
            return index in selected or (
                node[4] != -1
                and not node[7] & 2
                and (allow_unimplemented or not UNIMPLEMENTED.search(node[6]))
                and not re.fullmatch(r"g[0-5]", node[0])
                and (node[3] != 3 or index == target)
                and node[3] not in {7, 8}
                and (node[3] != 4 or allow_unimplemented)
                and not node[0].startswith("cls:")
                and (permitted or not any(term in description for term in excluded_terms))
            )

        if not eligible(target):
            raise ValueError(f"Target is unavailable: {target_id}")
        distance = {target: 0}
        queue = collections.deque([target])
        while queue:
            current = queue.popleft()
            if current in selected:
                continue
            for neighbor in links[current]:
                if neighbor not in distance and eligible(neighbor):
                    distance[neighbor] = distance[current] + 1
                    queue.append(neighbor)
        sources = [i for i in selected if i in distance]
        if not sources:
            raise ValueError(f"No route to target: {target_id}")

        closest = min(distance[i] for i in sources)
        cache = {target: (0, [])}

        def best(index):
            if index not in cache:
                choices = []
                for neighbor in links[index]:
                    if distance.get(neighbor) != distance[index] - 1:
                        continue
                    text = direct_effect(nodes[neighbor]).lower()
                    score = sum(term.lower() in text for term in prefer)
                    score -= 2 * sum(term.lower() in text for term in avoid)
                    remaining_score, path = best(neighbor)
                    choices.append((score + remaining_score, [neighbor] + path))
                cache[index] = max(choices, key=lambda x: (x[0], [-n for n in x[1]]))
            return cache[index]

        path = max(
            (best(i) for i in sources if distance[i] == closest),
            key=lambda x: (x[0], [-n for n in x[1]]),
        )[1]
        result.extend(path)
        selected.update(path)
    return [nodes[i][0] for i in result]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--start", default="g2", help="Passive start ID (g0 to g5)")
    parser.add_argument("--prefer", action="append", default=[], metavar="TEXT",
                        help="Prefer effects containing TEXT among equally short routes")
    parser.add_argument("--avoid", action="append", default=[], metavar="TEXT",
                        help="Deprioritize effects containing TEXT among equally short routes")
    parser.add_argument("--exclude", action="append", default=[], metavar="TEXT",
                        help="Reject nodes whose name or direct effect contains TEXT")
    parser.add_argument("--allow-node", action="append", default=[], metavar="ID",
                        help="Allow this node despite --exclude; repeatable")
    parser.add_argument("--allow-unimplemented", action="store_true",
                        help="Allow nodes marked Unimplemented, including jewel sockets")
    parser.add_argument("targets", nargs="+", help="Ordered target IDs")
    args = parser.parse_args()
    try:
        data = json.loads(TREE.read_text(encoding="utf-8"))
        route = plan_route(data, args.start, args.targets, args.prefer, args.avoid,
                           args.allow_unimplemented, args.exclude, args.allow_node)
    except (ValueError, OSError) as exc:
        print(exc, file=sys.stderr)
        return 1
    print(json.dumps({"start": args.start, "nodes": route, "points": len(route) - 1},
                     ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
