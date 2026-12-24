'use strict';

// Only load Leaflet and map tiles after the visitor requests the interactive map.
function loadAsset(tag, attributes) {
  return new Promise((resolve, reject) => {
    const element = document.createElement(tag);
    Object.assign(element, attributes, { crossOrigin: 'anonymous', onload: resolve, onerror: reject });
    document.head.append(element);
  });
}

async function loadLeaflet() {
  const base = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.';
  await Promise.all([
    loadAsset('link', {
      rel: 'stylesheet', href: base + 'css',
      integrity: 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='
    }),
    loadAsset('script', {
      src: base + 'js',
      integrity: 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='
    })
  ]);
}

function initializeMap(container, onFailure) {
  const markers = [
    [43.509437, 5.440008, 'Cabinet dentaire · 45 rue Pascal Fieschi'],
    [43.5103656, 5.4409125, 'Parking · avenue Fortuné Ferrini'],
    [43.5095141, 5.4386997, 'Parking · route des Milles'],
    [43.5104053, 5.4431628, 'Parking de covoiturage du CREPS']
  ];
  const map = L.map(container, { scrollWheelZoom: false });
  map.fitBounds(markers.map(([lat, lng]) => [lat, lng]), { padding: [32, 32], maxZoom: 17 });
  const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  });
  tiles.once('load', () => {
    if (!container.querySelector('.leaflet-tile-loaded')) onFailure();
  });
  tiles.addTo(map);
  markers.forEach(([lat, lng, title], index) => {
    const icon = L.divIcon({
      className: index ? 'marker' : 'marker office',
      html: index ? 'P' : '45',
      iconSize: [30, 30]
    });
    L.marker([lat, lng], { title, icon }).addTo(map).bindPopup(title);
  });
  return map;
}

function setupMap() {
  const button = document.querySelector('.map-toggle');
  const plan = document.querySelector('.plan');
  const container = document.querySelector('#map');
  const status = document.querySelector('.map-status');
  let map;

  function showMap(visible) {
    plan.hidden = visible;
    container.hidden = !visible;
    button.setAttribute('aria-expanded', String(visible));
    button.querySelector('span').textContent = visible
      ? 'Revenir au plan de stationnement' : 'Afficher la carte interactive';
  }

  function unavailable() {
    map?.remove();
    map = null;
    showMap(false);
    status.textContent = 'Carte indisponible. Le plan de stationnement reste accessible hors ligne.';
  }

  button.addEventListener('click', async () => {
    if (map) {
      showMap(container.hidden);
      if (!container.hidden) map.invalidateSize();
      return;
    }
    button.disabled = true;
    status.textContent = 'Chargement de la carte…';
    try {
      if (!window.L) await loadLeaflet();
      status.textContent = '';
      showMap(true);
      map = initializeMap(container, unavailable);
    } catch {
      unavailable();
    } finally {
      button.disabled = false;
    }
  });
}

setupMap();
