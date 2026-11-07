const STORAGE_KEY = "nidatlas.listings.v1";
const STATUS = {
  saved: "À contacter",
  application: "Candidature envoyée",
  visit: "Visite prévue",
  waiting: "En attente",
  rejected: "Refusé",
  accepted: "Retenu 🎉",
};
const REGIONS = {
  france: ["fr"],
  europe: ["al", "ad", "at", "by", "be", "ba", "bg", "hr", "cy", "cz", "dk", "ee", "fi", "fr", "de", "gr", "hu", "is", "ie", "it", "xk", "lv", "li", "lt", "lu", "mt", "md", "mc", "me", "nl", "mk", "no", "pl", "pt", "ro", "ru", "sm", "rs", "sk", "si", "es", "se", "ch", "ua", "gb", "va"],
  asia: ["bn", "kh", "id", "la", "my", "mm", "ph", "sg", "th", "tl", "vn"],
};

const elements = {
  list: document.querySelector("#listing-list"),
  detail: document.querySelector("#detail-content"),
  search: document.querySelector("#search-input"),
  modal: document.querySelector("#listing-modal"),
  form: document.querySelector("#listing-form"),
  error: document.querySelector("#form-error"),
  saveButton: document.querySelector("#save-listing-button"),
  globeLoading: document.querySelector("#map-loading"),
  tooltip: document.querySelector("#map-tooltip"),
};

let listings = readListings();
let activeFilter = "all";
let activeRegion = "all";
let selectedId = null;
let sortNewestFirst = true;
let globe;
let countries = [];
let geocodeInProgress = false;
let lastGeocodeAt = 0;

function readListings() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(stored) ? stored.filter(isValidListing) : [];
  } catch {
    return [];
  }
}

function isValidListing(item) {
  return item && typeof item.id === "string" && typeof item.title === "string"
    && typeof item.address === "string" && Number.isFinite(item.lat) && Number.isFinite(item.lng);
}

function saveListings() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
  } catch {
    showFormError("Impossible d’enregistrer les changements dans ce navigateur. Vérifie l’espace de stockage disponible.");
  }
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function formatPrice(value, currency = "EUR") {
  if (!Number.isFinite(Number(value)) || Number(value) <= 0) return "Loyer non renseigné";
  try {
    return `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(Number(value))} ${currency === "EUR" ? "€" : currency}`;
  } catch {
    return `${value} ${currency}`;
  }
}

function countryCode(listing) {
  return (listing.countryCode || "").toLowerCase();
}

function isInRegion(listing, region) {
  if (region === "all") return true;
  return (REGIONS[region] || []).includes(countryCode(listing));
}

function visibleListings() {
  const query = elements.search.value.trim().toLocaleLowerCase("fr");
  return listings
    .filter((listing) => isInRegion(listing, activeRegion))
    .filter((listing) => {
      if (activeFilter === "application") return listing.status === "application";
      if (activeFilter === "visit") return listing.status === "visit";
      if (activeFilter === "favorite") return listing.favorite;
      return true;
    })
    .filter((listing) => !query || [listing.title, listing.address, listing.city, listing.country, listing.type]
      .some((value) => String(value || "").toLocaleLowerCase("fr").includes(query)))
    .sort((a, b) => sortNewestFirst ? b.createdAt - a.createdAt : a.createdAt - b.createdAt);
}

function renderStats() {
  document.querySelector("#stat-total").textContent = listings.length;
  document.querySelector("#nav-count").textContent = listings.length;
  document.querySelector("#heading-count").textContent = listings.length;
  document.querySelector("#filter-all-count").textContent = listings.length;
  document.querySelector("#stat-applications").textContent = listings.filter((item) => item.status === "application").length;
  document.querySelector("#stat-visits").textContent = listings.filter((item) => item.status === "visit").length;
}

function renderList() {
  const visible = visibleListings();
  if (!visible.length) {
    const hasFilters = listings.length > 0;
    elements.list.innerHTML = `
      <div class="empty-list">
        <span class="empty-illustration" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /><path d="M12 3v3" /></svg>
        </span>
        <strong>${hasFilters ? "Aucun résultat ici" : "Ta première piste t’attend"}</strong>
        <p>${hasFilters ? "Essaie un autre filtre ou une autre région." : "Ajoute une annonce repérée sur tes sites favoris. Elle apparaîtra ici et sur le globe."}</p>
      </div>`;
  } else {
    elements.list.innerHTML = visible.map((listing) => `
      <article class="listing-card ${selectedId === listing.id ? "active" : ""}" data-listing-id="${safeText(listing.id)}" tabindex="0" aria-label="${safeText(listing.title)}, ${safeText(listing.city || listing.country)}">
        <div class="listing-card-head">
          <span class="listing-thumb" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></svg>
          </span>
          <span class="listing-title-wrap"><span class="listing-title">${safeText(listing.title)}</span><span class="listing-location">${safeText([listing.city, listing.country].filter(Boolean).join(", ") || listing.address)}</span></span>
          <button type="button" class="favorite-toggle ${listing.favorite ? "active" : ""}" data-favorite-id="${safeText(listing.id)}" aria-label="${listing.favorite ? "Retirer des favoris" : "Ajouter aux favoris"}">${listing.favorite ? "♥" : "♡"}</button>
        </div>
        <div class="listing-meta"><span class="listing-rent">${safeText(formatPrice(listing.rent, listing.currency))}<small>${Number(listing.rent) > 0 ? " / mois" : ""}</small></span><span class="status-badge status-${safeText(listing.status)}">${safeText(STATUS[listing.status] || STATUS.saved)}</span></div>
      </article>`).join("");
  }
  renderStats();
  updateMarkers();
}

function renderDetail() {
  const listing = listings.find((item) => item.id === selectedId);
  if (!listing) {
    elements.detail.innerHTML = `
      <div class="detail-empty">
        <div class="detail-orbit" aria-hidden="true"><span class="orbit-ring"></span><span class="orbit-ring two"></span><span class="detail-house"><svg viewBox="0 0 40 40"><path d="m6 18 14-11 14 11v15H23v-9h-6v9H6z" /><path d="M3 19 20 5l17 14" /><circle cx="30" cy="12" r="3" /></svg></span></div>
        <h3>Un coup de cœur ?<br />Il a sa place ici.</h3>
        <p>Sélectionne un logement sur le globe ou ajoute une annonce pour voir les détails et faire avancer ta recherche.</p>
        <button type="button" class="detail-action" data-open-modal>+ Ajouter ma première piste</button>
      </div>`;
    return;
  }

  const statusOptions = Object.entries(STATUS).map(([key, label]) => `<option value="${key}" ${listing.status === key ? "selected" : ""}>${safeText(label)}</option>`).join("");
  elements.detail.innerHTML = `
    <div class="detail-full">
      <div class="detail-photo" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="m8 31 24-19 24 19v22H37V39H27v14H8z" /><path d="M4 32 32 9l28 23" /><path d="M46 20v-7h6v12" /><circle cx="48" cy="35" r="3" /></svg></div>
      <div class="detail-tag-row"><span class="detail-type">${safeText(listing.type || "Logement")} · Ajouté le ${new Date(listing.createdAt).toLocaleDateString("fr-FR")}</span><span class="status-badge status-${safeText(listing.status)}">${safeText(STATUS[listing.status] || STATUS.saved)}</span></div>
      <h3 class="detail-title">${safeText(listing.title)}</h3>
      <div class="detail-address"><svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg><span>${safeText(listing.address)}</span></div>
      <div class="detail-rent">${safeText(formatPrice(listing.rent, listing.currency))}<small>${Number(listing.rent) > 0 ? " / mois" : ""}</small></div>
      <div class="detail-controls">
        <select data-status-id="${safeText(listing.id)}" aria-label="Modifier le statut">${statusOptions}</select>
        <button type="button" class="detail-heart ${listing.favorite ? "active" : ""}" data-favorite-id="${safeText(listing.id)}" aria-label="${listing.favorite ? "Retirer des favoris" : "Ajouter aux favoris"}">${listing.favorite ? "♥" : "♡"}</button>
        <button type="button" class="detail-delete" data-delete-id="${safeText(listing.id)}" aria-label="Supprimer ce logement">×</button>
      </div>
      ${listing.notes ? `<p class="detail-notes">${safeText(listing.notes)}</p>` : ""}
      <a class="detail-link ${listing.url ? "" : "disabled"}" ${listing.url ? `href="${safeText(listing.url)}" target="_blank" rel="noopener noreferrer"` : "aria-disabled=\"true\""}>${listing.url ? "Ouvrir l’annonce ↗" : "Aucun lien ajouté"}</a>
    </div>`;
}

function renderAll() {
  renderList();
  renderDetail();
}

function updateMarkers() {
  if (!globe) return;
  const data = listings.map((listing) => ({ ...listing, lat: Number(listing.lat), lng: Number(listing.lng) }));
  globe.pointsData(data)
    .pointColor((point) => point.favorite ? "#f18198" : point.status === "accepted" ? "#4eb99a" : "#5975ed")
    .pointRadius((point) => point.id === selectedId ? 0.62 : 0.43)
    .pointAltitude((point) => point.id === selectedId ? 0.07 : 0.035);
}

function setSelected(id, focusMarker = true) {
  selectedId = id;
  renderAll();
  if (focusMarker && globe) {
    const listing = listings.find((item) => item.id === id);
    if (listing) globe.pointOfView({ lat: listing.lat, lng: listing.lng, altitude: 1.6 }, 900);
  }
}

function setRegion(region) {
  activeRegion = region;
  document.querySelectorAll(".region-pill").forEach((button) => button.classList.toggle("active", button.dataset.region === region));
  renderList();
  if (!globe) return;
  const points = listings.filter((listing) => isInRegion(listing, region));
  if (region === "france") globe.pointOfView({ lat: 46.5, lng: 2.2, altitude: 1.4 }, 900);
  else if (region === "europe") globe.pointOfView({ lat: 50, lng: 15, altitude: 1.8 }, 900);
  else if (region === "asia") globe.pointOfView({ lat: 8, lng: 112, altitude: 1.8 }, 900);
  else if (points.length) globe.pointOfView({ lat: points[0].lat, lng: points[0].lng, altitude: 2.1 }, 900);
  else globe.pointOfView({ lat: 20, lng: 5, altitude: 2.1 }, 900);
}

function showFormError(message) {
  elements.error.textContent = message;
  elements.error.classList.toggle("visible", Boolean(message));
}

function openModal() {
  elements.error.textContent = "";
  elements.error.classList.remove("visible");
  elements.modal.classList.add("open");
  elements.modal.setAttribute("aria-hidden", "false");
  window.setTimeout(() => elements.form.elements.title.focus(), 50);
}

function closeModal() {
  if (geocodeInProgress) return;
  elements.modal.classList.remove("open");
  elements.modal.setAttribute("aria-hidden", "true");
}

async function findAddress(address) {
  const wait = Math.max(0, 1000 - (Date.now() - lastGeocodeAt));
  if (wait) await new Promise((resolve) => window.setTimeout(resolve, wait));
  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("addressdetails", "1");
  url.searchParams.set("limit", "1");
  url.searchParams.set("q", address);
  lastGeocodeAt = Date.now();
  const response = await fetch(url, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error("Le service de localisation ne répond pas pour le moment.");
  const results = await response.json();
  if (!results.length) throw new Error("Adresse introuvable. Essaie avec la ville, le code postal et le pays.");
  const result = results[0];
  const addressDetails = result.address || {};
  const city = addressDetails.city || addressDetails.town || addressDetails.village || addressDetails.municipality || addressDetails.county || "";
  return {
    lat: Number(result.lat),
    lng: Number(result.lon),
    city,
    country: addressDetails.country || "",
    countryCode: addressDetails.country_code || "",
  };
}

async function handleSubmit(event) {
  event.preventDefault();
  if (geocodeInProgress) return;
  const formData = new FormData(elements.form);
  const title = String(formData.get("title") || "").trim();
  const address = String(formData.get("address") || "").trim();
  const rawUrl = String(formData.get("url") || "").trim();
  if (!title || !address) {
    showFormError("Renseigne au minimum le nom de l’annonce et son adresse.");
    return;
  }
  let link = "";
  if (rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Invalid URL protocol");
      link = parsed.href;
    } catch {
      showFormError("Le lien doit commencer par https:// ou http://.");
      return;
    }
  }

  geocodeInProgress = true;
  elements.saveButton.disabled = true;
  elements.saveButton.innerHTML = '<span class="loading-spinner"></span> Recherche de l’adresse…';
  showFormError("");
  try {
    const location = await findAddress(address);
    const listing = {
      id: crypto.randomUUID(),
      title,
      address,
      city: location.city,
      country: location.country,
      countryCode: location.countryCode,
      lat: location.lat,
      lng: location.lng,
      rent: Number(formData.get("rent")) || 0,
      currency: "EUR",
      type: String(formData.get("type") || "Appartement"),
      status: String(formData.get("status") || "saved"),
      url: link,
      notes: String(formData.get("notes") || "").trim(),
      favorite: false,
      createdAt: Date.now(),
    };
    listings.unshift(listing);
    saveListings();
    selectedId = listing.id;
    activeRegion = "all";
    document.querySelectorAll(".region-pill").forEach((button) => button.classList.toggle("active", button.dataset.region === "all"));
    elements.form.reset();
    closeModal();
    renderAll();
    if (globe) globe.pointOfView({ lat: listing.lat, lng: listing.lng, altitude: 1.5 }, 1200);
  } catch (error) {
    showFormError(error instanceof Error ? error.message : "Impossible de localiser cette adresse. Réessaie dans un instant.");
  } finally {
    geocodeInProgress = false;
    elements.saveButton.disabled = false;
    elements.saveButton.innerHTML = '<span class="plus-icon">+</span> Placer sur le globe';
  }
}

function toggleFavorite(id) {
  const listing = listings.find((item) => item.id === id);
  if (!listing) return;
  listing.favorite = !listing.favorite;
  saveListings();
  renderAll();
}

function handleListClick(event) {
  const favoriteButton = event.target.closest("[data-favorite-id]");
  if (favoriteButton) {
    event.stopPropagation();
    toggleFavorite(favoriteButton.dataset.favoriteId);
    return;
  }
  const card = event.target.closest("[data-listing-id]");
  if (card) setSelected(card.dataset.listingId);
}

function handleDetailChange(event) {
  const select = event.target.closest("[data-status-id]");
  if (!select) return;
  const listing = listings.find((item) => item.id === select.dataset.statusId);
  if (!listing || !STATUS[select.value]) return;
  listing.status = select.value;
  saveListings();
  renderAll();
}

function handleDetailClick(event) {
  const favorite = event.target.closest("[data-favorite-id]");
  if (favorite) {
    toggleFavorite(favorite.dataset.favoriteId);
    return;
  }
  const deleteButton = event.target.closest("[data-delete-id]");
  if (deleteButton) {
    const listing = listings.find((item) => item.id === deleteButton.dataset.deleteId);
    if (!listing || !window.confirm(`Supprimer « ${listing.title} » de ton carnet ?`)) return;
    listings = listings.filter((item) => item.id !== listing.id);
    selectedId = null;
    saveListings();
    renderAll();
  }
}

function exportData() {
  const blob = new Blob([JSON.stringify(listings, null, 2)], { type: "application/json" });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = "nidatlas-logements.json";
  link.click();
  URL.revokeObjectURL(downloadUrl);
}

async function initGlobe() {
  const GlobeFactory = window.Globe;
  if (!GlobeFactory) {
    elements.globeLoading.textContent = "Le globe n’a pas pu être chargé. Vérifie ta connexion internet.";
    return;
  }
  globe = GlobeFactory()(document.querySelector("#globeViz"))
    .backgroundColor("rgba(0,0,0,0)")
    .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg")
    .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
    .showAtmosphere(true)
    .atmosphereColor("#9aa9ff")
    .atmosphereAltitude(0.16)
    .showGraticules(false)
    .pointsData([])
    .pointLat("lat")
    .pointLng("lng")
    .pointAltitude(0.035)
    .pointRadius(0.43)
    .pointColor((point) => point.favorite ? "#f18198" : "#5975ed")
    .pointResolution(10)
    .pointsMerge(false)
    .onPointClick((point) => setSelected(point.id, false))
    .onPointHover((point) => {
      const tooltip = elements.tooltip;
      if (!point) {
        tooltip.style.display = "none";
        return;
      }
      tooltip.innerHTML = `<strong>${safeText(point.title)}</strong><br>${safeText(point.city || point.country)} · ${safeText(formatPrice(point.rent, point.currency))}`;
      tooltip.style.display = "block";
    })
    .width(document.querySelector(".globe-wrap").clientWidth)
    .height(document.querySelector(".globe-wrap").clientHeight);

  globe.controls().autoRotate = true;
  globe.controls().autoRotateSpeed = 0.32;
  globe.controls().enableDamping = true;
  globe.pointOfView({ lat: 22, lng: 6, altitude: 2.05 }, 0);

  try {
    const response = await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json");
    if (!response.ok) throw new Error("Données de la carte indisponibles");
    const topology = await response.json();
    countries = topojson.feature(topology, topology.objects.countries).features;
    globe.polygonsData(countries)
      .polygonCapColor(() => "rgba(102, 125, 220, 0.015)")
      .polygonSideColor(() => "rgba(110, 125, 210, 0.025)")
      .polygonStrokeColor(() => "rgba(104, 119, 190, 0.20)")
      .polygonAltitude(0.0015)
      .polygonLabel((country) => `<span style="font:600 11px 'DM Sans',sans-serif;color:#465174">${safeText(country.properties.name || "Région")}</span>`)
      .onPolygonHover((country) => {
        globe.polygonCapColor((polygon) => polygon === country ? "rgba(99, 120, 226, 0.16)" : "rgba(102, 125, 220, 0.015)");
      });
  } catch {
    elements.globeLoading.textContent = "Le fond de carte n’a pas pu être chargé. Les marqueurs restent disponibles.";
  } finally {
    window.setTimeout(() => elements.globeLoading.classList.add("hidden"), 400);
  }
  updateMarkers();
}

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-open-modal]")) openModal();
  if (event.target.closest("[data-close-modal]")) closeModal();
});
elements.modal.addEventListener("click", (event) => {
  if (event.target === elements.modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    elements.search.focus();
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "n") {
    event.preventDefault();
    openModal();
  }
});
elements.form.addEventListener("submit", handleSubmit);
elements.list.addEventListener("click", handleListClick);
elements.list.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-listing-id]")) {
    event.preventDefault();
    setSelected(event.target.dataset.listingId);
  }
});
elements.search.addEventListener("input", renderList);
elements.detail.addEventListener("change", handleDetailChange);
elements.detail.addEventListener("click", handleDetailClick);
document.querySelectorAll(".region-pill").forEach((button) => button.addEventListener("click", () => setRegion(button.dataset.region)));
document.querySelectorAll(".filter-chip").forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.statusFilter;
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip === button));
  renderList();
}));
document.querySelector("#sort-button").addEventListener("click", () => {
  sortNewestFirst = !sortNewestFirst;
  renderList();
});
document.querySelector("#reset-view").addEventListener("click", () => {
  setRegion("all");
  if (globe) globe.pointOfView({ lat: 22, lng: 6, altitude: 2.05 }, 900);
});
document.querySelector("#export-button").addEventListener("click", exportData);
window.addEventListener("resize", () => {
  if (globe) globe.width(document.querySelector(".globe-wrap").clientWidth).height(document.querySelector(".globe-wrap").clientHeight);
});

renderAll();
initGlobe();
