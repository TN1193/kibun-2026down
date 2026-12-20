const $ = id => document.getElementById(id);
const cardMain = $("card-main");
const stage = $("stage");
const pack = $("pack");
const grip = $("grip");
const card = $("revealCard");
const draw = $("draw");
const message = $("status");
const photo = $("spot-photo");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

// 4テーマ配色とラベル（中のカードと100%一致するように連動）
const packThemes = [
  { key: "town",    main: "#243f63", dark: "#15263d", light: "#8ba5c4", sub: "街と学内" },
  { key: "park",    main: "#214541", dark: "#132a28", light: "#87b0a9", sub: "緑と公園" },
  { key: "culture", main: "#45314a", dark: "#281c2b", light: "#b398b8", sub: "歴史と文化" },
  { key: "sea",     main: "#224a5e", dark: "#132d3b", light: "#8ab4c7", sub: "海辺と風" }
];

const cultureIds = new Set(["museum", "shrine", "kashii_sando", "hakozaki", "dazaifu", "tonoharu_suga"]);
const seaIds = new Set(["aitaka", "najima_bridge"]);

function getPackThemeForSpot(spot) {
  if (!spot) return packThemes[0];
  if (cultureIds.has(spot.id) || spot.category === "文化") return packThemes[2];
  if (seaIds.has(spot.id) || spot.category === "海辺") return packThemes[3];
  if (spot.category === "公園") return packThemes[1];
  return packThemes[0];
}

const wardColors = {
  "東区": "#284f91",
  "粕屋町": "#28594f",
  "太宰府市": "#765774",
  "糸島市": "#326f85"
};

let lastId = null;
let nextSpot = null;
let drag = null;
let progress = 0;
let motion = 0;
let currentDrawnSpot = null;
let isResetting = false;

function applyPackTheme(theme) {
  pack.style.setProperty("--pack-main", theme.main);
  pack.style.setProperty("--pack-dark", theme.dark);
  pack.style.setProperty("--pack-light", theme.light);
  if ($("pack-title")) $("pack-title").innerHTML = "気分転換<br>パック";
  if ($("pack-sub")) $("pack-sub").textContent = theme.sub;
}

function prepareNextPack() {
  nextSpot = pickSpot();
  applyPackTheme(getPackThemeForSpot(nextSpot));
}

function filteredSpots() {
  const mood = $("mood").value;
  const time = $("minutes").value;
  const range = $("range") ? $("range").value : "any";
  const budget = $("budget") ? $("budget").value : "any";
  const placeType = $("placeType") ? $("placeType").value : "any";

  return spots.filter(spot => {
    if (mood !== "any" && !spot.moods.includes(mood)) return false;
    if (time === "over60") {
      if (spot.minutes < 60) return false;
    } else if (time !== "any" && spot.minutes > Number(time)) {
      return false;
    }
    if (range !== "any" && spot.zone !== range) return false;
    if (budget !== "any" && spot.budget !== budget) return false;
    if (placeType !== "any" && spot.placeType !== placeType) return false;
    return true;
  });
}

function weight(spot) {
  if (spot.zone === "far") return 8;
  if (spot.minutes <= 5) return 100;
  if (spot.minutes <= 15) return 85;
  if (spot.minutes <= 30) return 60;
  if (spot.minutes <= 60) return 35;
  return 28;
}

function pickSpot() {
  const list = filteredSpots();
  if (!list.length) return null;
  const collected = typeof getCollectedIds === "function" ? getCollectedIds() : new Set();
  const uncollected = list.filter(s => !collected.has(s.id));
  const candidates = uncollected.length ? uncollected : list;
  const pool = candidates.length > 1 ? candidates.filter(s => s.id !== lastId) : candidates;
  const total = pool.reduce((sum, s) => sum + weight(s), 0);
  let ticket = Math.random() * total;
  for (const spot of pool) {
    ticket -= weight(spot);
    if (ticket < 0) return spot;
  }
  return pool[pool.length - 1];
}

function resizeStage() {
  const mobile = window.innerWidth <= 760;
  const state = stage.dataset.state;
  if (state === "done") {
    stage.style.minHeight = Math.max(460, card.offsetHeight + 36) + "px";
  } else {
    stage.style.minHeight = (mobile ? 432 : 516) + "px";
  }
}

function updateButton() {
  const state = stage.dataset.state;
  const empty = state === "ready" && !filteredSpots().length;
  draw.disabled = state === "opening" || empty;
  grip.tabIndex = state === "ready" && !empty ? 0 : -1;
  grip.setAttribute("aria-disabled", String(grip.tabIndex < 0));
  if (state === "ready") {
    message.textContent = empty ? "条件に合う場所がありません。条件をゆるめてみてください。" : "";
  }
}

function setState(state) {
  stage.dataset.state = state;
  if (cardMain) cardMain.dataset.view = state;
  const done = state === "done";
  for (const id of ["mood", "minutes", "range", "budget", "placeType"]) {
    if ($(id)) $(id).disabled = state === "opening";
  }
  $("conditions").inert = state === "opening";
  if ($("draw-label")) {
    $("draw-label").textContent = done ? "次のパックを用意する" : "パックを開ける";
  }
  $("spot-map").tabIndex = done ? 0 : -1;
  card.setAttribute("aria-hidden", String(!done));
  if (!done) message.textContent = "";
  updateButton();
  requestAnimationFrame(resizeStage);
}

function showPhoto(visible) {
  photo.hidden = !visible;
  photo.classList.toggle(
    "is-portrait",
    visible && photo.naturalHeight > photo.naturalWidth
  );
  $("spot-icon").hidden = visible;
}

photo.onload = () => {
  showPhoto(true);
  if (stage.dataset.state === "done") resizeStage();
};
photo.onerror = () => showPhoto(false);

function showSpot(spot) {
  currentDrawnSpot = spot;
  const timeText = spot.minutes >= 60
    ? "徒歩60分以上"
    : spot.minutes >= 30
      ? "徒歩30分以上"
      : "徒歩約" + spot.minutes + "分";
  const areaText = [...new Set([spot.ward, spot.area].filter(Boolean))].join("・");
  const regionColor = wardColors[spot.ward] || "#284f91";
  card.style.setProperty("--region-color", regionColor);

  if ($("spot-area")) $("spot-area").textContent = areaText;
  if ($("spot-category")) $("spot-category").textContent = `${spot.category} ｜ ${timeText}`;
  for (const key of ["name", "description", "mission", "icon"]) {
    if ($("spot-" + key)) $("spot-" + key).textContent = spot[key];
  }
  $("spot-map").href = "map.html?spot=" + encodeURIComponent(spot.id);

  showPhoto(false);
  photo.alt = spot.name + "の写真";
  if (spot.photo) {
    photo.src = spot.photo;
    if (photo.complete && photo.naturalWidth > 0) showPhoto(true);
  } else {
    photo.removeAttribute("src");
  }
}

function setPull(value) {
  const p = Math.max(0, Math.min(1, value));
  progress = p;
  const span = pack.offsetWidth * p;
  const wave = Math.sin(Math.PI * p);
  const lift = 20 * wave + 10 * p;
  const x = 14 + span;
  const y = 31 - lift;
  const fold = 14 + span * 0.68;

  pack.style.setProperty("--pull", p);
  grip.style.left = (span - 20) + "px";
  grip.style.top = (15 - lift / 2) + "px";
  grip.style.transform = "rotate(" + (-12 * p) + "deg)";
  $("tip").textContent = p > 0.8 ? "そのまま右へ →" : "つまみを右に引いて開けよう →";

  const edge = `M14 31 C${14 + span * 0.3} ${31 - 7 * p}, ${14 + span * 0.7} ${31 + 14 * wave}, ${x} ${y}`;
  const strip = `${edge} Q${x + 12} ${y + 12}, ${x + 6} ${y + 30 - 8 * p}
    C${fold} ${66 + 14 * wave}, ${14 + span * 0.25} 63, 14 62 Z`;
  const crease = `M${fold - 18} ${31 + 7 * wave} Q${fold + 18} ${y + 8}, ${fold + 6} 64
    L${fold + 13} 60 Q${fold + 26} ${y + 8}, ${fold - 18} ${31 + 7 * wave} Z`;
  $("ribbon-body").setAttribute("d", p ? strip : "");
  $("ribbon-shadow").setAttribute("d", p ? strip : "");
  $("ribbon-light").setAttribute("d", p ? edge : "");
  $("ribbon-fold").setAttribute("d", p ? crease : "");
}

async function slideTo(target, duration) {
  const id = ++motion;
  const from = progress;
  const start = performance.now();
  if (!reduced.matches && from !== target) {
    while (true) {
      const now = await new Promise(requestAnimationFrame);
      if (id !== motion) return;
      const t = Math.max(0, (now - start) / duration);
      if (t >= 1) break;
      setPull(target + (from - target) * (1 - t) ** 3);
    }
  }
  setPull(target);
  if (!target) pack.classList.add("idle");
}

function pose(y, scale, angle = 0) {
  return `translate(-50%, ${y}px) scale(${scale}) rotateY(${angle}deg)`;
}

const animations = [];

function play(element, frames, duration, easing = "ease-out") {
  const animation = element.animate(frames, { duration, easing, fill: "forwards" });
  animations.push(animation);
  return new Promise(resolve => { animation.onfinish = resolve; });
}

async function reveal() {
  await slideTo(1, Math.max(70, 420 * (1 - progress)));
  pack.classList.add("opened");
  await play($("ribbon"), {
    transform: ["none", "translate(35px,-43px) rotate(-13deg)"], opacity: [1, 0]
  }, 190);

  const lip = pack.querySelector(".pack-mouth").offsetTop;
  const mouth = pack.offsetTop + lip;
  const scale = Math.min(0.54, (pack.offsetHeight - lip - 24) / Math.max(card.offsetHeight, 360));
  const peek = pose(mouth - 140, scale);
  const still = "translateX(-50%) rotate(-1.4deg)";
  message.textContent = "カードが出てきます…";
  card.style.opacity = "1";
  await Promise.all([
    play(card, { transform: [pose(mouth + 12, scale), pose(mouth - 48, scale), peek] },
      830, "cubic-bezier(.24,.65,.2,1)"),
    play(pack, { transform: [still, "translate(-50%,3px) rotate(.6deg)", still] }, 830, "ease-in-out")
  ]);

  await Promise.all([
    play(pack, {
      transform: [still, "translate(-50%,130px) rotate(8deg) scale(.85)"], opacity: [1, 0]
    }, 420, "ease-in"),
    play(card, { transform: [peek, pose(38, 0.72)] }, 420)
  ]);

  message.textContent = "カードをめくっています…";
  await play(card, { transform: [pose(38, 0.72), pose(13, 0.88, -89)] }, 300, "ease-in");
  card.dataset.side = "front";
  await play(card, {
    transform: [pose(13, 0.88, 89), pose(15, 1.02, -5), pose(15, 1)], offset: [0, 0.84, 1]
  }, 420);
}

function resetPack() {
  motion++;
  drag = null;
  pack.classList.remove("opened");
  pack.classList.add("idle");
  card.dataset.side = "back";
  prepareNextPack();
  setPull(0);
  currentDrawnSpot = null;
  setState("ready");
}

function triggerResetWithFade() {
  if (isResetting || stage.dataset.state !== "done") return;
  if (reduced.matches) {
    resetPack();
    return;
  }
  isResetting = true;
  draw.disabled = true;
  stage.classList.add("is-resetting");
  setTimeout(() => {
    resetPack();
    isResetting = false;
    updateButton();
    requestAnimationFrame(() => {
      stage.classList.remove("is-resetting");
    });
  }, 210);
}

async function openPack() {
  if (isResetting || stage.dataset.state !== "ready" || draw.disabled) return;
  const validList = filteredSpots();
  const spot = (nextSpot && validList.some(s => s.id === nextSpot.id)) ? nextSpot : pickSpot();
  if (!spot) return;
  applyPackTheme(getPackThemeForSpot(spot));
  drag = null;
  pack.classList.remove("idle");
  showSpot(spot);
  setState("opening");
  message.textContent = "パックを開けています…";
  try {
    if (!reduced.matches) {
      await reveal();
    }
    lastId = spot.id;
    nextSpot = null;
    card.dataset.side = "front";
    setState("done");

    if (typeof markSpotCollected === "function") {
      const result = markSpotCollected(spot.id);
      const padded = String(result.count).padStart(2, "0");
      if ($("card-collect-tag")) {
        if (result.count >= result.total) {
          $("card-collect-tag").textContent = `全${result.total}か所達成`;
        } else if (result.isNew) {
          $("card-collect-tag").textContent = `NEW · ${padded} / ${result.total}`;
        } else {
          $("card-collect-tag").textContent = `${padded} / ${result.total}`;
        }
      }
    }
    requestAnimationFrame(resizeStage);
  } catch (error) {
    console.error(error);
    resetPack();
    message.textContent = "もう一度お試しください。";
  } finally {
    for (const animation of animations) animation.cancel();
    animations.length = 0;
    card.style.opacity = "";
  }
}

grip.onpointerdown = event => {
  if (drag || grip.tabIndex < 0 || event.button !== 0) return;
  event.preventDefault();
  motion++;
  pack.classList.remove("idle");
  drag = { id: event.pointerId, x: event.clientX, from: progress };
  try { grip.setPointerCapture(event.pointerId); } catch (_) {}
};

function moveGrip(event) {
  if (!drag || drag.id !== event.pointerId) return;
  setPull(drag.from + (event.clientX - drag.x) / 195);
}

function finishDrag(event) {
  if (!drag || drag.id !== event.pointerId) return;
  if (event.type === "pointerup") moveGrip(event);
  drag = null;
  if (event.type === "pointerup" && progress >= 0.93 && !draw.disabled) {
    openPack();
  } else {
    slideTo(0, 280);
    if (!draw.disabled) message.textContent = "最後まで引くと開きます。";
  }
}

grip.onpointermove = moveGrip;
grip.onpointerup = grip.onpointercancel = grip.onlostpointercapture = finishDrag;
grip.onkeydown = event => {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  openPack();
};

draw.onclick = () => {
  if (stage.dataset.state !== "done") {
    openPack();
    return;
  }
  triggerResetWithFade();
};

$("conditions").onchange = () => {
  if (stage.dataset.state === "ready") prepareNextPack();
  updateButton();
};
window.addEventListener("resize", () => {
  setPull(progress);
  resizeStage();
});

(function applyUrlMood() {
  const m = new URLSearchParams(location.search).get("mood");
  if (m && $("mood") && [...$("mood").options].some(o => o.value === m)) {
    $("mood").value = m;
  }
})();

$("ribbon-shadow").setAttribute("transform", "translate(2 4)");
resetPack();