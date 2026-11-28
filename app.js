"use strict";

const DATA_URL = "https://povdb.wiki/en/passives/tree-data.json";
const passiveTargets = [
  ["own11421", "Sip of Life : vie à l'élimination et vol de vie contre les ennemis à faible vie."],
  ["own10185", "Old Fighter's Sweep : choisissez la maîtrise Ground Strike en jeu pour obtenir un slam à l'épée à deux mains."],
  ["own10221", "Giant's Grip : dégâts et vitesse avec une arme à deux mains."],
  ["own11835", "Battle Hunger : vol de vie sur les dégâts physiques d'attaque, sans condition de vie basse."],
  ["own12080", "Loyalty to the Sword : dégâts d'épée et réduction du coût en endurance."],
  ["own10729", "Two Steady Hands : force et réduction du coût en endurance des attaques à deux mains."]
];
const ascendancyTargets = [
  ["cls:jotun_heir:crack_s", "Commencez par élargir vos slams."],
  ["cls:jotun_heir:crack_n", "La fissure aide à toucher les groupes avec des slams successifs."],
  ["cls:jotun_heir:rhythm_s", "Réduisez le coût en endurance de vos slams."],
  ["cls:jotun_heir:rhythm_n", "Un slam sur deux compte comme chargé."],
  ["cls:jotun_heir:second_s", "Augmentez encore la zone de vos slams."],
  ["cls:jotun_heir:second_n", "Les slams chargés gagnent 100 % de chance d'aftershock."],
  ["cls:jotun_heir:stance_s", "Résistez mieux au stagger pendant les slams."],
  ["cls:jotun_heir:stance_n", "Gagnez de l'armure et de la résistance au stagger pendant les slams, au prix d'un recul accru."]
];

const $ = id => document.getElementById(id);
const canvas = $("tree");
const viewport = $("viewport");
const ctx = canvas.getContext("2d");
let data, adjacency, byId, plans, visible, mode = "passive";
let steps = { passive: 0, asc: 0 };
let camera = { x: 0, y: 0, scale: 1 };
let drag = null;
let hover = null;
const images = new Map();
let redrawPending = false;

function image(url) {
  if (!images.has(url)) {
    const img = new Image();
    images.set(url, img);
    img.onload = () => {
      if (!redrawPending) {
        redrawPending = true;
        requestAnimationFrame(() => { redrawPending = false; draw(); });
      }
    };
    img.src = url;
  }
  const img = images.get(url);
  return img.complete && img.naturalWidth ? img : null;
}

function asset(path) {
  return new URL(path, "https://povdb.wiki/en/passives/tree/").href;
}

function prepare(raw) {
  if (!Array.isArray(raw.nodes) || !Array.isArray(raw.links) || !Array.isArray(raw.sizes)) {
    throw new Error("format de données inconnu");
  }
  data = raw;
  byId = new Map(data.nodes.map((node, index) => [node[0], index]));
  adjacency = data.nodes.map(() => []);
  for (const link of data.links) {
    const [a, b] = link;
    if (!adjacency[a] || !adjacency[b]) throw new Error("liaison invalide");
    adjacency[a].push(b);
    adjacency[b].push(a);
  }
  const indexOf = id => {
    const index = byId.get(id);
    if (index === undefined) throw new Error(`nœud introuvable : ${id}`);
    return index;
  };
  const start = indexOf("g2");
  const ascStart = indexOf("cls:jotun_heir:heart");
  const passive = [{ index: start, description: "Départ indicatif côté Armour. Vérifiez ce point de départ dans votre jeu : le wiki le marque comme non implémenté." }];
  const allocated = new Set([start]);

  for (const [id, description] of passiveTargets) {
    const target = indexOf(id);
    const queue = [...allocated];
    const parent = new Map(queue.map(index => [index, null]));
    for (let cursor = 0; cursor < queue.length && !parent.has(target); cursor++) {
      for (const neighbor of adjacency[queue[cursor]]) {
        const node = data.nodes[neighbor];
        const unimplemented = (node[7] & 2) || /class="pov-badge">Unimplemented<\/span>/i.test(node[6]);
        if (!parent.has(neighbor) && node[4] !== -1 && !unimplemented) {
          parent.set(neighbor, queue[cursor]);
          queue.push(neighbor);
        }
      }
    }
    if (!parent.has(target)) throw new Error(`aucun chemin vers ${id}`);
    const path = [];
    for (let node = target; parent.get(node) !== null; node = parent.get(node)) path.push(node);
    path.reverse().forEach(index => {
      allocated.add(index);
      const choice = data.nodes[index][5] === "Path" ? " Pour les attributs, privilégiez Strength, sous réserve des exigences de votre équipement." : "";
      passive.push({ index, description: index === target ? description : `Avancez vers ${data.nodes[target][5]}.${choice} Survolez ce nœud pour voir ses effets et ses éventuelles options.` });
    });
  }

  const asc = [{ index: ascStart, description: "Départ de Jotun Heir. Les points d'ascendance sont distincts des points passifs." }];
  const ascAllocated = new Set([ascStart]);
  for (const [id, description] of ascendancyTargets) {
    const index = indexOf(id);
    if (!adjacency[index].some(neighbor => ascAllocated.has(neighbor))) {
      throw new Error(`ascendance non connectée : ${id}`);
    }
    asc.push({ index, description });
    ascAllocated.add(index);
  }
  plans = { passive, asc };
}

function deserializePaths(payload, nodes, links, getIndex) {
  if (!payload || payload.format !== "pov-path" || payload.version !== 1) {
    throw new Error("format ou version JSON non reconnu");
  }
  if (payload.mode !== "passive" && payload.mode !== "asc") {
    throw new Error("arbre sélectionné invalide");
  }
  var result = { plans: {}, steps: {}, mode: payload.mode };
  var kinds = ["passive", "asc"];
  for (var k = 0; k < kinds.length; k++) {
    var kind = kinds[k];
    var entries = payload[kind];
    if (!Array.isArray(entries) || !entries.length || entries.length > nodes.length ||
        (kind === "asc" && entries.length > 9)) {
      throw new Error("liste de nœuds invalide : " + kind);
    }
    if (!payload.steps || typeof payload.steps[kind] !== "number" ||
        Math.floor(payload.steps[kind]) !== payload.steps[kind] ||
        payload.steps[kind] < 0 || payload.steps[kind] >= entries.length) {
      throw new Error("étape invalide : " + kind);
    }
    var seen = Object.create(null);
    var plan = [];
    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i];
      if (!entry || typeof entry.id !== "string" ||
          (entry.description !== undefined && typeof entry.description !== "string")) {
        throw new Error("nœud invalide : " + kind + ", étape " + i);
      }
      var index = getIndex(entry.id);
      if (index === undefined || !nodes[index]) throw new Error("nœud inconnu : " + entry.id);
      if (seen[entry.id]) throw new Error("nœud répété : " + entry.id);
      if (kind === "asc" ? entry.id.indexOf("cls:jotun_heir:") !== 0 : nodes[index][4] === -1) {
        throw new Error("nœud dans le mauvais arbre : " + entry.id);
      }
      if (i === 0) {
        if (kind === "asc" ? entry.id !== "cls:jotun_heir:heart" : !/^g[0-5]$/.test(entry.id)) {
          throw new Error("départ invalide : " + entry.id);
        }
      } else {
        var connected = false;
        for (var j = 0; j < links[index].length; j++) {
          if (seen[nodes[links[index][j]][0]]) { connected = true; break; }
        }
        if (!connected) throw new Error("nœud non connecté aux étapes précédentes : " + entry.id);
      }
      seen[entry.id] = true;
      plan.push({ index: index, description: entry.description === undefined ? "Parcours importé : survolez le nœud pour voir ses effets." : entry.description });
    }
    result.plans[kind] = plan;
    result.steps[kind] = payload.steps[kind];
  }
  return result;
}

function exportPaths() {
  const entries = kind => plans[kind].map(item => ({
    id: data.nodes[item.index][0],
    description: item.description
  }));
  const payload = {
    format: "pov-path",
    version: 1,
    passive: entries("passive"),
    asc: entries("asc"),
    steps: { ...steps },
    mode
  };
  const blob = new Blob([JSON.stringify(payload, null, 2) + "\n"], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "parcours-pov.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $("file-status").textContent = "Export JSON demandé.";
}

async function importPaths(file) {
  try {
    const payload = JSON.parse(await file.text());
    const imported = deserializePaths(payload, data.nodes, adjacency, id => byId.get(id));
    plans = imported.plans;
    steps = imported.steps;
    setMode(imported.mode);
    $("file-status").textContent = "Parcours et étapes importés.";
  } catch (error) {
    $("file-status").textContent = `Import impossible : ${error.message}. Le parcours affiché n'a pas été modifié.`;
  }
}

function setMode(nextMode) {
  mode = nextMode;
  $("passive-tab").classList.toggle("selected", mode === "passive");
  $("asc-tab").classList.toggle("selected", mode === "asc");
  $("passive-tab").setAttribute("aria-pressed", String(mode === "passive"));
  $("asc-tab").setAttribute("aria-pressed", String(mode === "asc"));
  $("tree-label").textContent = mode === "passive" ? "ARBRE PASSIF" : "ASCENDANCE · JOTUN HEIR";
  visible = new Set(data.nodes.map((node, index) => {
    if (mode === "asc") return node[0].startsWith("cls:jotun_heir:") ? index : -1;
    return index;
  }).filter(index => index !== -1));
  hover = null;
  $("tooltip").hidden = true;
  fit(mode === "passive");
  update();
}

function update() {
  const plan = plans[mode];
  const step = steps[mode];
  const item = plan[step];
  $("step").max = plan.length - 1;
  $("step").value = step;
  $("step-count").textContent = `${step} / ${plan.length - 1}`;
  $("step-title").textContent = step === 0 ? "Point de départ" : data.nodes[item.index][5];
  $("step-description").textContent = item.description;
  $("previous").disabled = step === 0;
  $("next").disabled = step === plan.length - 1;
  draw();
}

function fit(allTree = false) {
  const nodes = allTree ? [...visible].map(index => data.nodes[index]) : plans[mode].map(item => data.nodes[item.index]);
  const xs = nodes.map(node => node[1]);
  const ys = nodes.map(node => -node[2]);
  if (allTree) {
    for (const ring of data.classes || []) {
      if (mode === "asc" && ring.name !== "Jotun Heir") continue;
      xs.push(ring.x - ring.r, ring.x + ring.r);
      ys.push(-ring.y - ring.r, -ring.y + ring.r + 150);
    }
  }
  const minX = Math.min(...xs) - 120, maxX = Math.max(...xs) + 120;
  const minY = Math.min(...ys) - 120, maxY = Math.max(...ys) + 120;
  camera.scale = Math.min(viewport.clientWidth / (maxX - minX), viewport.clientHeight / (maxY - minY), 1.5);
  camera.x = viewport.clientWidth / 2 - (minX + maxX) / 2 * camera.scale;
  camera.y = viewport.clientHeight / 2 - (minY + maxY) / 2 * camera.scale;
}

function draw() {
  if (!plans) return;
  const width = viewport.clientWidth, height = viewport.clientHeight;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.translate(camera.x, camera.y);
  ctx.scale(camera.scale, camera.scale);
  const plan = plans[mode];
  const all = new Set(plan.map(item => item.index));
  const done = new Set(plan.slice(0, steps[mode] + 1).map(item => item.index));
  for (const ring of data.classes || []) {
    if (mode === "asc" && ring.name !== "Jotun Heir") continue;
    ctx.save();
    ctx.beginPath();
    ctx.arc(ring.x, -ring.y, ring.r, 0, Math.PI * 2);
    ctx.fillStyle = "#1a1a1b";
    ctx.fill();
    const art = ring.art && image(asset(ring.art));
    if (art) {
      ctx.save();
      ctx.clip();
        ctx.globalAlpha = .42;
      ctx.drawImage(art, ring.x - ring.r, -ring.y - ring.r, ring.r * 2, ring.r * 2);
      ctx.restore();
    }
    ctx.strokeStyle = "#6b5b40";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = "#bba578";
    ctx.textAlign = "center";
    ctx.font = `bold ${12 / camera.scale}px sans-serif`;
    ctx.fillText(ring.name, ring.x, -ring.y + ring.r + 45);
    ctx.restore();
  }
  for (const link of data.links) {
    const [a, b, cx, cy] = link;
    if (!visible.has(a) || !visible.has(b)) continue;
    const na = data.nodes[a], nb = data.nodes[b];
    const highlighted = done.has(a) && done.has(b);
    ctx.strokeStyle = highlighted ? "#d8af69" : all.has(a) && all.has(b) ? "#88613f" : "#46494a";
    ctx.lineWidth = Math.max(5, (highlighted ? 2.5 : 1.2) / camera.scale);
    ctx.beginPath();
    ctx.moveTo(na[1], -na[2]);
    if (cx !== undefined && cy !== undefined) ctx.quadraticCurveTo((na[1] + nb[1]) / 2 + cx, -(na[2] + nb[2]) / 2 - cy, nb[1], -nb[2]);
    else ctx.lineTo(nb[1], -nb[2]);
    ctx.stroke();
  }
  for (const index of visible) {
    const node = data.nodes[index];
    const radius = Math.max(data.sizes[node[3]].d / 2, 1.6 / camera.scale);
    const screenX = node[1] * camera.scale + camera.x;
    const screenY = -node[2] * camera.scale + camera.y;
    if (screenX < -80 || screenY < -80 || screenX > width + 80 || screenY > height + 80) continue;
    ctx.beginPath();
    ctx.arc(node[1], -node[2], radius, 0, Math.PI * 2);
    ctx.fillStyle = done.has(index) ? "#edc475" : all.has(index) ? "#986b41" : (data.branches[node[4]]?.color || "#777");
    ctx.globalAlpha = 1;
    ctx.fill();
    ctx.globalAlpha = 1;
    if (radius * camera.scale >= 9 && node[8]) {
      const icon = image(asset(data.iconBase + node[8]));
      if (icon) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(node[1], -node[2], radius * .96, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(icon, node[1] - radius, -node[2] - radius, radius * 2, radius * 2);
        ctx.restore();
      }
      const frameName = data.frames[node[9]];
      if (frameName) {
        const frame = image(asset(`${data.iconBase}frame/${frameName}-${done.has(index) ? "allocated" : "locked"}.webp`));
        if (frame) {
          const r = radius / .82;
          ctx.drawImage(frame, node[1] - r, -node[2] - r, r * 2, r * 2);
        }
      }
    }
    if (all.has(index) && node[3] === 2 && camera.scale > .35) {
      ctx.font = `${Math.max(14, 11 / camera.scale)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillStyle = done.has(index) ? "#ffe0a0" : "#c5b19a";
      ctx.fillText(node[5], node[1], -node[2] + radius + 20 / camera.scale);
    }
    if (index === plan[steps[mode]].index) {
      ctx.beginPath();
      ctx.arc(node[1], -node[2], radius + 6 / camera.scale, 0, Math.PI * 2);
      ctx.strokeStyle = "#fff1bd";
      ctx.lineWidth = 2 / camera.scale;
      ctx.stroke();
    }
  }
}

function nodeAt(x, y) {
  const worldX = (x - camera.x) / camera.scale;
  const worldY = (y - camera.y) / camera.scale;
  let closest = null, distance = Infinity;
  for (const index of visible) {
    const node = data.nodes[index];
    const d = Math.hypot(node[1] - worldX, -node[2] - worldY);
    if (d < Math.max(data.sizes[node[3]].d / 2, 9 / camera.scale) && d < distance) {
      closest = index;
      distance = d;
    }
  }
  return closest;
}

function showTooltip(index, x, y) {
  const tip = $("tooltip");
  if (index === null) {
    tip.hidden = true;
    return;
  }
  const node = data.nodes[index];
  const html = new DOMParser().parseFromString(node[6], "text/html");
  html.body.querySelectorAll("div, p, br").forEach(element => element.append(" \n"));
  const text = html.body.textContent.replace(/[ \t]+/g, " ").replace(/\n\s*/g, "\n").trim();
  tip.replaceChildren();
  const title = document.createElement("strong");
  title.textContent = node[5] || data.sizes[node[3]].name;
  tip.append(title, document.createTextNode(text || "Aucun effet indiqué."));
  tip.hidden = false;
  tip.style.left = `${Math.max(0, Math.min(x + 14, viewport.clientWidth - tip.offsetWidth - 8))}px`;
  tip.style.top = `${Math.max(0, Math.min(y + 14, viewport.clientHeight - tip.offsetHeight - 8))}px`;
}

function zoom(factor, x = viewport.clientWidth / 2, y = viewport.clientHeight / 2) {
  const scale = Math.max(.03, Math.min(4, camera.scale * factor));
  const actual = scale / camera.scale;
  camera.x = x - (x - camera.x) * actual;
  camera.y = y - (y - camera.y) * actual;
  camera.scale = scale;
  draw();
}

$("passive-tab").addEventListener("click", () => { if (plans) setMode("passive"); });
$("asc-tab").addEventListener("click", () => { if (plans) setMode("asc"); });
$("export-button").addEventListener("click", exportPaths);
$("import-button").addEventListener("click", () => $("import-file").click());
$("import-file").addEventListener("change", event => {
  const file = event.target.files[0];
  event.target.value = "";
  if (file) importPaths(file);
});
$("step").addEventListener("input", event => { steps[mode] = Number(event.target.value); update(); });
$("previous").addEventListener("click", () => { steps[mode]--; update(); });
$("next").addEventListener("click", () => { steps[mode]++; update(); });
$("focus").addEventListener("click", () => { fit(); draw(); });
$("all-tree").addEventListener("click", () => { fit(true); draw(); });
$("current-node").addEventListener("click", () => {
  const node = data.nodes[plans[mode][steps[mode]].index];
  camera.scale = 1;
  camera.x = viewport.clientWidth / 2 - node[1] * camera.scale;
  camera.y = viewport.clientHeight / 2 + node[2] * camera.scale;
  draw();
});
$("zoom-in").addEventListener("click", () => { if (plans) zoom(1.3); });
$("zoom-out").addEventListener("click", () => { if (plans) zoom(1 / 1.3); });
viewport.addEventListener("wheel", event => {
  if (!plans) return;
  event.preventDefault();
  const rect = viewport.getBoundingClientRect();
  zoom(event.deltaY < 0 ? 1.15 : 1 / 1.15, event.clientX - rect.left, event.clientY - rect.top);
}, { passive: false });
canvas.addEventListener("pointerdown", event => {
  if (!plans) return;
  drag = { x: event.clientX, y: event.clientY, moved: false };
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener("pointermove", event => {
  if (!plans) return;
  const rect = viewport.getBoundingClientRect();
  const x = event.clientX - rect.left, y = event.clientY - rect.top;
  if (drag) {
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 0) drag.moved = true;
    camera.x += dx; camera.y += dy;
    drag.x = event.clientX; drag.y = event.clientY;
    $("tooltip").hidden = true;
    draw();
  } else {
    hover = nodeAt(x, y);
    showTooltip(hover, x, y);
  }
});
canvas.addEventListener("pointerup", event => {
  if (!drag) return;
  if (!drag.moved) {
    const rect = viewport.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    showTooltip(nodeAt(x, y), x, y);
  }
  drag = null;
});
canvas.addEventListener("pointercancel", () => { drag = null; });
canvas.addEventListener("pointerleave", () => { if (!drag) $("tooltip").hidden = true; });
new ResizeObserver(() => { if (plans) draw(); }).observe(viewport);

fetch(DATA_URL)
  .then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then(raw => {
    prepare(raw);
    $("step").disabled = false;
    $("focus").disabled = false;
    $("all-tree").disabled = false;
    $("current-node").disabled = false;
    $("export-button").disabled = false;
    $("import-button").disabled = false;
    $("status").textContent = "Données chargées depuis PoVDB. Parcours indicatif à vérifier en jeu.";
    setMode("passive");
  })
  .catch(error => {
    $("status").textContent = `Impossible de charger le parcours : ${error.message}. Vérifiez la connexion et les données du wiki.`;
    $("step-title").textContent = "Arbre indisponible";
  });
