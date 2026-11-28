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

function findRoute(nodes, links, allocated, target, kind, strategy, pointLimit) {
  var selected = Object.create(null);
  for (var i = 0; i < allocated.length; i++) selected[allocated[i]] = true;
  function eligible(index) {
    var node = nodes[index];
    if (selected[index]) return true;
    if (!node || (node[7] & 2) || /class="pov-badge">Unimplemented<\/span>/i.test(node[6])) return false;
    if (kind === "asc") return node[0].indexOf("cls:jotun_heir:") === 0;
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

  var maxLength = Math.min(pointLimit, shortest + (strategy === "beneficial" ? 3 : 0));
  var best = null, bestScore = -1, path = [], visited = Object.create(null);
  function visit(index, score) {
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
      visit(next, score + (strategy === "beneficial" ? nodeBonus(nodes[next]) : 0));
      path.pop();
      delete visited[next];
      if (strategy === "shortest" && best) return;
    }
  }
  for (i = 0; i < allocated.length; i++) {
    if (distance[allocated[i]] === undefined || distance[allocated[i]] > maxLength) continue;
    visit(allocated[i], 0);
    if (strategy === "shortest" && best) break;
  }
  return best;
}

function canRemoveNode(plan, links, index) {
  var seen = Object.create(null);
  for (var i = 0; i < plan.length; i++) {
    var node = plan[i].index;
    if (node === index) continue;
    if (!i) {
      seen[node] = true;
      continue;
    }
    var connected = false;
    for (var j = 0; j < links[node].length; j++) {
      if (seen[links[node][j]]) { connected = true; break; }
    }
    if (!connected) return false;
    seen[node] = true;
  }
  return true;
}
