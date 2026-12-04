"use strict";

function nodeBonus(node) {
  var total = 0;
  var lines = node[6].match(/<div class="pov-tt-line">[\s\S]*?<\/div>/g) || [];
  for (var i = 0; i < lines.length; i++) {
    var text = lines[i].replace(/<[^>]*>/g, " ");
    var numbers = text.match(/[+\-−]?\d+(?:\.\d+)?/g) || [];
    for (var j = 0; j < numbers.length; j++) {
      if (numbers[j][0] !== "-" && numbers[j][0] !== "−") total += Number(numbers[j]);
    }
  }
  return total;
}

function findRoute(nodes, links, allocated, target, kind, strategy, pointLimit, retained, newPointLimit, detourLimit) {
  var selected = Object.create(null);
  for (var i = 0; i < allocated.length; i++) selected[allocated[i]] = true;
  var alreadyPlanned = Object.create(null);
  for (i = 0; i < (retained || []).length; i++) alreadyPlanned[retained[i]] = true;
  if (newPointLimit === undefined) newPointLimit = pointLimit;
  if (detourLimit === undefined) detourLimit = 3;
  function eligible(index) {
    var node = nodes[index];
    if (selected[index]) return true;
    if (!node || (node[7] & 2)) return false;
    if (kind.indexOf("asc:") === 0) return node[0].indexOf(`cls:${kind.slice(4)}:`) === 0;
    return node[4] !== -1 && node[0] !== "root" && !/^g[0-5]$/.test(node[0]);
  }
  if (!eligible(target) || selected[target]) return null;

  var distance = Object.create(null), queue = [target];
  distance[target] = 0;
  for (var q = 0; q < queue.length; q++) {
    var current = queue[q];
    if (selected[current]) continue;
    for (var j = 0; j < links[current].length; j++) {
      var neighbor = links[current][j];
      if (eligible(neighbor) && distance[neighbor] === undefined) {
        distance[neighbor] = distance[current] + 1;
        queue.push(neighbor);
      }
    }
  }
  var shortest = Infinity;
  for (i = 0; i < allocated.length; i++) {
    if (distance[allocated[i]] !== undefined) shortest = Math.min(shortest, distance[allocated[i]]);
  }
  if (!isFinite(shortest) || shortest > pointLimit) return null;

  var maxLength, best = null, bestScore = -1, path = [], visited = Object.create(null);
  var shortestLength = shortest;
  var stopAtFirst = true;
  function visit(index, score, newPoints) {
    if (newPoints > newPointLimit) return;
    if (path.length + distance[index] > maxLength) return;
    if (index === target) {
      if (score > bestScore || (score === bestScore && (!best || path.length < best.length))) {
        best = path.slice();
        bestScore = score;
      }
      return;
    }
    for (var k = 0; k < links[index].length; k++) {
      var next = links[index][k];
      if (selected[next] || visited[next] || !eligible(next) || distance[next] === undefined) continue;
      visited[next] = true;
      path.push(next);
      visit(next, score + (stopAtFirst ? 0 : nodeBonus(nodes[next])),
        newPoints + (alreadyPlanned[next] ? 0 : 1));
      path.pop();
      delete visited[next];
      if (stopAtFirst && best) return;
    }
  }
  function search() {
    for (var k = 0; k < allocated.length; k++) {
      if (distance[allocated[k]] === undefined || distance[allocated[k]] > maxLength) continue;
      visit(allocated[k], 0, 0);
      if (stopAtFirst && best) break;
    }
  }
  for (maxLength = shortest; maxLength <= pointLimit && !best; maxLength++) search();
  if (!best) return null;
  if (strategy === "beneficial") {
    maxLength = Math.min(pointLimit, shortestLength + detourLimit);
    best = null;
    bestScore = -1;
    stopAtFirst = false;
    search();
  }
  return best;
}

function partitionPlan(plan, links) {
  if (!plan.length) return { connected: [], disconnected: [] };
  var connected = [plan[0]];
  var pending = plan.slice(1);
  var seen = Object.create(null);
  seen[plan[0].index] = true;
  while (pending.length) {
    var remaining = [];
    for (var i = 0; i < pending.length; i++) {
      var item = pending[i], reachable = false;
      for (var j = 0; j < links[item.index].length; j++) {
        if (seen[links[item.index][j]]) { reachable = true; break; }
      }
      if (reachable) {
        connected.push(item);
        seen[item.index] = true;
      } else {
        remaining.push(item);
      }
    }
    if (remaining.length === pending.length) break;
    pending = remaining;
  }
  return { connected: connected, disconnected: pending };
}
