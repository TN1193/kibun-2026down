function initMap() {
  const byId = id => document.getElementById(id);
  const tabExplore = byId("tab-explore");
  const tabCollection = byId("tab-collection");
  const paneExplore = byId("pane-explore");
  const paneCollection = byId("pane-collection");

  const detailBox = byId("spot-detail-box");
  const photoImg = byId("map-spot-photo");
  const fallbackIcon = byId("map-spot-icon");
  const metaLine = byId("map-spot-meta");
  const titleEl = byId("map-current");
  const addressEl = byId("map-spot-address");
  const descEl = byId("map-spot-desc");
  const missionEl = byId("map-spot-mission");
  const mapOpen = byId("map-open");
  const mapRoute = byId("map-route");
  const embedDetails = byId("gmap-embed-details");
  const mapFrame = byId("map-frame");

  const filtersEl = byId("category-buttons");
  const listEl = byId("spot-list");
  const placeCountEl = byId("place-count");

  const collectFoundNum = byId("collect-found-num");
  const collectTotalNum = byId("collect-total-num");
  const wardProgressList = byId("ward-progress-list");
  const wardZonesGroup = byId("svg-ward-zones");
  const wardBadgesLayer = byId("ward-badges-layer");

  const svg = byId("fukuoka-svg");
  const pinsLayer = byId("map-pins");
  const hoverTip = byId("map-hover-tip");
  const zoomInBtn = byId("zoom-in");
  const zoomOutBtn = byId("zoom-out");

  const svgNS = "http://www.w3.org/2000/svg";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  // 地図閲覧・クリック・?spot= では絶対に収集記録を増やさない（読み取り専用）
  const collected = typeof getCollectedIds === "function" ? getCollectedIds() : new Set();

  let currentMode = new URLSearchParams(location.search).get("mode") === "collection"
    ? "collection"
    : "explore";
  let currentCategory = "すべて";
  let selectedId = new URLSearchParams(location.search).get("spot") || null;
  let currentSpot = null;
  let hasShownOnce = false;
  let switchTimer = 0;
  let zoomLevel = 1;

  function formatTime(minutes) {
    if (minutes >= 60) return "徒歩60分以上";
    if (minutes >= 30) return "徒歩30分以上";
    return "徒歩約" + minutes + "分";
  }

  function showSpotPhoto(visible) {
    if (photoImg) {
      photoImg.hidden = !visible;
      photoImg.classList.toggle(
        "is-portrait",
        visible && photoImg.naturalHeight > photoImg.naturalWidth
      );
    }
    if (fallbackIcon) fallbackIcon.hidden = visible;
  }

  if (photoImg) {
    photoImg.onload = () => showSpotPhoto(true);
    photoImg.onerror = () => showSpotPhoto(false);
  }

  function updateEmbedIframe(spot) {
    if (!mapFrame || !spot) return;
    const query = encodeURIComponent(spot.mapQuery || (spot.name + " " + spot.address));
    const url = "https://maps.google.com/maps?q=" + query + "&output=embed";
    mapFrame.title = spot.name + "の地図";
    if (mapFrame.src !== url) mapFrame.src = url;
  }

  if (embedDetails) {
    embedDetails.addEventListener("toggle", () => {
      if (embedDetails.open && currentSpot) updateEmbedIframe(currentSpot);
    });
  }

  function showSpotDetail(spot) {
    if (!spot) return;
    const apply = () => {
      currentSpot = spot;
      selectedId = spot.id;
      const areaLabel = [...new Set([spot.ward, spot.area].filter(Boolean))].join("・");
      const budgetLabel = spot.budget === "paid" ? "少し予算あり" : "無料";
      const placeLabel = spot.placeType === "indoor" ? "屋内" : "屋外";

      if (metaLine) {
        metaLine.textContent = `${areaLabel} ｜ ${spot.category} ｜ ${formatTime(spot.minutes)} ｜ ${budgetLabel} ｜ ${placeLabel}`;
      }
      if (titleEl) titleEl.textContent = spot.name;
      if (addressEl) addressEl.textContent = spot.address;
      if (descEl) descEl.textContent = spot.description;
      if (missionEl) missionEl.textContent = spot.mission;
      if (fallbackIcon) fallbackIcon.textContent = spot.icon || "📍";

      if (mapOpen && typeof placeMapUrl === "function") {
        mapOpen.href = placeMapUrl(spot);
      }
      if (mapRoute && typeof placeRouteUrl === "function") {
        mapRoute.href = placeRouteUrl(spot);
      }

      showSpotPhoto(false);
      if (photoImg) {
        photoImg.alt = spot.name + "の写真";
        if (spot.photo) {
          photoImg.src = spot.photo;
          if (photoImg.complete && photoImg.naturalWidth > 0) showSpotPhoto(true);
        } else {
          photoImg.removeAttribute("src");
        }
      }

      if (embedDetails && embedDetails.open) {
        updateEmbedIframe(spot);
      }
      syncSelectedStates();
    };

    clearTimeout(switchTimer);
    if (hasShownOnce && detailBox && !reduced.matches) {
      detailBox.classList.add("is-switching");
      switchTimer = setTimeout(() => {
        apply();
        requestAnimationFrame(() => detailBox.classList.remove("is-switching"));
      }, 150);
    } else {
      hasShownOnce = true;
      apply();
    }
  }

  function syncSelectedStates() {
    if (listEl) {
      for (const row of listEl.querySelectorAll(".spot-row")) {
        const active = row.dataset.id === selectedId;
        row.classList.toggle("is-selected", active);
        row.setAttribute("aria-pressed", String(active));
      }
    }
    if (pinsLayer) {
      for (const pin of pinsLayer.querySelectorAll(".svg-pin")) {
        const active = currentMode === "explore" && pin.dataset.id === selectedId;
        pin.classList.toggle("is-active", active);
      }
    }
  }

  function getFilteredSpots() {
    return currentCategory === "すべて"
      ? spots
      : spots.filter(s => s.category === currentCategory);
  }

  function renderSpotList() {
    if (!listEl) return;
    const filtered = getFilteredSpots();
    if (placeCountEl) placeCountEl.textContent = `${filtered.length}件`;
    listEl.innerHTML = "";
    for (const spot of filtered) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "spot-row" + (spot.id === selectedId ? " is-selected" : "");
      btn.dataset.id = spot.id;
      btn.setAttribute("aria-pressed", String(spot.id === selectedId));

      const left = document.createElement("span");
      left.className = "spot-row-left";
      const strong = document.createElement("strong");
      strong.textContent = spot.name;
      const small = document.createElement("small");
      small.textContent = `${spot.ward}・${spot.area} ｜ ${formatTime(spot.minutes)}`;
      left.append(strong, small);
      btn.append(left);

      if (collected.has(spot.id)) {
        const badge = document.createElement("span");
        badge.className = "spot-row-badge";
        badge.textContent = "発見済";
        btn.append(badge);
      }

      btn.addEventListener("click", () => showSpotDetail(spot));
      listEl.append(btn);
    }
  }

  function renderCategoryFilters() {
    if (!filtersEl) return;
    const categories = ["すべて", ...new Set(spots.map(s => s.category))];
    filtersEl.innerHTML = "";
    for (const cat of categories) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-pill" + (cat === currentCategory ? " is-active" : "");
      btn.textContent = cat;
      btn.setAttribute("aria-pressed", String(cat === currentCategory));
      btn.addEventListener("click", () => {
        if (currentCategory === cat) return;
        currentCategory = cat;
        for (const el of filtersEl.children) {
          const active = el === btn;
          el.classList.toggle("is-active", active);
          el.setAttribute("aria-pressed", String(active));
        }
        renderSpotList();
        renderSvgPins();
      });
      filtersEl.append(btn);
    }
  }

  function showHoverTip(spot, locked) {
    if (!hoverTip) return;
    if (locked) {
      hoverTip.innerHTML = `未発見の場所<span>カードで出会うと点灯</span>`;
    } else {
      hoverTip.innerHTML = `${spot.name}<span>${spot.ward}・${spot.area}</span>`;
    }
    hoverTip.classList.add("is-visible");
    hoverTip.setAttribute("aria-hidden", "false");
  }

  function hideHoverTip() {
    if (!hoverTip) return;
    hoverTip.classList.remove("is-visible");
    hoverTip.setAttribute("aria-hidden", "true");
  }

  function renderSvgPins() {
    if (!pinsLayer) return;
    pinsLayer.innerHTML = "";
    const activeIds = new Set(getFilteredSpots().map(s => s.id));

    for (const spot of spots) {
      const isExplore = currentMode === "explore";
      const isFound = collected.has(spot.id);
      const isFilteredOut = isExplore && !activeIds.has(spot.id);

      const g = document.createElementNS(svgNS, "g");
      const cls = ["svg-pin"];
      if (isExplore) {
        if (isFilteredOut) cls.push("is-dim");
        if (spot.id === selectedId) cls.push("is-active");
      } else {
        cls.push(isFound ? "is-found" : "is-dim");
      }
      g.setAttribute("class", cls.join(" "));
      g.dataset.id = spot.id;
      g.setAttribute("tabindex", isExplore || isFound ? "0" : "-1");
      g.setAttribute("role", "button");
      g.setAttribute(
        "aria-label",
        isExplore || isFound
          ? `${spot.name}（${spot.ward}・${spot.area}）`
          : "未発見の場所"
      );

      const halo = document.createElementNS(svgNS, "circle");
      halo.setAttribute("class", "pin-halo");
      halo.setAttribute("cx", spot.mapX);
      halo.setAttribute("cy", spot.mapY);
      halo.setAttribute("r", "12");

      const hit = document.createElementNS(svgNS, "circle");
      hit.setAttribute("cx", spot.mapX);
      hit.setAttribute("cy", spot.mapY);
      hit.setAttribute("r", "13");
      hit.setAttribute("fill", "transparent");

      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("class", "pin-dot");
      dot.setAttribute("cx", spot.mapX);
      dot.setAttribute("cy", spot.mapY);
      dot.setAttribute("r", spot.id === selectedId && isExplore ? "6.2" : (isFound && !isExplore ? "5.2" : "4.2"));

      g.append(halo, hit, dot);

      const lockedInCollection = !isExplore && !isFound;
      g.addEventListener("mouseenter", () => showHoverTip(spot, lockedInCollection));
      g.addEventListener("mouseleave", hideHoverTip);
      g.addEventListener("focus", () => showHoverTip(spot, lockedInCollection));
      g.addEventListener("blur", hideHoverTip);

      const handleSelect = () => {
        if (lockedInCollection) return;
        if (!isExplore) {
          setMode("explore");
        }
        showSpotDetail(spot);
      };
      g.addEventListener("click", handleSelect);
      g.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleSelect();
        }
      });

      pinsLayer.append(g);
    }
  }

  function getWardStats() {
    const order = ["東区", "粕屋町", "糸島市", "太宰府市"];
    const map = new Map();
    for (const w of order) map.set(w, { ward: w, total: 0, found: 0 });
    for (const s of spots) {
      const w = s.ward || "東区";
      if (!map.has(w)) map.set(w, { ward: w, total: 0, found: 0 });
      const entry = map.get(w);
      entry.total++;
      if (collected.has(s.id)) entry.found++;
    }
    return [...map.values()].filter(x => x.total > 0);
  }

  function renderCollectionState() {
    const total = spots.length;
    const found = collected.size;
    const allComplete = found >= total && total > 0;

    if (collectFoundNum) collectFoundNum.textContent = String(found).padStart(2, "0");
    if (collectTotalNum) collectTotalNum.textContent = `/ ${total}`;

    const stats = getWardStats();
    if (wardProgressList) {
      wardProgressList.innerHTML = "";
      for (const item of stats) {
        const complete = item.found >= item.total;
        const row = document.createElement("div");
        row.className = "ward-row" + (complete ? " is-complete" : "");
        row.innerHTML = `
          <span class="ward-row-left">
            <img src="icons/${complete ? "tick" : "lock"}.svg" alt="">
            <span>${item.ward}</span>
          </span>
          <span class="ward-row-count">${item.found} / ${item.total}</span>
        `;
        wardProgressList.append(row);
      }
    }

    if (svg) {
      svg.classList.toggle("svg-all-lit", currentMode === "collection" && allComplete);
    }
    if (wardZonesGroup) {
      wardZonesGroup.style.display = currentMode === "collection" ? "" : "none";
      for (const item of stats) {
        const zoneEl = byId("zone-" + item.ward);
        if (zoneEl) {
          zoneEl.classList.toggle("is-complete", item.found >= item.total);
        }
      }
    }

    if (wardBadgesLayer) {
      wardBadgesLayer.hidden = currentMode !== "collection";
      wardBadgesLayer.innerHTML = "";
      const positions = {
        東区: { left: "64%", top: "36%" },
        粕屋町: { left: "73%", top: "68%" },
        糸島市: { left: "13%", top: "82%" },
        太宰府市: { left: "37%", top: "82%" }
      };
      for (const item of stats) {
        const pos = positions[item.ward];
        if (!pos) continue;
        const complete = item.found >= item.total;
        const badge = document.createElement("div");
        badge.className = "ward-map-badge" + (complete ? " is-complete" : "");
        badge.style.left = pos.left;
        badge.style.top = pos.top;
        badge.style.transform = "translate(-50%, -50%)";
        badge.innerHTML = `
          <strong><img src="icons/${complete ? "tick" : "lock"}.svg" alt="">${item.ward}</strong>
          <small>${item.found} / ${item.total}</small>
        `;
        wardBadgesLayer.append(badge);
      }
    }
  }

  function setMode(mode) {
    currentMode = mode;
    const isExplore = mode === "explore";
    if (tabExplore) {
      tabExplore.classList.toggle("is-active", isExplore);
      tabExplore.setAttribute("aria-selected", String(isExplore));
    }
    if (tabCollection) {
      tabCollection.classList.toggle("is-active", !isExplore);
      tabCollection.setAttribute("aria-selected", String(!isExplore));
    }
    if (paneExplore) paneExplore.hidden = !isExplore;
    if (paneCollection) paneCollection.hidden = isExplore;

    hideHoverTip();
    renderCollectionState();
    renderSvgPins();
  }

  function applyZoom() {
    if (!svg) return;
    svg.style.transform = zoomLevel === 1 ? "" : `scale(${zoomLevel.toFixed(2)})`;
  }

  if (zoomInBtn) {
    zoomInBtn.addEventListener("click", () => {
      zoomLevel = Math.min(1.6, zoomLevel + 0.2);
      applyZoom();
    });
  }
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener("click", () => {
      zoomLevel = Math.max(1, zoomLevel - 0.2);
      applyZoom();
    });
  }

  if (tabExplore) tabExplore.addEventListener("click", () => setMode("explore"));
  if (tabCollection) tabCollection.addEventListener("click", () => setMode("collection"));

  renderCategoryFilters();
  const initialSpot = spots.find(s => s.id === selectedId) || spots[0];
  showSpotDetail(initialSpot);
  renderSpotList();
  setMode(currentMode);
}

initMap();