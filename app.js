"use strict";

const CLASS_BY_BRANCH = {
  "Eitr": "Seidman",
  "Steel": "Warden",
  "War": "Dreng",
  "Flesh": "Armsman",
  "Wind": "Wanderer",
  "Toil": "Trickster"
};
const $ = id => document.getElementById(id);
const canvas = $("tree");
const viewport = $("viewport");
const ctx = canvas.getContext("2d");
let data, adjacency, byId, plans, visible, mode = "passive";
let steps = { passive: 0, asc: 0 };
let camera = { x: 0, y: 0, scale: 1 };
let drag = null;
let selectedPreset = "";
let selectedAscendancy = "jotun_heir";
let respecPhases = [];
let respecRefund = new Set();
let respecReplace = new Set();
let selectedRespec = null;
let currentGuide = null;
let importSequence = 0;
let disconnectedByMode = { passive: [], asc: [] };
let searchIndex = null;
let searchMatches = new Set();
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
  const url = new URL(path, "https://povdb.wiki/en/passives/tree/");
  if (url.origin !== "https://povdb.wiki" || !url.pathname.startsWith("/en/assets/icons/")) {
    throw new Error("invalid image path in local tree data");
  }
  return new URL(`resources/${url.pathname.slice(4)}`, document.baseURI).href;
}

function prepare(raw) {
  if (!Array.isArray(raw.nodes) || !Array.isArray(raw.links) || !Array.isArray(raw.sizes)) {
    throw new Error("unknown data format");
  }
  data = raw;
  searchIndex = null;
  searchMatches.clear();
  byId = new Map(data.nodes.map((node, index) => [node[0], index]));
  adjacency = data.nodes.map(() => []);
  for (const link of data.links) {
    const [a, b] = link;
    if (!adjacency[a] || !adjacency[b]) throw new Error("invalid link");
    adjacency[a].push(b);
    adjacency[b].push(a);
  }
  plans = { passive: [], asc: [] };
}

function masteryOptions(node) {
  if (node[3] === 1 || node[5] === "Path") return [];
  const html = new DOMParser().parseFromString(node[6], "text/html");
  return [...html.querySelectorAll(".pov-tt-opt")]
    .filter(option => ![...option.querySelectorAll(".pov-badge")]
      .some(badge => badge.textContent.trim() === "Unimplemented"))
    .map(option => option.querySelector("b")?.textContent.trim())
    .filter(Boolean);
}

function isJewelSocket(node) {
  return data.sizes[node[3]].name === "Jewel socket";
}

function deserializePaths(payload, nodes, links, getIndex) {
  if (!payload || payload.format !== "pov-path" || payload.version !== 1) {
    throw new Error("unknown JSON format or version");
  }
  if (payload.mode !== "passive" && payload.mode !== "asc") {
    throw new Error("invalid selected tree");
  }
  if (payload.guide !== undefined &&
      (!payload.guide || typeof payload.guide !== "object" || Array.isArray(payload.guide) ||
       typeof payload.guide.title !== "string" || typeof payload.guide.description !== "string" ||
       (payload.guide.equipment !== undefined && typeof payload.guide.equipment !== "string") ||
       (payload.guide.ascendancy !== undefined && typeof payload.guide.ascendancy !== "string"))) {
    throw new Error("invalid build guide");
  }
  var result = { plans: {}, steps: {}, mode: payload.mode, guide: payload.guide === undefined ? null : {
    title: payload.guide.title, description: payload.guide.description
  } };
  if (result.guide && payload.guide.equipment !== undefined) result.guide.equipment = payload.guide.equipment;
  if (result.guide && payload.guide.ascendancy !== undefined) result.guide.ascendancy = payload.guide.ascendancy;
  if (payload.respecs !== undefined) {
    if (!Array.isArray(payload.respecs) || payload.respecs.some(phase =>
      !phase || typeof phase.name !== "string" || !Number.isInteger(phase.atPoints) ||
      phase.atPoints < 0 || !Array.isArray(phase.refund) ||
      phase.refund.some(id => typeof id !== "string") ||
      !Array.isArray(phase.replaceWith) ||
      phase.replaceWith.some(id => typeof id !== "string") ||
      (phase.note !== undefined && typeof phase.note !== "string"))) {
      throw new Error("invalid respec phases");
    }
  }
  result.respecs = (payload.respecs || []).map(phase => ({
    name: phase.name, atPoints: phase.atPoints, refund: phase.refund.slice(),
    replaceWith: phase.replaceWith.slice(), note: phase.note
  }));
  var kinds = ["passive", "asc"];
  for (var k = 0; k < kinds.length; k++) {
    var kind = kinds[k];
    var entries = payload[kind];
    if (!Array.isArray(entries) || !entries.length || entries.length > nodes.length ||
        (kind === "asc" && entries.length > 9)) {
      throw new Error("invalid node list: " + kind);
    }
    if (kind === "passive" &&
        entries.length - 1 + entries.filter(entry => entry && entry.mastery !== undefined).length > 170) {
      throw new Error("passive path exceeds the 170-point 7.0.3 limit");
    }
    if (!payload.steps || typeof payload.steps[kind] !== "number" ||
        Math.floor(payload.steps[kind]) !== payload.steps[kind] ||
        payload.steps[kind] < 0 || payload.steps[kind] >= entries.length) {
      throw new Error("invalid step: " + kind);
    }
    var seen = Object.create(null);
    var plan = [];
    var ascMatch = kind === "asc" && entries[0] ? /^cls:([^:]+):/.exec(entries[0].id) : null;
    var ascPrefix = ascMatch ? `cls:${ascMatch[1]}:` : null;
    var ascStart = kind === "asc"
      ? data?.classes?.find(item => ascPrefix === `cls:${item.id}:`)?.startId || "heart"
      : null;
    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i];
      if (!entry || typeof entry.id !== "string" ||
          (entry.description !== undefined && typeof entry.description !== "string")) {
        throw new Error("invalid node: " + kind + ", step " + i);
      }
      var index = getIndex(entry.id);
      if (index === undefined || !nodes[index]) throw new Error("unknown node: " + entry.id);
      if (seen[entry.id]) throw new Error("duplicate node: " + entry.id);
      if (entry.mastery !== undefined &&
          (kind !== "passive" || i === 0 || typeof entry.mastery !== "string" ||
           !masteryOptions(nodes[index]).includes(entry.mastery))) {
        throw new Error("invalid mastery: " + entry.id);
      }
      if (kind === "asc" ? !ascPrefix || entry.id.indexOf(ascPrefix) !== 0 : nodes[index][4] === -1) {
        throw new Error("node belongs to the wrong tree: " + entry.id);
      }
      if (i === 0) {
        if (kind === "asc" ? entry.id !== `${ascPrefix}${ascStart}` : !/^g[0-5]$/.test(entry.id)) {
          throw new Error("invalid starting node: " + entry.id);
        }
      } else {
        var connected = false;
        for (var j = 0; j < links[index].length; j++) {
          if (seen[nodes[links[index][j]][0]]) { connected = true; break; }
        }
        if (!connected) throw new Error("node is not connected to an earlier step: " + entry.id);
      }
      seen[entry.id] = true;
      var item = { index: index, description: entry.description === undefined ? "Imported path: hover over the node to see its effects." : entry.description };
      if (entry.mastery !== undefined) item.mastery = entry.mastery;
      plan.push(item);
    }
    result.plans[kind] = plan;
    result.steps[kind] = payload.steps[kind];
  }
  return result;
}

function exportPaths() {
  if (disconnectedByMode.passive.length || disconnectedByMode.asc.length) {
    $("file-status").textContent = "Reconnect or remove disconnected nodes before exporting.";
    return;
  }
  const entries = kind => plans[kind].map(item => ({
    id: data.nodes[item.index][0],
    description: item.description,
    ...(item.mastery !== undefined ? { mastery: item.mastery } : {})
  }));
  const payload = {
    format: "pov-path",
    version: 1,
    passive: entries("passive"),
    asc: entries("asc"),
    steps: { ...steps },
    mode,
    ...(respecPhases.length ? { respecs: respecPhases } : {})
  };
  if (currentGuide) payload.guide = currentGuide;
  const blob = new Blob([JSON.stringify(payload, null, 2) + "\n"], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "pov-path.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $("file-status").textContent = "JSON export requested.";
}

function applyPaths(payload) {
  const imported = deserializePaths(payload, data.nodes, adjacency, id => byId.get(id));
  plans = imported.plans;
  steps = imported.steps;
  respecPhases = imported.respecs;
  selectedRespec = null;
  $("start-node").value = data.nodes[plans.passive[0].index][0];
  selectedAscendancy = data.nodes[plans.asc[0].index][0].split(":")[1];
  $("start-ascendancy").value = selectedAscendancy;
  showGuide(imported.guide);
  setMode(imported.mode);
}

function showGuide(guide) {
  currentGuide = guide;
  const hasDescription = !!guide && !!guide.description.trim();
  $("build-guide").open = false;
  $("build-guide-title").textContent = hasDescription ? `Build guide: ${guide.title}` : "Default guide";
  $("build-guide-description").textContent = hasDescription ? guide.description :
    "Choose a preset or a starting node to begin. Click nodes to add or remove them; hover for their effects. After exporting, add or edit the guide object in the JSON file, then import it again.";
  $("build-guide-reference").hidden = !hasDescription;
  $("equipment-guide").open = false;
  $("equipment-guide").hidden = !guide || !guide.equipment || !guide.equipment.trim();
  $("equipment-guide-description").textContent = guide?.equipment || "";
  $("ascendancy-guide").open = false;
  $("ascendancy-guide").hidden = !guide || !guide.ascendancy || !guide.ascendancy.trim();
  $("ascendancy-guide-description").textContent = guide?.ascendancy || "";
}

function resetPaths() {
  importSequence++;
  plans = { passive: [], asc: [] };
  steps = { passive: 0, asc: 0 };
  respecPhases = [];
  selectedRespec = null;
  selectedPreset = "";
  $("preset").value = "";
  showGuide(null);
  $("start-node").value = "";
  $("file-status").textContent = "";
  setMode("passive");
}

async function importPaths(file) {
  const sequence = ++importSequence;
  try {
    const payload = JSON.parse(await file.text());
    if (sequence !== importSequence) return;
    applyPaths(payload);
    selectedPreset = "";
    $("preset").value = "";
    $("file-status").textContent = "Path and steps imported.";
  } catch (error) {
    if (sequence !== importSequence) return;
    $("file-status").textContent = `Import failed: ${error.message}. The current path was not changed.`;
  }
}

function startPath(id) {
  const start = byId.get(id);
  const ascClass = data.classes.find(item => item.id === selectedAscendancy);
  const asc = byId.get(`cls:${selectedAscendancy}:${ascClass?.startId || "heart"}`);
  if (start === undefined || asc === undefined) {
    $("file-status").textContent = "Starting node is not available in the wiki data.";
    $("start-node").value = "";
    return;
  }
  importSequence++;
  plans = {
    passive: [{ index: start, description: "Starting node. Verify it in game: the 7.0 dump hides or limits its Awakening connection." }],
    asc: [{ index: asc, description: "Ascendancy starting node. Ascendancy points are separate." }]
  };
  steps = { passive: 0, asc: 0 };
  respecPhases = [];
  selectedPreset = "";
  $("preset").value = "";
  showGuide(null);
  $("file-status").textContent = "Starting node selected. Click a node to build a path.";
  setMode("passive");
}

function editNode(index, reconnect = false) {
  if (index === null) return;
  if (!plans.passive.length) {
    $("file-status").textContent = "Choose a starting node for your class first.";
    return;
  }
  const plan = plans[mode];
  const position = plan.findIndex(item => item.index === index);
  let current = plan[steps[mode]];
  if (position !== -1 && !reconnect) {
    if (position === 0) {
      $("file-status").textContent = "Cannot remove the starting node. Reset the tree to change it.";
      return;
    }
    if (current === plan[position]) current = plan[position - 1];
    plan.splice(position, 1);
    $("file-status").textContent = "Node removed.";
  } else {
    const connected = partitionPlan(plan, adjacency).connected;
    const limit = mode === "asc" ? 8 : data.nodes.length;
    const planned = plan.map(item => item.index);
    const remaining = mode === "asc" ? 9 - plan.length : data.nodes.length;
    const route = findRoute(data.nodes, adjacency, connected.map(item => item.index), index,
      mode === "asc" ? `asc:${selectedAscendancy}` : "passive",
      $("route-strategy").value, limit, planned, remaining,
      Number($("route-detour").value));
    if (!route) {
      $("file-status").textContent = mode === "asc"
        ? "No valid path to this node within the eight-point ascendancy limit."
        : "No valid path to this node. Hidden nodes and other ascendancies cannot be allocated.";
      return;
    }
    const existing = new Set(plan.map(item => item.index));
    const newNodes = route.filter(nodeIndex => !existing.has(nodeIndex));
    if (mode === "asc" && plan.length + newNodes.length > 9) {
      $("file-status").textContent = "Cannot reconnect this path without exceeding the eight-point ascendancy limit.";
      return;
    }
    for (const nodeIndex of newNodes) {
      plan.push({ index: nodeIndex, description: isJewelSocket(data.nodes[nodeIndex])
        ? "Jewel socket: insert a jewel in game. Its effects are not included in this planner."
        : "Added to your path. Hover over the node to see its effects." });
    }
    current = plan.find(item => item.index === index);
    $("file-status").textContent = `${newNodes.length} node${newNodes.length === 1 ? "" : "s"} added.`;
  }
  const partition = partitionPlan(plan, adjacency);
  plans[mode] = partition.connected.concat(partition.disconnected);
  steps[mode] = Math.max(0, plans[mode].indexOf(current));
  importSequence++;
  selectedPreset = "";
  $("preset").value = "";
  update();
}

function updateDisconnected() {
  const list = $("disconnected-list");
  list.replaceChildren();
  for (const kind of ["passive", "asc"]) {
    disconnectedByMode[kind] = partitionPlan(plans[kind], adjacency).disconnected;
    if (!disconnectedByMode[kind].length) continue;
    const heading = document.createElement("h3");
    heading.textContent = kind === "passive" ? "Passives" : "Ascendancy";
    list.append(heading);
    for (const item of disconnectedByMode[kind]) {
      const node = data.nodes[item.index];
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = `${node[5] || data.sizes[node[3]].name} (${node[0]})`;
      button.addEventListener("click", () => {
        if (mode !== kind) setMode(kind);
        editNode(item.index, true);
      });
      list.append(button);
    }
  }
  $("disconnected").hidden = !disconnectedByMode.passive.length && !disconnectedByMode.asc.length;
}

function setMode(nextMode) {
  mode = nextMode;
  $("passive-tab").classList.toggle("selected", mode === "passive");
  $("asc-tab").classList.toggle("selected", mode === "asc");
  $("passive-tab").setAttribute("aria-pressed", String(mode === "passive"));
  $("asc-tab").setAttribute("aria-pressed", String(mode === "asc"));
  const ascClass = data.classes.find(item => item.id === selectedAscendancy);
  $("tree-label").textContent = mode === "passive" ? "PASSIVE TREE" : `ASCENDANCY · ${(ascClass?.name || selectedAscendancy).toUpperCase()}`;
  visible = new Set(data.nodes.map((node, index) => {
    if (mode === "asc") return node[0].startsWith(`cls:${selectedAscendancy}:`) ? index : -1;
    return index;
  }).filter(index => index !== -1));
  updateSearchStatus();
  $("tooltip").hidden = true;
  fit(mode === "passive" || mode === "asc" || !plans[mode].length);
  update();
}

function updateSearchStatus() {
  const query = $("node-search").value.trim();
  if (!query) {
    $("search-status").textContent = "";
    return;
  }
  const count = [...searchMatches].filter(index => visible.has(index)).length;
  $("search-status").textContent = `${count} match${count === 1 ? "" : "es"}`;
}

function searchNodes(query) {
  query = query.trim().toLowerCase();
  if (!query) {
    searchMatches.clear();
  } else {
    if (!searchIndex) {
      const parser = new DOMParser();
      searchIndex = data.nodes.map(node => {
        const text = parser.parseFromString(node[6] || "", "text/html").body.textContent;
        return `${node[0]} ${node[5] || ""} ${data.sizes[node[3]]?.name || ""} ${text}`.toLowerCase();
      });
    }
    searchMatches = new Set();
    for (let index = 0; index < searchIndex.length; index++) {
      if (searchIndex[index].includes(query)) searchMatches.add(index);
    }
  }
  updateSearchStatus();
  draw();
}

function update() {
  updateDisconnected();
  const plan = plans[mode];
  const step = steps[mode];
  const item = plan[step];
  let reachedPoints = 0;
  $("step").max = Math.max(0, plan.length - 1);
  $("step").value = step;
  $("step").disabled = !item;
  $("step-count").textContent = item ? `${step} / ${plan.length - 1}` : "—";
  $("step-title").textContent = item ? (step === 0 ? "Starting node" :
    isJewelSocket(data.nodes[item.index]) ? `Jewel socket · ${data.nodes[item.index][5]}` : data.nodes[item.index][5]) : "No path";
  $("step-description").textContent = item ? item.description : "Choose a starting node, select a preset or import a JSON path.";
  if (mode === "passive" && item) {
    const disconnected = new Set(disconnectedByMode.passive.map(entry => entry.index));
    const reached = plan.slice(1, step + 1).filter(entry => !disconnected.has(entry.index));
    const reachedMasteries = reached.filter(entry => entry.mastery).length;
    const plannedMasteries = plan.filter(entry => entry.mastery).length;
    reachedPoints = reached.length + reachedMasteries;
    $("point-count").textContent = `Estimated passive points: ${reachedPoints} reached / ${plan.length - 1 + plannedMasteries} planned (${plan.length - 1} nodes + ${plannedMasteries} masteries).`;
    const nextPhase = respecPhases.find(phase => phase.atPoints > reachedPoints);
    if (nextPhase) $("point-count").textContent += ` Next respec at ${nextPhase.atPoints} points: ${nextPhase.name}.`;
    const activePhase = respecPhases.slice().reverse().find(phase => phase.atPoints <= reachedPoints);
    if (activePhase && activePhase.note) {
      const base = item ? item.description : "";
      $("step-description").textContent = `${base}\n\nRespec — ${activePhase.name}: ${activePhase.note}`;
    }
  } else {
    $("point-count").textContent = "";
  }
  updateRespecView(mode === "passive" ? reachedPoints : 0);
  $("previous").disabled = !item || step === 0;
  $("next").disabled = !item || step === plan.length - 1;
  $("current-node").disabled = !item;
  $("focus").disabled = !item;
  $("export-button").disabled = !plans.passive.length || !plans.asc.length ||
    !!disconnectedByMode.passive.length || !!disconnectedByMode.asc.length;
  $("start-node").disabled = !!plans.passive.length;
  $("start-ascendancy").disabled = !!plans.asc.length;
  draw();
}

function updateRespecView(reachedPoints) {
  respecRefund.clear();
  respecReplace.clear();
  const container = $("respec-guide");
  if (mode !== "passive" || !respecPhases.length) {
    container.hidden = true;
    $("respec-markers").hidden = true;
    selectedRespec = null;
    return;
  }
  const active = respecPhases.slice().reverse().find(phase => phase.atPoints <= reachedPoints);
  const next = respecPhases.find(phase => phase.atPoints > reachedPoints);
  const phase = selectedRespec || next;
  container.hidden = false;
  $("respec-guide-title").textContent = phase
    ? `${selectedRespec ? "Selected respec" : "Next respec"} · ${phase.name} (${phase.atPoints} points)`
    : "Respec progression";
  for (const id of selectedRespec ? phase?.refund || [] : []) {
    const index = byId.get(id);
    if (index !== undefined) respecRefund.add(index);
  }
  for (const id of selectedRespec ? phase?.replaceWith || [] : []) {
    const index = byId.get(id);
    if (index !== undefined) respecReplace.add(index);
  }
  const content = $("respec-guide-content");
  content.replaceChildren();
  const milestones = $("respec-markers");
  milestones.hidden = false;
  milestones.replaceChildren();
  for (const candidate of respecPhases) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = candidate === phase ? "active" : candidate.atPoints <= reachedPoints ? "reached" : "";
    button.textContent = `${candidate.atPoints}`;
    button.title = `${candidate.name} — ${candidate.atPoints} passive points`;
    button.addEventListener("click", () => {
      selectedRespec = selectedRespec === candidate ? null : candidate;
      updateRespecView(reachedPoints);
      draw();
    });
    milestones.append(button);
  }
  if (next && next !== phase) {
    const upcoming = document.createElement("p");
    upcoming.textContent = `Next: ${next.name} at ${next.atPoints} points.`;
    content.append(upcoming);
  }
  if (phase) {
    if (phase.note) {
      const note = document.createElement("p");
      note.textContent = phase.note;
      content.append(note);
    }
    const addList = (label, ids, className) => {
      if (!ids.length) return;
      const p = document.createElement("p");
      p.className = className;
      p.textContent = `${label}: ${ids.map(id => {
        const node = data.nodes[byId.get(id)];
        return node ? `${node[5]} (${id})` : id;
      }).join(", ")}`;
      content.append(p);
    };
    if (selectedRespec) {
      addList("Refund / remove", phase.refund, "respec-refund");
      addList("Replace / add", phase.replaceWith, "respec-replace");
    } else {
      const hint = document.createElement("p");
      hint.textContent = "Click a point milestone to show one respec at a time. No remove/add rings are shown automatically.";
      content.append(hint);
    }
  }
}

function phaseStepAtPoints(targetPoints) {
  const plan = plans.passive;
  if (!plan?.length) return -1;
  let points = 0;
  for (let step = 1; step < plan.length; step++) {
    points += 1 + (plan[step].mastery ? 1 : 0);
    if (points >= targetPoints) return step;
  }
  return plan.length - 1;
}

function fit(allTree = false) {
  const nodes = allTree ? [...visible].map(index => data.nodes[index]) : plans[mode].map(item => data.nodes[item.index]);
  const xs = nodes.map(node => node[1]);
  const ys = nodes.map(node => -node[2]);
  if (allTree) {
    for (const ring of data.classes || []) {
      if (mode === "asc" && ring.id !== selectedAscendancy) continue;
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
  const all = new Set(), broken = new Set(), done = new Set(), treeByNode = new Map();
  for (const kind of mode === "passive" ? ["passive", "asc"] : ["asc"]) {
    for (const item of disconnectedByMode[kind]) broken.add(item.index);
    for (const [step, item] of plans[kind].entries()) {
      all.add(item.index);
      treeByNode.set(item.index, kind);
      if (step <= steps[kind] && !broken.has(item.index)) done.add(item.index);
    }
  }
  for (const ring of data.classes || []) {
    if (mode === "asc" && ring.id !== selectedAscendancy) continue;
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
    if (ring.status === "maintenance" || ring.access === "subscription") {
      const badge = ring.status === "maintenance" ? "MAINTENANCE" : "EARLY ACCESS";
      ctx.font = `bold ${9 / camera.scale}px sans-serif`;
      const width = ctx.measureText(badge).width + 16 / camera.scale;
      const height = 20 / camera.scale;
      const x = ring.x - width / 2;
      const y = -ring.y + ring.r + 57;
      ctx.fillStyle = "rgba(114, 176, 191, .18)";
      ctx.fillRect(x, y, width, height);
      ctx.strokeStyle = "rgba(131, 205, 220, .55)";
      ctx.lineWidth = 1 / camera.scale;
      ctx.strokeRect(x, y, width, height);
      ctx.fillStyle = "#a8d9e1";
      ctx.fillText(badge, ring.x, y + 14 / camera.scale);
    }
    ctx.restore();
  }
  for (const link of data.links) {
    const [a, b, cx, cy] = link;
    if (!visible.has(a) || !visible.has(b)) continue;
    const na = data.nodes[a], nb = data.nodes[b];
    const planned = all.has(a) && all.has(b) && treeByNode.get(a) === treeByNode.get(b);
    const highlighted = planned && done.has(a) && done.has(b);
    ctx.strokeStyle = planned && (broken.has(a) || broken.has(b)) ? "#e45b5b" :
      highlighted ? "#d8af69" : planned ? "#88613f" : "#46494a";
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
    ctx.fillStyle = broken.has(index) ? "#e45b5b" : done.has(index) ? "#edc475" : all.has(index) ? "#986b41" : (data.branches[node[4]]?.color || "#777");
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
      if (isJewelSocket(node)) {
        ctx.beginPath();
        ctx.arc(node[1], -node[2], radius + 1.5 / camera.scale, 0, Math.PI * 2);
        ctx.strokeStyle = "#73cfdd";
        ctx.lineWidth = 2 / camera.scale;
        ctx.stroke();
      }
    }
    if (all.has(index) && node[3] === 2 && camera.scale > .35) {
      ctx.font = `${Math.max(14, 11 / camera.scale)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillStyle = done.has(index) ? "#ffe0a0" : "#c5b19a";
      ctx.fillText(node[5], node[1], -node[2] + radius + 20 / camera.scale);
    }
    if (broken.has(index)) {
      ctx.beginPath();
      ctx.arc(node[1], -node[2], radius + 3 / camera.scale, 0, Math.PI * 2);
      ctx.strokeStyle = "#ff6666";
      ctx.lineWidth = 2 / camera.scale;
      ctx.stroke();
    }
    if (selectedRespec && (respecRefund.has(index) || respecReplace.has(index))) {
      ctx.beginPath();
      ctx.arc(node[1], -node[2], radius + 5 / camera.scale, 0, Math.PI * 2);
      ctx.strokeStyle = respecRefund.has(index) ? "#d9a15f" : "#78d7a5";
      ctx.lineWidth = 3 / camera.scale;
      ctx.stroke();
    }
    if (plan[steps[mode]] && index === plan[steps[mode]].index) {
      ctx.beginPath();
      ctx.arc(node[1], -node[2], radius + 6 / camera.scale, 0, Math.PI * 2);
      ctx.strokeStyle = "#fff1bd";
      ctx.lineWidth = 2 / camera.scale;
      ctx.stroke();
    }
    if (searchMatches.has(index)) {
      ctx.beginPath();
      ctx.arc(node[1], -node[2], radius + 10 / camera.scale, 0, Math.PI * 2);
      ctx.strokeStyle = "#e581ff";
      ctx.lineWidth = 3 / camera.scale;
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
  title.textContent = isJewelSocket(node) ? `Jewel socket · ${node[5] || "Socket"}` : node[5] || data.sizes[node[3]].name;
  tip.append(title);
  if (isJewelSocket(node)) {
    tip.append(document.createTextNode("Insert a jewel in game; its effects are not included in this planner.\n"));
  }
  const item = plans.passive.find(entry => entry.index === index) || plans.asc.find(entry => entry.index === index);
  if (item?.mastery) {
    const mastery = document.createElement("strong");
    mastery.textContent = `Suggested mastery: ${item.mastery} (+1 passive point)`;
    tip.append(mastery);
  }
  tip.append(document.createTextNode(text || "No effect listed."));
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

$("panel-toggle").addEventListener("click", () => {
  const content = $("panel-content");
  content.hidden = !content.hidden;
  const collapsed = content.hidden;
  $("planner-layout").classList.toggle("panel-collapsed", collapsed);
  const label = collapsed ? "Show panel" : "Hide panel";
  $("panel-toggle").setAttribute("aria-expanded", String(!collapsed));
  $("panel-toggle").setAttribute("aria-label", label);
  $("panel-toggle").title = label;
  $("panel-toggle").textContent = collapsed ? "→" : "← Hide panel";
});
$("passive-tab").addEventListener("click", () => { if (plans) setMode("passive"); });
$("asc-tab").addEventListener("click", () => { if (plans) setMode("asc"); });
$("node-search").addEventListener("input", event => { if (plans) searchNodes(event.target.value); });
$("reset").addEventListener("click", resetPaths);
$("start-node").addEventListener("change", event => {
  if (event.target.value) startPath(event.target.value);
});
$("start-ascendancy").addEventListener("change", event => {
  selectedAscendancy = event.target.value;
  if (!selectedAscendancy || !plans) return;
  const ascClass = data.classes.find(item => item.id === selectedAscendancy);
  const asc = byId.get(`cls:${selectedAscendancy}:${ascClass?.startId || "heart"}`);
  if (asc === undefined) {
    event.target.value = "";
    $("file-status").textContent = "Ascendancy is not available in the local data.";
    return;
  }
  if (plans.asc.length) {
    plans.asc = [{ index: asc, description: "Ascendancy starting node. Ascendancy points are separate." }];
    steps.asc = 0;
  }
  if (mode === "asc") setMode("asc");
  else update();
});
$("preset").addEventListener("change", event => {
  importSequence++;
  const id = event.target.value;
  if (!id) { resetPaths(); return; }
  try {
    const preset = PRESETS.find(item => item.id === id);
    if (!preset) throw new Error("preset not found");
    applyPaths(preset.paths);
    selectedPreset = id;
    showGuide(typeof preset.description === "string" ? {
      title: preset.label, description: preset.description,
      ...(typeof preset.equipment === "string" ? { equipment: preset.equipment } : {}),
      ...(typeof preset.ascendancy === "string" ? { ascendancy: preset.ascendancy } : {})
    } : null);
    $("file-status").textContent = "Preset loaded.";
  } catch (error) {
    event.target.value = selectedPreset;
    $("file-status").textContent = `Could not load preset: ${error.message}. The current path was not changed.`;
  }
});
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
  drag = { x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY, moved: false };
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener("pointermove", event => {
  if (!plans) return;
  const rect = viewport.getBoundingClientRect();
  const x = event.clientX - rect.left, y = event.clientY - rect.top;
  if (drag) {
    if (drag.moved || Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 5) {
      drag.moved = true;
      camera.x += event.clientX - drag.x; camera.y += event.clientY - drag.y;
      drag.x = event.clientX; drag.y = event.clientY;
      $("tooltip").hidden = true;
      draw();
    }
  } else {
    showTooltip(nodeAt(x, y), x, y);
  }
});
canvas.addEventListener("pointerup", event => {
  if (!drag) return;
  if (!drag.moved) {
    const rect = viewport.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    const index = nodeAt(x, y);
    editNode(index);
    showTooltip(index, x, y);
  }
  drag = null;
});
canvas.addEventListener("pointercancel", () => { drag = null; });
canvas.addEventListener("pointerleave", () => { if (!drag) $("tooltip").hidden = true; });
new ResizeObserver(() => { if (plans) draw(); }).observe(viewport);

try {
  if (typeof TREE_DATA === "undefined") throw new Error("resources/tree-data.js is missing");
  prepare(TREE_DATA);
  $("import-button").disabled = false;
  $("node-search").disabled = false;
  for (const preset of PRESETS) {
    const option = document.createElement("option");
    option.value = preset.id;
    option.textContent = preset.label;
    $("preset").append(option);
  }
  for (let i = 0; i < 6; i++) {
    const id = `g${i}`;
    const index = byId.get(id);
    if (index === undefined) continue;
    const option = document.createElement("option");
    option.value = id;
    const branch = data.branches[data.nodes[index][4]].name;
    option.textContent = `${CLASS_BY_BRANCH[branch] || branch} / ${branch} — ${data.nodes[index][5]} (${id})`;
    $("start-node").append(option);
  }
  for (const item of data.classes || []) {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = item.name;
    option.title = item.access === "subscription" ? "Early access" : "";
    $("start-ascendancy").append(option);
  }
  $("start-ascendancy").value = selectedAscendancy;
  $("preset").disabled = false;
  $("reset").disabled = false;
  $("start-ascendancy").disabled = !!plans?.asc.length;
  const generated = data.meta?.generated ? `, generated ${data.meta.generated.slice(0, 10)}` : "";
  $("status").textContent = `Local Path of Valheiman data loaded${generated}. Check paths in game.`;
  setMode("passive");
} catch (error) {
  $("status").textContent = `Could not load the tree: ${error.message}. Check the local resources.`;
  $("step-title").textContent = "Tree unavailable";
}
