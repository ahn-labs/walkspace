const LEGACY_VISITED_KEY = "korean_arch_visited_v1";
const RECORDS_STORAGE_KEY = "korean_arch_records_v1";
const THEME_STORAGE_KEY = "korean_arch_theme_v1";
const LANG_STORAGE_KEY = "korean_arch_lang_v1";

// 상태
const state = {
  lang: loadLang(), // "ko" | "en"
  view: "grid", // "grid" | "map"
  search: "",
  award: "ALL",
  region: "ALL",
  visitedFilter: "ALL", // "ALL" | "VISITED" | "WISHLIST" | "UNVISITED"
  sort: "awardYear", // "awardYear" | "completedYear" | "name" | "distance"
  selectedMapId: BUILDINGS[0]?.id || null,
  userCoords: null // { lat, lng }
};

let records = loadRecords(); // { [id]: { visited, wishlist, date, note } }
let activeBuilding = null;
let galleryIndex = 0;
let toastTimer = null;
let isClosingFromPopstate = false;
let kakaoSdkPromise = null;
let kakaoMapInstance = null;
let kakaoMarkers = [];
let kakaoInfoWindow = null;
let shouldFitMapBounds = true;

// DOM 참조
const el = {
  header: document.querySelector(".header"),
  appTitle: document.querySelector(".brand h1"),
  appSubtitle: document.querySelector(".subtitle"),
  btnAwardsGuide: document.getElementById("btn-awards-guide"),
  btnLangToggle: document.getElementById("btn-lang-toggle"),
  btnThemeToggle: document.getElementById("btn-theme-toggle"),
  btnGrid: document.getElementById("btn-view-grid"),
  btnMap: document.getElementById("btn-view-map"),
  gridView: document.getElementById("grid-view"),
  mapView: document.getElementById("map-view"),
  emptyState: document.getElementById("empty-state"),
  emptyTitle: document.querySelector(".empty-title"),
  emptyDesc: document.querySelector(".empty-desc"),

  mapSidebar: document.getElementById("map-sidebar"),
  btnToggleMapList: document.getElementById("btn-toggle-map-list"),
  mapSidebarTitle: document.getElementById("map-sidebar-title"),
  mapBuildingList: document.getElementById("map-building-list"),
  kakaoMapContainer: document.getElementById("kakao-map-container"),
  kakaoSdkMap: document.getElementById("kakao-sdk-map"),
  kakaoMapPreview: document.getElementById("kakao-map-preview"),
  mapSelectedThumb: document.getElementById("map-selected-thumb"),
  mapSelectedInfo: document.getElementById("map-selected-info"),
  btnMapDetail: document.getElementById("btn-map-detail"),
  linkMapKakao: document.getElementById("link-map-kakao"),
  btnScrollTop: document.getElementById("btn-scroll-top"),

  searchInput: document.getElementById("search-input"),
  btnClearSearch: document.getElementById("btn-clear-search"),
  awardFilter: document.getElementById("award-filter"),
  regionFilter: document.getElementById("region-filter"),
  visitChips: document.getElementById("visit-chips"),
  sortSelect: document.getElementById("sort-select"),
  resultCount: document.getElementById("result-count"),
  visitedProgress: document.getElementById("visited-progress"),
  progressFill: document.getElementById("progress-fill"),
  btnExportRecords: document.getElementById("btn-export-records"),
  inputImportRecords: document.getElementById("input-import-records"),
  btnReset: document.getElementById("btn-reset-filters"),

  modal: document.getElementById("detail-modal"),
  btnCloseModal: document.getElementById("btn-close-modal"),
  modalHero: document.getElementById("modal-hero"),
  modalThumbs: document.getElementById("modal-thumbs"),
  modalAwards: document.getElementById("modal-awards"),
  modalTitle: document.getElementById("modal-title"),
  modalSubtitle: document.getElementById("modal-subtitle"),
  modalArchitect: document.getElementById("modal-architect"),
  modalYear: document.getElementById("modal-year"),
  modalAddress: document.getElementById("modal-address"),
  labelFromHere: document.getElementById("label-from-here"),
  modalDistanceInfo: document.getElementById("modal-distance-info"),
  modalDescription: document.getElementById("modal-description"),
  modalHighlight: document.getElementById("modal-highlight"),
  modalNoteHeading: document.getElementById("modal-note-heading"),
  inputVisitDate: document.getElementById("input-visit-date"),
  inputVisitNote: document.getElementById("input-visit-note"),
  btnModalVisited: document.getElementById("btn-modal-visited"),
  btnModalWish: document.getElementById("btn-modal-wish"),
  linkPhotos: document.getElementById("link-photos"),
  linkNaver: document.getElementById("link-naver"),
  linkKakao: document.getElementById("link-kakao"),

  guideModal: document.getElementById("guide-modal"),
  btnCloseGuide: document.getElementById("btn-close-guide"),
  guideTitle: document.getElementById("guide-title"),
  guideSubtitle: document.getElementById("guide-subtitle"),
  guideList: document.getElementById("guide-list"),

  toast: document.getElementById("toast"),
  infoLabels: document.querySelectorAll(".info-grid dt"),
  detailHeadings: document.querySelectorAll(".detail-block h3")
};

function t() {
  return UI_TEXT[state.lang] || UI_TEXT.ko;
}

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.add("hidden"), 2300);
}

function loadLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "ko" || saved === "en") return saved;
  } catch {}
  return "ko";
}

// 기록 저장/불러오기 (기존 visited Set 자동 마이그레이션)
function loadRecords() {
  try {
    const raw = localStorage.getItem(RECORDS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") return parsed;
    }
    const legacyRaw = localStorage.getItem(LEGACY_VISITED_KEY);
    const migrated = {};
    if (legacyRaw) {
      const ids = JSON.parse(legacyRaw);
      if (Array.isArray(ids)) {
        for (const id of ids) {
          migrated[id] = { visited: true, wishlist: false, date: "", note: "" };
        }
      }
      localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(migrated));
    }
    return migrated;
  } catch {
    return {};
  }
}

function saveRecords() {
  localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records));
}

function getRecord(id) {
  if (!records[id]) {
    records[id] = { visited: false, wishlist: false, date: "", note: "" };
  }
  return records[id];
}

function isVisited(id) {
  return Boolean(records[id]?.visited);
}

function isWishlisted(id) {
  return Boolean(records[id]?.wishlist);
}

function toggleVisited(id) {
  const rec = getRecord(id);
  rec.visited = !rec.visited;
  if (rec.visited && !rec.date) {
    rec.date = new Date().toISOString().slice(0, 10);
  }
  saveRecords();
  render();
  if (activeBuilding && activeBuilding.id === id) {
    updateModalRecordUI(id);
  }
}

function toggleWishlist(id) {
  const rec = getRecord(id);
  rec.wishlist = !rec.wishlist;
  saveRecords();
  render();
  if (activeBuilding && activeBuilding.id === id) {
    updateModalRecordUI(id);
  }
}

function updateModalRecordUI(id) {
  const dict = t();
  const rec = getRecord(id);

  el.btnModalVisited.classList.toggle("visited", rec.visited);
  el.btnModalVisited.textContent = rec.visited ? dict.visitDone : dict.visitCheck;

  el.btnModalWish.classList.toggle("active", rec.wishlist);
  el.btnModalWish.textContent = rec.wishlist ? dict.wishDone : dict.wishAdd;

  el.inputVisitDate.value = rec.date || "";
  el.inputVisitNote.value = rec.note || "";
}

function updateVisitedProgress() {
  const total = BUILDINGS.length;
  const done = BUILDINGS.filter((b) => isVisited(b.id)).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  el.visitedProgress.textContent = t().visitedProgress(done, total, pct);
  el.progressFill.style.width = `${pct}%`;
}

// GPS 거리 계산 (Haversine)
function calcDistanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getDistanceText(building) {
  if (!state.userCoords) return "";
  const km = calcDistanceKm(state.userCoords.lat, state.userCoords.lng, building.lat, building.lng);
  return km < 1 ? `${Math.round(km * 1000)}m` : `${km.toFixed(1)}km`;
}

// 도로 계수 기반 자동차 예상 거리 및 소요 시간 계산
function estimateDriving(building) {
  if (!state.userCoords) return null;
  const straightKm = calcDistanceKm(state.userCoords.lat, state.userCoords.lng, building.lat, building.lng);
  const roadKm = Math.max(0.2, straightKm * 1.28);
  const avgSpeed = roadKm < 10 ? 25 : roadKm < 40 ? 45 : 75; // km/h
  const totalMin = Math.max(3, Math.round((roadKm / avgSpeed) * 60));

  const dict = t();
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  let timeText = "";
  if (h > 0 && m > 0) timeText = `${dict.hourUnit(h)} ${dict.minUnit(m)}`;
  else if (h > 0) timeText = dict.hourUnit(h);
  else timeText = dict.minUnit(m);

  return {
    roadKm: roadKm < 10 ? roadKm.toFixed(1) : String(Math.round(roadKm)),
    timeText
  };
}

function updateModalDistanceUI(building) {
  const dict = t();
  el.labelFromHere.textContent = dict.labelFromHere;
  el.modalDistanceInfo.innerHTML = "";

  const est = estimateDriving(building);
  if (!est) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "inline-gps-btn";
    btn.textContent = dict.btnCalcDistance;
    btn.addEventListener("click", () => requestNearbyLocation());
    el.modalDistanceInfo.appendChild(btn);
    return;
  }

  const main = document.createElement("span");
  main.className = "drive-estimate";
  main.textContent = dict.driveEstimate(est.roadKm, est.timeText);

  const sub = document.createElement("span");
  sub.className = "drive-sub";
  sub.textContent = dict.driveNote;

  el.modalDistanceInfo.appendChild(main);
  el.modalDistanceInfo.appendChild(sub);
}

function requestNearbyLocation() {
  const dict = t();
  if (!navigator.geolocation) {
    showToast(dict.gpsError);
    return;
  }
  showToast(dict.gpsLoading);
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      state.sort = "distance";
      el.sortSelect.value = "distance";
      showToast(dict.gpsReady);
      render();
      if (activeBuilding && !el.modal.classList.contains("hidden")) {
        updateModalDistanceUI(activeBuilding);
      }
    },
    () => {
      showToast(dict.gpsError);
    },
    { enableHighAccuracy: false, timeout: 8000 }
  );
}

// 다국어 적용
function applyLanguage(lang) {
  state.lang = lang === "en" ? "en" : "ko";
  localStorage.setItem(LANG_STORAGE_KEY, state.lang);
  document.documentElement.setAttribute("lang", state.lang);

  const dict = t();
  document.title = dict.pageTitle;
  el.appTitle.textContent = dict.appTitle;
  el.appSubtitle.textContent = dict.appSubtitle;
  el.btnAwardsGuide.title = dict.awardsGuideBtn;
  el.btnAwardsGuide.setAttribute("aria-label", dict.awardsGuideBtn);
  el.btnLangToggle.textContent = state.lang === "en" ? "한" : "EN";
  el.btnThemeToggle.textContent = getCurrentTheme() === "dark" ? "☀️" : "🌙";
  el.btnThemeToggle.title = getCurrentTheme() === "dark" ? dict.themeLight : dict.themeDark;
  el.btnGrid.textContent = dict.viewGrid;
  el.btnMap.textContent = dict.viewMap;
  el.searchInput.placeholder = dict.searchPlaceholder;
  el.btnClearSearch.setAttribute("aria-label", dict.clearSearch);
  el.btnExportRecords.title = dict.btnBackup;
  el.btnExportRecords.setAttribute("aria-label", dict.btnBackup);
  el.inputImportRecords.parentElement.title = dict.btnRestore;
  el.inputImportRecords.parentElement.setAttribute("aria-label", dict.btnRestore);
  el.btnReset.textContent = dict.resetFilters;
  el.emptyTitle.textContent = dict.emptyTitle;
  el.emptyDesc.textContent = dict.emptyDesc;
  el.mapSidebarTitle.textContent = dict.mapSidebarTitle;
  el.btnMapDetail.textContent = dict.mapDetailBtn;
  el.linkMapKakao.textContent = dict.mapOpenGoogle;

  // 방문 여부 선택 필터 칩 번역
  const chipLabels = {
    ALL: dict.visitedAll,
    VISITED: dict.visitedOnly,
    WISHLIST: dict.wishlistOnly,
    UNVISITED: dict.unvisitedOnly
  };
  el.visitChips.querySelectorAll(".visit-chip").forEach((btn) => {
    btn.textContent = chipLabels[btn.dataset.value] || btn.textContent;
  });

  // 정렬 옵션 번역
  el.sortSelect.options[0].textContent = dict.sortAwardYear;
  el.sortSelect.options[1].textContent = dict.sortCompletedYear;
  el.sortSelect.options[2].textContent = dict.sortName;
  el.sortSelect.options[3].textContent = dict.sortDistance;

  // 모달 고정 라벨 번역
  if (el.infoLabels.length >= 3) {
    el.infoLabels[0].textContent = dict.labelArchitect;
    el.infoLabels[1].textContent = dict.labelCompleted;
    el.infoLabels[2].textContent = dict.labelLocation;
  }
  if (el.detailHeadings.length >= 2) {
    el.detailHeadings[0].textContent = dict.labelDescription;
    el.detailHeadings[1].textContent = dict.labelHighlight;
  }
  el.modalNoteHeading.textContent = dict.noteHeading;
  el.inputVisitNote.placeholder = dict.notePlaceholder;
  el.linkPhotos.textContent = dict.btnMorePhotos;
  el.linkNaver.textContent = dict.btnNaver;
  el.linkKakao.textContent = dict.btnKakao;

  renderAwardsGuide();
  populateFilters();
  render();
  if (activeBuilding && !el.modal.classList.contains("hidden")) {
    openModal(activeBuilding);
  }
}

// 건축상 안내 모달
function renderAwardsGuide() {
  const dict = t();
  el.guideTitle.textContent = dict.guideTitle;
  el.guideSubtitle.textContent = dict.guideSubtitle;
  const items = AWARD_GUIDE[state.lang] || AWARD_GUIDE.ko;
  el.guideList.innerHTML = items
    .map(
      (item) => `
      <div class="guide-item">
        <strong>🏆 ${escapeHtml(item.name)}</strong>
        <span class="guide-org">${escapeHtml(item.org)}</span>
        <p>${escapeHtml(item.desc)}</p>
      </div>`
    )
    .join("");
}

// 테마 전환
function getCurrentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  const dict = t();
  el.btnThemeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  el.btnThemeToggle.title = theme === "dark" ? dict.themeLight : dict.themeDark;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildPhotoSearchUrl(building) {
  const name = state.lang === "en" ? building.englishName : building.name;
  const suffix = state.lang === "en" ? " architecture Korea" : " 건축물";
  return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(name + suffix)}`;
}

function buildFallbackHtml(building) {
  const tr = getBuildingText(building, state.lang);
  return `
    <div class="media-fallback">
      <span>🏛️</span>
      <strong>${escapeHtml(tr.name)}</strong>
      <a class="photo-search-link" href="${buildPhotoSearchUrl(building)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${escapeHtml(t().photoSearch)}</a>
    </div>
  `;
}

function buildKakaoMapUrl(building) {
  return `https://map.kakao.com/link/map/${encodeURIComponent(building.name)},${building.lat},${building.lng}`;
}

function buildKakaoDirectionsUrl(building) {
  return `https://map.kakao.com/link/to/${encodeURIComponent(building.name)},${building.lat},${building.lng}`;
}

function createCardBadgesRight(building) {
  const group = document.createElement("div");
  group.className = "card-badges-right";
  const dict = t();

  const wishBtn = document.createElement("button");
  const wished = isWishlisted(building.id);
  wishBtn.type = "button";
  wishBtn.className = `wish-pill ${wished ? "active" : ""}`;
  wishBtn.textContent = wished ? "★" : "☆";
  wishBtn.title = wished ? dict.wishTitleRemove : dict.wishTitleAdd;
  wishBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleWishlist(building.id);
  });

  const visitBtn = document.createElement("button");
  const done = isVisited(building.id);
  visitBtn.type = "button";
  visitBtn.className = `visit-pill ${done ? "visited" : ""}`;
  visitBtn.textContent = done ? dict.visitDone : dict.visitCheck;
  visitBtn.title = done ? dict.visitTitleRemove : dict.visitTitleAdd;
  visitBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleVisited(building.id);
  });

  group.appendChild(wishBtn);
  group.appendChild(visitBtn);
  return group;
}

function createMediaElement(building) {
  const wrap = document.createElement("div");
  wrap.className = "card-media";
  const tr = getBuildingText(building, state.lang);

  if (!building.photo) {
    wrap.innerHTML = buildFallbackHtml(building);
  } else {
    const img = document.createElement("img");
    img.src = building.photo;
    img.alt = tr.name;
    img.loading = "eager";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    let retried = false;
    img.addEventListener("error", () => {
      // 일시적인 네트워크 지연/429 제한 시 1회 자동 재시도 후 다음 사진으로 폴백
      if (!retried) {
        retried = true;
        setTimeout(() => {
          const photos = getBuildingPhotos(building);
          const nextUrl = photos.length > 1 ? photos[1] : building.photo;
          img.src = nextUrl;
        }, 900);
        return;
      }
      wrap.innerHTML = buildFallbackHtml(building);
      const pill = document.createElement("span");
      pill.className = "region-pill";
      pill.textContent = tr.region;
      wrap.appendChild(pill);
      wrap.appendChild(createCardBadgesRight(building));
    });
    wrap.appendChild(img);
  }

  const pill = document.createElement("span");
  pill.className = "region-pill";
  pill.textContent = tr.region;

  wrap.appendChild(pill);
  wrap.appendChild(createCardBadgesRight(building));
  return wrap;
}

// 필터 옵션 초기화 (현재 언어 반영)
function populateFilters() {
  const dict = t();
  const prevAward = state.award;
  const prevRegion = state.region;

  const awards = new Set();
  const regions = new Set();

  for (const b of BUILDINGS) {
    regions.add(b.region);
    for (const a of b.awards) awards.add(a.category);
  }

  el.awardFilter.innerHTML = `<option value="ALL">${escapeHtml(dict.allAwards)}</option>`;
  const preferredOrder = [
    "한국건축문화대상",
    "한국건축가협회상",
    "서울특별시 건축상",
    "부산다운 건축상",
    "대구광역시 건축상",
    "경상북도 건축문화상",
    "제주건축문화대상",
    "김수근건축상"
  ];
  const sortedAwards = [...awards].sort((a, b) => {
    const ia = preferredOrder.indexOf(a);
    const ib = preferredOrder.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b, "ko");
  });
  for (const award of sortedAwards) {
    const opt = document.createElement("option");
    opt.value = award;
    opt.textContent = state.lang === "en" ? (AWARD_CAT_EN[award] || award) : award;
    el.awardFilter.appendChild(opt);
  }
  el.awardFilter.value = prevAward;

  el.regionFilter.innerHTML = `<option value="ALL">${escapeHtml(dict.allRegions)}</option>`;
  for (const group of REGION_GROUPS) {
    const present = group.members.some((m) => regions.has(m));
    if (!present) continue;
    const opt = document.createElement("option");
    opt.value = group.key;
    opt.textContent = state.lang === "en" ? group.en : group.label;
    el.regionFilter.appendChild(opt);
  }
  el.regionFilter.value = prevRegion;
}

function getLatestAwardYear(building) {
  let max = 0;
  for (const a of building.awards || []) {
    const m = String(a.label).match(/\b(19|20)\d{2}\b/);
    if (m) max = Math.max(max, Number(m[0]));
  }
  return max || building.completedYear || 0;
}

function getFilteredBuildings() {
  const q = state.search.trim().toLowerCase();

  const list = BUILDINGS.filter((b) => {
    if (state.region !== "ALL") {
      const group = REGION_GROUPS.find((g) => g.key === state.region);
      if (group) {
        if (!group.members.includes(b.region)) return false;
      } else if (b.region !== state.region) {
        return false;
      }
    }
    if (state.award !== "ALL" && !b.awards.some((a) => a.category === state.award)) return false;
    if (state.visitedFilter === "VISITED" && !isVisited(b.id)) return false;
    if (state.visitedFilter === "WISHLIST" && !isWishlisted(b.id)) return false;
    if (state.visitedFilter === "UNVISITED" && isVisited(b.id)) return false;

    if (q) {
      const tr = getBuildingText(b, "en");
      const hay = [
        b.name,
        b.englishName,
        b.region,
        b.address,
        b.architect,
        b.summary,
        tr.name,
        tr.region,
        tr.architect,
        tr.summary,
        records[b.id]?.note || "",
        ...b.awards.map((a) => a.label),
        ...b.awards.map((a) => translateAwardLabel(a.label, "en"))
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });

  if (state.sort === "awardYear") {
    list.sort((a, b) => getLatestAwardYear(b) - getLatestAwardYear(a));
  } else if (state.sort === "completedYear") {
    list.sort((a, b) => b.completedYear - a.completedYear);
  } else if (state.sort === "name") {
    list.sort((a, b) => {
      const na = getBuildingText(a, state.lang).name;
      const nb = getBuildingText(b, state.lang).name;
      return na.localeCompare(nb, state.lang === "en" ? "en" : "ko");
    });
  } else if (state.sort === "distance" && state.userCoords) {
    list.sort(
      (a, b) =>
        calcDistanceKm(state.userCoords.lat, state.userCoords.lng, a.lat, a.lng) -
        calcDistanceKm(state.userCoords.lat, state.userCoords.lng, b.lat, b.lng)
    );
  }

  return list;
}

// 카드 그리드 렌더링
function renderGrid(list) {
  el.gridView.innerHTML = "";

  if (list.length === 0) {
    el.emptyState.classList.remove("hidden");
    return;
  }

  el.emptyState.classList.add("hidden");

  for (const b of list) {
    const tr = getBuildingText(b, state.lang);
    const awardLabel = translateAwardLabel(b.awards[0]?.label || "", state.lang);
    const dist = getDistanceText(b);
    const distHtml = dist ? `<span class="distance-pill">${dist}</span>` : "";
    const rec = records[b.id];
    const notePreview =
      rec && (rec.note || rec.date)
        ? `<p class="card-note-preview">📝 ${rec.date ? `[${escapeHtml(rec.date)}] ` : ""}${escapeHtml(rec.note || "")}</p>`
        : "";

    const card = document.createElement("article");
    card.className = `card ${isVisited(b.id) ? "is-visited" : ""}`;
    card.addEventListener("click", () => openModal(b));

    card.appendChild(createMediaElement(b));

    const body = document.createElement("div");
    body.className = "card-body";
    body.innerHTML = `
      <p class="card-award">🏆 ${escapeHtml(awardLabel)}${distHtml}</p>
      <h2 class="card-title">${escapeHtml(tr.name)}</h2>
      <p class="card-meta">${escapeHtml(tr.architect)} · ${b.completedYear}</p>
      <p class="card-summary">${escapeHtml(tr.summary)}</p>
      ${notePreview}
    `;

    card.appendChild(body);
    el.gridView.appendChild(card);
  }
}

function getKakaoJsKey() {
  return String(window.WALKSPACE_CONFIG?.kakaoJsKey || "").trim();
}

function loadKakaoSdk(key) {
  if (window.kakao && window.kakao.maps && window.kakao.maps.LatLng) {
    return Promise.resolve();
  }
  if (kakaoSdkPromise) return kakaoSdkPromise;

  kakaoSdkPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(key)}&autoload=false`;
    script.async = true;
    script.onload = () => {
      if (window.kakao && window.kakao.maps) {
        window.kakao.maps.load(() => resolve());
      } else {
        reject(new Error("kakao sdk missing"));
      }
    };
    script.onerror = () => reject(new Error("kakao sdk load error"));
    document.head.appendChild(script);
  });

  return kakaoSdkPromise;
}

function centerKakaoMap(list, selected) {
  if (!kakaoMapInstance || !window.kakao?.maps) return;

  const isMobile = window.innerWidth <= 640;
  const levelOffset = isMobile ? 1 : 0;

  kakaoMapInstance.relayout();

  if (shouldFitMapBounds) {
    shouldFitMapBounds = false;
    const regionGroup = state.region !== "ALL"
      ? REGION_GROUPS.find((g) => g.key === state.region)
      : null;

    if (list.length === 1) {
      kakaoMapInstance.setCenter(new window.kakao.maps.LatLng(list[0].lat, list[0].lng));
      kakaoMapInstance.setLevel(5 + levelOffset);
    } else if (regionGroup && regionGroup.center && !state.search.trim()) {
      kakaoMapInstance.setCenter(
        new window.kakao.maps.LatLng(regionGroup.center.lat, regionGroup.center.lng)
      );
      kakaoMapInstance.setLevel(regionGroup.center.level + levelOffset);
    } else if (list.length > 1) {
      if (state.region === "ALL" && state.award === "ALL" && state.visitedFilter === "ALL" && !state.search.trim()) {
        kakaoMapInstance.setCenter(new window.kakao.maps.LatLng(36.35, 127.8));
        kakaoMapInstance.setLevel(isMobile ? 13 : 12);
      } else {
        const bounds = new window.kakao.maps.LatLngBounds();
        for (const b of list) {
          bounds.extend(new window.kakao.maps.LatLng(b.lat, b.lng));
        }
        kakaoMapInstance.setBounds(bounds, 40, 40, 40, 40);
      }
    }
  } else if (selected) {
    const targetPos = new window.kakao.maps.LatLng(selected.lat, selected.lng);
    kakaoMapInstance.setLevel(6);
    kakaoMapInstance.setCenter(targetPos);
  }
}

function renderKakaoSdkPins(list, selected) {
  if (!kakaoMapInstance || !window.kakao?.maps) return;

  for (const m of kakaoMarkers) m.setMap(null);
  kakaoMarkers = [];

  if (!kakaoInfoWindow) {
    kakaoInfoWindow = new window.kakao.maps.InfoWindow({ removable: true });
  }

  for (const b of list) {
    const pos = new window.kakao.maps.LatLng(b.lat, b.lng);
    const marker = new window.kakao.maps.Marker({
      position: pos,
      map: kakaoMapInstance,
      title: getBuildingText(b, state.lang).name
    });

    window.kakao.maps.event.addListener(marker, "click", () => {
      state.selectedMapId = b.id;
      shouldFitMapBounds = false;
      const tr = getBuildingText(b, state.lang);
      const awardLabel = translateAwardLabel(b.awards[0]?.label || "", state.lang);
      el.mapSelectedThumb.innerHTML = b.photo
        ? `<img src="${escapeHtml(b.photo)}" alt="${escapeHtml(tr.name)}" referrerpolicy="no-referrer" />`
        : "🏛️";
      const d = getDistanceText(b);
      el.mapSelectedInfo.innerHTML = `
        <strong>${escapeHtml(tr.name)}${isVisited(b.id) ? ` <span class="map-visited-badge">${escapeHtml(t().visitShort)}</span>` : ""}</strong>
        <span>${escapeHtml(tr.region)}${d ? " · " + d : ""} · ${escapeHtml(tr.address)}</span>
      `;
      el.btnMapDetail.onclick = () => openModal(b);
      el.linkMapKakao.href = buildKakaoMapUrl(b);
      el.mapBuildingList.querySelectorAll(".map-building-item").forEach((item) => {
        item.classList.toggle("active", item.dataset.id === b.id);
      });

      const wrap = document.createElement("div");
      wrap.className = "kakao-popup";
      wrap.innerHTML = `<strong>${escapeHtml(tr.name)}</strong><span>${escapeHtml(tr.region)} · ${escapeHtml(awardLabel)}</span>`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = t().mapDetailBtn;
      btn.addEventListener("click", () => openModal(b));
      wrap.appendChild(btn);
      kakaoInfoWindow.setContent(wrap);
      kakaoInfoWindow.open(kakaoMapInstance, marker);
    });

    kakaoMarkers.push(marker);
  }

  // 모바일 flex/order 레이아웃 계산이 끝난 뒤 중심·레벨 적용
  requestAnimationFrame(() => {
    setTimeout(() => centerKakaoMap(list, selected), 180);
  });
}

// 카카오맵 뷰 렌더링
function renderKakaoMapView(list) {
  if (list.length === 0) {
    el.mapView.classList.add("hidden");
    el.emptyState.classList.remove("hidden");
    return;
  }

  el.emptyState.classList.add("hidden");
  el.mapView.classList.remove("hidden");

  let selected = list.find((b) => b.id === state.selectedMapId);
  if (!selected) {
    selected = list[0];
    state.selectedMapId = selected.id;
  }

  const dict = t();

  el.mapBuildingList.innerHTML = list
    .map((b) => {
      const tr = getBuildingText(b, state.lang);
      const awardLabel = translateAwardLabel(b.awards[0]?.label || "", state.lang);
      const badge = isVisited(b.id) ? `<span class="map-visited-badge">${escapeHtml(dict.visitShort)}</span>` : "";
      const dist = getDistanceText(b);
      const distPart = dist ? ` · ${dist}` : "";
      return `<li>
        <button class="map-building-item ${b.id === selected.id ? "active" : ""}" data-id="${escapeHtml(b.id)}">
          <strong>${escapeHtml(tr.name)}${badge}</strong>
          <span>${escapeHtml(tr.region)}${distPart} · ${escapeHtml(awardLabel)}</span>
        </button>
      </li>`;
    })
    .join("");

  const selTr = getBuildingText(selected, state.lang);
  const kakaoMapUrl = buildKakaoMapUrl(selected);
  const kakaoDirUrl = buildKakaoDirectionsUrl(selected);

  // 선택된 건물 썸네일 + 요약 갱신
  el.mapSelectedThumb.innerHTML = selected.photo
    ? `<img src="${escapeHtml(selected.photo)}" alt="${escapeHtml(selTr.name)}" referrerpolicy="no-referrer" />`
    : "🏛️";
  const selDist = getDistanceText(selected);
  const selDistPart = selDist ? ` · ${selDist}` : "";
  el.mapSelectedInfo.innerHTML = `
    <strong>${escapeHtml(selTr.name)}${isVisited(selected.id) ? ` <span class="map-visited-badge">${escapeHtml(dict.visitShort)}</span>` : ""}</strong>
    <span>${escapeHtml(selTr.region)}${selDistPart} · ${escapeHtml(selTr.address)}</span>
  `;
  el.mapSidebarTitle.textContent = `${dict.mapSidebarTitle} (${list.length})`;
  el.btnMapDetail.onclick = () => openModal(selected);
  el.linkMapKakao.href = kakaoMapUrl;

  const key = getKakaoJsKey();
  if (key) {
    el.kakaoMapContainer.classList.add("sdk-active");
    el.kakaoMapPreview.classList.add("hidden");
    el.kakaoSdkMap.classList.remove("hidden");

    loadKakaoSdk(key)
      .then(() => {
        if (!kakaoMapInstance) {
          kakaoMapInstance = new window.kakao.maps.Map(el.kakaoSdkMap, {
            center: new window.kakao.maps.LatLng(selected.lat, selected.lng),
            level: 12
          });
        }
        kakaoMapInstance.relayout();
        renderKakaoSdkPins(list, selected);
      })
      .catch(() => {
        el.kakaoMapContainer.classList.remove("sdk-active");
        el.kakaoSdkMap.classList.add("hidden");
        el.kakaoMapPreview.classList.remove("hidden");
      });
    return;
  }

  // 앱 키 미설정 시 안내 카드 표시
  el.kakaoMapContainer.classList.remove("sdk-active");
  el.kakaoSdkMap.classList.add("hidden");
  el.kakaoMapPreview.classList.remove("hidden");

  const awardLabel = translateAwardLabel(selected.awards[0]?.label || "", state.lang);
  el.kakaoMapPreview.innerHTML = `
    <div class="kakao-preview-media">
      ${selected.photo ? `<img src="${escapeHtml(selected.photo)}" alt="${escapeHtml(selTr.name)}" referrerpolicy="no-referrer" />` : buildFallbackHtml(selected)}
    </div>
    <div class="kakao-preview-body">
      <p class="card-award">🏆 ${escapeHtml(awardLabel)}</p>
      <h3>${escapeHtml(selTr.name)}</h3>
      <p class="kakao-preview-addr">📍 ${escapeHtml(selTr.address)}</p>
      <p class="kakao-preview-coords">${selected.lat.toFixed(4)}, ${selected.lng.toFixed(4)}</p>
      <div class="kakao-btn-row">
        <a class="btn btn-kakao" href="${kakaoMapUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.mapKakaoView)}</a>
        <a class="btn btn-ghost" href="${kakaoDirUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.mapKakaoDir)}</a>
      </div>
      <p class="kakao-key-note">💡 ${escapeHtml(dict.mapKakaoNote)}</p>
    </div>
  `;
}

// 최상단 이동 플로팅 버튼 및 헤더 압축 상태 갱신 (떨림 방지 히스테리시스)
function updateScrollTopButton() {
  const y = window.scrollY;
  const isScrolled = el.header.classList.contains("scrolled");
  if (!isScrolled && y > 80) {
    el.header.classList.add("scrolled");
  } else if (isScrolled && y < 16) {
    el.header.classList.remove("scrolled");
  }
  const show = state.view === "grid" && y > 360;
  el.btnScrollTop.classList.toggle("hidden", !show);
}

// 보기 전환
function setView(view) {
  state.view = view;
  const isGrid = view === "grid";

  el.btnGrid.classList.toggle("active", isGrid);
  el.btnGrid.setAttribute("aria-selected", String(isGrid));
  el.btnMap.classList.toggle("active", !isGrid);
  el.btnMap.setAttribute("aria-selected", String(!isGrid));

  el.gridView.classList.toggle("hidden", !isGrid);
  el.mapView.classList.toggle("hidden", isGrid);

  if (!isGrid) {
    shouldFitMapBounds = true;
  }

  render();
}

// 모달 갤러리
function getBuildingPhotos(building) {
  if (Array.isArray(building.photos) && building.photos.length > 0) {
    return building.photos.filter(Boolean);
  }
  return building.photo ? [building.photo] : [];
}

function renderModalGallery(building) {
  const photos = getBuildingPhotos(building);
  const tr = getBuildingText(building, state.lang);

  el.modalHero.innerHTML = "";
  el.modalThumbs.innerHTML = "";

  if (photos.length === 0) {
    el.modalHero.innerHTML = buildFallbackHtml(building);
    el.modalThumbs.classList.add("hidden");
    return;
  }

  if (galleryIndex >= photos.length) galleryIndex = 0;
  if (galleryIndex < 0) galleryIndex = photos.length - 1;

  const img = document.createElement("img");
  img.src = photos[galleryIndex];
  img.alt = `${tr.name} (${galleryIndex + 1}/${photos.length})`;
  img.referrerPolicy = "no-referrer";
  img.addEventListener("error", () => {
    el.modalHero.innerHTML = buildFallbackHtml(building);
  });
  el.modalHero.appendChild(img);

  if (photos.length > 1) {
    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "gallery-nav prev";
    prevBtn.textContent = "‹";
    prevBtn.setAttribute("aria-label", "Previous photo");
    prevBtn.addEventListener("click", () => {
      galleryIndex--;
      renderModalGallery(building);
    });

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "gallery-nav next";
    nextBtn.textContent = "›";
    nextBtn.setAttribute("aria-label", "Next photo");
    nextBtn.addEventListener("click", () => {
      galleryIndex++;
      renderModalGallery(building);
    });

    const counter = document.createElement("span");
    counter.className = "gallery-counter";
    counter.textContent = `${galleryIndex + 1} / ${photos.length}`;

    el.modalHero.appendChild(prevBtn);
    el.modalHero.appendChild(nextBtn);
    el.modalHero.appendChild(counter);

    el.modalThumbs.classList.remove("hidden");
    photos.forEach((url, idx) => {
      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className = `gallery-thumb ${idx === galleryIndex ? "active" : ""}`;
      thumbBtn.addEventListener("click", () => {
        galleryIndex = idx;
        renderModalGallery(building);
      });
      const thumbImg = document.createElement("img");
      thumbImg.src = url;
      thumbImg.alt = `${tr.name} ${idx + 1}`;
      thumbImg.loading = "lazy";
      thumbImg.referrerPolicy = "no-referrer";
      thumbBtn.appendChild(thumbImg);
      el.modalThumbs.appendChild(thumbBtn);
    });
  } else {
    el.modalThumbs.classList.add("hidden");
  }
}

// 모달
function openModal(building) {
  activeBuilding = building;
  galleryIndex = 0;
  const tr = getBuildingText(building, state.lang);

  renderModalGallery(building);

  el.modalAwards.innerHTML = building.awards
    .map((a) => `<span class="award-badge">🏆 ${escapeHtml(translateAwardLabel(a.label, state.lang))}</span>`)
    .join("");

  el.modalTitle.textContent = tr.name;
  el.modalSubtitle.textContent = tr.subtitle;
  el.modalArchitect.textContent = tr.architect;
  el.modalYear.textContent = t().yearSuffix(building.completedYear);
  el.modalAddress.textContent = tr.address;
  el.modalDescription.textContent = tr.description;
  el.modalHighlight.textContent = tr.highlight;

  updateModalDistanceUI(building);
  updateModalRecordUI(building.id);

  const query = encodeURIComponent(`${building.name} ${building.address}`);
  el.linkPhotos.href = buildPhotoSearchUrl(building);
  el.linkNaver.href = `https://map.naver.com/p/search/${query}`;
  el.linkKakao.href = `https://map.kakao.com/link/to/${encodeURIComponent(building.name)},${building.lat},${building.lng}`;

  el.modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  if (!history.state || history.state.modal !== "detail") {
    history.pushState({ modal: "detail", id: building.id }, "");
  }
}

function closeModal(fromPopstate = false) {
  if (el.modal.classList.contains("hidden")) return;
  el.modal.classList.add("hidden");
  document.body.style.overflow = "";

  if (!fromPopstate && history.state && history.state.modal === "detail") {
    isClosingFromPopstate = true;
    history.back();
  }
}

function openGuideModal() {
  renderAwardsGuide();
  el.guideModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  if (!history.state || history.state.modal !== "guide") {
    history.pushState({ modal: "guide" }, "");
  }
}

function closeGuideModal(fromPopstate = false) {
  if (el.guideModal.classList.contains("hidden")) return;
  el.guideModal.classList.add("hidden");
  document.body.style.overflow = "";

  if (!fromPopstate && history.state && history.state.modal === "guide") {
    isClosingFromPopstate = true;
    history.back();
  }
}

// 전체 갱신
function render() {
  const list = getFilteredBuildings();
  el.resultCount.textContent = t().resultCount(list.length);
  updateVisitedProgress();

  const hasFilter =
    Boolean(state.search.trim()) ||
    state.award !== "ALL" ||
    state.region !== "ALL" ||
    state.visitedFilter !== "ALL";
  el.btnReset.classList.toggle("hidden", !hasFilter);

  if (state.view === "grid") {
    renderGrid(list);
  } else {
    renderKakaoMapView(list);
  }
  updateScrollTopButton();
}

// 모바일 갤러리 스와이프 지원
let touchStartX = 0;
el.modalHero.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0]?.screenX || 0;
}, { passive: true });

el.modalHero.addEventListener("touchend", (e) => {
  if (!activeBuilding) return;
  const endX = e.changedTouches[0]?.screenX || 0;
  const diff = touchStartX - endX;
  if (Math.abs(diff) < 40) return;
  const photos = getBuildingPhotos(activeBuilding);
  if (photos.length <= 1) return;
  galleryIndex += diff > 0 ? 1 : -1;
  renderModalGallery(activeBuilding);
}, { passive: true });

// 이벤트 연결
// 브라우저/모바일 뒤로가기 버튼으로 팝업 닫기
window.addEventListener("popstate", () => {
  if (isClosingFromPopstate) {
    isClosingFromPopstate = false;
    return;
  }
  if (!el.modal.classList.contains("hidden")) {
    closeModal(true);
  } else if (!el.guideModal.classList.contains("hidden")) {
    closeGuideModal(true);
  }
});

el.btnAwardsGuide.addEventListener("click", openGuideModal);
el.btnCloseGuide.addEventListener("click", () => closeGuideModal(false));
el.guideModal.addEventListener("click", (e) => {
  if (e.target === el.guideModal) {
    closeGuideModal(false);
  }
});

el.btnLangToggle.addEventListener("click", () => {
  applyLanguage(state.lang === "ko" ? "en" : "ko");
});

el.btnThemeToggle.addEventListener("click", () => {
  applyTheme(getCurrentTheme() === "dark" ? "light" : "dark");
});

el.btnGrid.addEventListener("click", () => setView("grid"));
el.btnMap.addEventListener("click", () => setView("map"));

el.btnExportRecords.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(records, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `walk-the-space-records-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(t().backupDone);
});

el.inputImportRecords.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("invalid");
      records = { ...records, ...parsed };
      saveRecords();
      render();
      showToast(t().restoreDone);
    } catch {
      showToast(t().restoreError);
    } finally {
      el.inputImportRecords.value = "";
    }
  };
  reader.readAsText(file);
});

el.btnToggleMapList.addEventListener("click", () => {
  if (window.innerWidth <= 640) {
    el.mapSidebar.classList.toggle("open");
  }
});

el.mapBuildingList.addEventListener("click", (e) => {
  const btn = e.target.closest(".map-building-item");
  if (!btn) return;
  state.selectedMapId = btn.dataset.id;
  shouldFitMapBounds = false;
  if (window.innerWidth <= 640) {
    el.mapSidebar.classList.remove("open");
  }
  renderKakaoMapView(getFilteredBuildings());
});

window.addEventListener("scroll", updateScrollTopButton, { passive: true });
window.addEventListener("resize", () => {
  if (state.view === "map" && kakaoMapInstance) {
    kakaoMapInstance.relayout();
  }
});
el.btnScrollTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

el.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  shouldFitMapBounds = true;
  el.btnClearSearch.classList.toggle("hidden", !state.search);
  render();
});

el.btnClearSearch.addEventListener("click", () => {
  state.search = "";
  shouldFitMapBounds = true;
  el.searchInput.value = "";
  el.btnClearSearch.classList.add("hidden");
  render();
});

el.awardFilter.addEventListener("change", (e) => {
  state.award = e.target.value;
  shouldFitMapBounds = true;
  render();
});

el.regionFilter.addEventListener("change", (e) => {
  state.region = e.target.value;
  shouldFitMapBounds = true;
  render();
});

el.visitChips.addEventListener("click", (e) => {
  const btn = e.target.closest(".visit-chip");
  if (!btn) return;
  state.visitedFilter = btn.dataset.value;
  el.visitChips.querySelectorAll(".visit-chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.value === state.visitedFilter);
  });
  shouldFitMapBounds = true;
  render();
});

el.sortSelect.addEventListener("change", (e) => {
  if (e.target.value === "distance" && !state.userCoords) {
    requestNearbyLocation();
    return;
  }
  state.sort = e.target.value;
  render();
});

el.btnReset.addEventListener("click", () => {
  state.search = "";
  state.award = "ALL";
  state.region = "ALL";
  state.visitedFilter = "ALL";
  shouldFitMapBounds = true;
  el.searchInput.value = "";
  el.awardFilter.value = "ALL";
  el.regionFilter.value = "ALL";
  el.visitChips.querySelectorAll(".visit-chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.value === "ALL");
  });
  el.btnClearSearch.classList.add("hidden");
  render();
});

el.btnModalVisited.addEventListener("click", () => {
  if (!activeBuilding) return;
  toggleVisited(activeBuilding.id);
});

el.btnModalWish.addEventListener("click", () => {
  if (!activeBuilding) return;
  toggleWishlist(activeBuilding.id);
});

el.inputVisitDate.addEventListener("change", (e) => {
  if (!activeBuilding) return;
  const rec = getRecord(activeBuilding.id);
  rec.date = e.target.value;
  if (rec.date && !rec.visited) rec.visited = true;
  saveRecords();
  render();
  updateModalRecordUI(activeBuilding.id);
});

el.inputVisitNote.addEventListener("input", (e) => {
  if (!activeBuilding) return;
  const rec = getRecord(activeBuilding.id);
  rec.note = e.target.value;
  saveRecords();
  render();
});

el.btnCloseModal.addEventListener("click", () => closeModal(false));
el.modal.addEventListener("click", (e) => {
  if (e.target === el.modal) closeModal(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!el.guideModal.classList.contains("hidden")) {
      closeGuideModal(false);
    } else if (!el.modal.classList.contains("hidden")) {
      closeModal(false);
    }
  } else if (!el.modal.classList.contains("hidden") && activeBuilding) {
    if (e.key === "ArrowLeft") {
      galleryIndex--;
      renderModalGallery(activeBuilding);
    } else if (e.key === "ArrowRight") {
      galleryIndex++;
      renderModalGallery(activeBuilding);
    }
  }
});

// Service Worker 등록 (오프라인 지원)
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

// 시작
applyTheme(getCurrentTheme());
applyLanguage(state.lang);
