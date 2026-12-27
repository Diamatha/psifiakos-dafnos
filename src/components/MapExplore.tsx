import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  LocateFixed,
  MapPin,
  Navigation,
  Search,
  Share2,
  X,
} from 'lucide-react';
import {
  CATEGORY_META,
  MAP_POIS,
  PoiItem,
  VILLAGE_CENTER,
} from '../data/villageData';
import { distanceKm, shareContent } from '../utils/liveData';

interface MapExploreProps {
  lang: 'el' | 'en';
  onToast: (msg: string) => void;
}

type LayerType = 'satellite' | 'topo' | 'street';

const TILE_LAYERS: Record<LayerType, { url: string; attribution: string; labelEl: string; labelEn: string }> = {
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles © Esri — World Imagery',
    labelEl: 'Δορυφορικός',
    labelEn: 'Satellite',
  },
  topo: {
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '© OpenStreetMap, SRTM | OpenTopoMap',
    labelEl: 'Τοπογραφικός',
    labelEn: 'Terrain',
  },
  street: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '© OpenStreetMap contributors',
    labelEl: 'Χάρτης',
    labelEn: 'Street',
  },
};

export const MapExplore: React.FC<MapExploreProps> = ({ lang, onToast }) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [layerType, setLayerType] = useState<LayerType>('satellite');
  const [selectedPoi, setSelectedPoi] = useState<PoiItem | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [showAllInList, setShowAllInList] = useState(false);
  const [userPos, setUserPos] = useState<{ lat: number; lng: number } | null>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    MAP_POIS.forEach((p) => counts.set(p.category, (counts.get(p.category) || 0) + 1));
    return Array.from(counts.entries());
  }, []);

  const filteredMapPois = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MAP_POIS.filter((p) => {
      const catOk = activeCategory === 'ALL' || p.category === activeCategory;
      const qOk = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [activeCategory, search]);

  const cardListPois = useMemo(() => {
    return showAllInList
      ? filteredMapPois
      : filteredMapPois.filter((p) => p.images.length > 0);
  }, [filteredMapPois, showAllInList]);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    const map = L.map(mapContainerRef.current, {
      center: [VILLAGE_CENTER.lat, VILLAGE_CENTER.lng],
      zoom: 15,
      zoomControl: false,
    });
    L.control.zoom({ position: 'bottomleft' }).addTo(map);
    const initialTile = L.tileLayer(TILE_LAYERS.satellite.url, {
      attribution: TILE_LAYERS.satellite.attribution,
      maxZoom: 19,
    }).addTo(map);
    const group = L.layerGroup().addTo(map);

    mapRef.current = map;
    tileLayerRef.current = initialTile;
    markersLayerRef.current = group;

    return () => {
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Switch tile layer
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const cfg = TILE_LAYERS[layerType];
    tileLayerRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: layerType === 'topo' ? 17 : 19,
    }).addTo(map);
  }, [layerType]);

  // Render markers
  useEffect(() => {
    const group = markersLayerRef.current;
    const map = mapRef.current;
    if (!group || !map) return;
    group.clearLayers();

    filteredMapPois.forEach((poi) => {
      const meta = CATEGORY_META[poi.category] || { icon: '📍', color: '#C8A45C' };
      const isActive = selectedPoi?.id === poi.id;
      const icon = L.divIcon({
        className: 'bg-transparent border-0',
        html: `<div class="dafnos-pin ${isActive ? 'active-pin' : ''}" style="background:${meta.color}"><span>${meta.icon}</span></div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 34],
        popupAnchor: [0, -34],
      });

      const marker = L.marker([poi.lat, poi.lng], { icon });
      marker.on('click', () => {
        setSelectedPoi(poi);
        setPhotoIdx(0);
        map.flyTo([poi.lat, poi.lng], Math.max(map.getZoom(), 16), { duration: 0.5 });
      });
      marker.bindTooltip(poi.name, { direction: 'top', offset: [0, -30] });
      marker.addTo(group);
    });
  }, [filteredMapPois, selectedPoi]);

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      onToast(lang === 'el' ? 'Η συσκευή δεν υποστηρίζει GPS.' : 'GPS not supported.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserPos(coords);
        const dist = distanceKm(coords.lat, coords.lng, VILLAGE_CENTER.lat, VILLAGE_CENTER.lng);
        onToast(
          lang === 'el'
            ? `Απόσταση από την πλατεία Δάφνου: ${dist.toFixed(1)} χλμ.`
            : `Distance from Dafnos square: ${dist.toFixed(1)} km`
        );
      },
      () => {
        onToast(lang === 'el' ? 'Δεν δόθηκε άδεια τοποθεσίας.' : 'Location permission denied.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const focusPoi = (poi: PoiItem) => {
    setSelectedPoi(poi);
    setPhotoIdx(0);
    mapRef.current?.flyTo([poi.lat, poi.lng], 16, { duration: 0.6 });
  };

  return (
    <div className="space-y-6 pb-6">
      {/* Header */}
      <div className="rounded-3xl border border-gold-500/30 bg-gradient-to-br from-charcoal to-obsidian p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="text-center lg:text-left">
            <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
              Ψηφιακός Ξεναγός
            </div>
            <h1 className="font-heritage text-[1.6rem] sm:text-3xl lg:text-4xl font-bold text-white leading-tight mt-1.5">
              Ανακαλύψτε τον{'\u00A0'}Δάφνο
            </h1>
            <p className="text-sm text-parchment/75 mt-2 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {MAP_POIS.length} σημεία στον δορυφορικό χάρτη με συντεταγμένες GPS, ιστορία,
              φωτογραφίες και οδηγίες πλοήγησης.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:flex lg:flex-wrap items-center gap-2 shrink-0 w-full max-w-md mx-auto lg:mx-0 lg:w-auto">
            <button
              type="button"
              onClick={handleLocateMe}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold-500/40 bg-gold-500/15 hover:bg-gold-500/25 px-3 py-2.5 sm:py-2 text-xs font-bold text-gold-300 transition-colors"
            >
              <LocateFixed className="w-4 h-4 shrink-0" />
              <span className="truncate">Απόσταση</span>
            </button>
            <button
              type="button"
              onClick={() => mapRef.current?.flyTo([VILLAGE_CENTER.lat, VILLAGE_CENTER.lng], 15, { duration: 0.5 })}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-3 py-2.5 sm:py-2 text-xs font-semibold text-parchment transition-colors"
            >
              <Compass className="w-4 h-4 text-gold-400 shrink-0" />
              <span className="truncate">Κέντρο Χωριού</span>
            </button>
          </div>
        </div>

        {/* Search & Category Chips */}
        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <div className="relative sm:w-64 shrink-0">
            <Search className="w-4 h-4 text-parchment/50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === 'el' ? 'Αναζήτηση σημείου...' : 'Search landmark...'}
              className="w-full rounded-xl border border-white/15 bg-obsidian pl-9 pr-3 py-2 text-sm text-white placeholder:text-parchment/45 focus:outline-none focus:border-gold-400"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveCategory('ALL')}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold border transition-colors ${
                activeCategory === 'ALL'
                  ? 'bg-gold-500 text-obsidian border-gold-400'
                  : 'bg-white/5 text-parchment/80 border-white/15 hover:border-gold-500/40'
              }`}
            >
              {lang === 'el' ? `Όλα (${MAP_POIS.length})` : `All (${MAP_POIS.length})`}
            </button>
            {categories.map(([cat, count]) => {
              const meta = CATEGORY_META[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                    activeCategory === cat
                      ? 'bg-gold-500 text-obsidian border-gold-400 font-bold'
                      : 'bg-white/5 text-parchment/80 border-white/15 hover:border-gold-500/40'
                  }`}
                >
                  {meta?.icon} {lang === 'el' ? cat : meta?.labelEn || cat} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Map Container */}
      <div className="relative rounded-3xl overflow-hidden border border-gold-500/35 shadow-2xl">
        <div ref={mapContainerRef} className="w-full h-[380px] sm:h-[470px] z-0" />

        {/* Map Layer Switcher */}
        <div className="absolute top-3 right-3 z-[400] flex items-center gap-1 rounded-xl border border-gold-500/35 bg-obsidian/90 backdrop-blur-md p-1 shadow-lg">
          <Layers className="w-3.5 h-3.5 text-gold-400 ml-1.5 mr-0.5 hidden sm:block" />
          {(['satellite', 'topo', 'street'] as LayerType[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setLayerType(key)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                layerType === key
                  ? 'bg-gold-500 text-obsidian'
                  : 'text-parchment/80 hover:text-white'
              }`}
            >
              {lang === 'el' ? TILE_LAYERS[key].labelEl : TILE_LAYERS[key].labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Landmarks Card Grid */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-2 text-center lg:text-left">
          <h2 className="font-heritage text-2xl font-bold text-white">
            {lang === 'el'
              ? `Σημεία ενδιαφέροντος (${cardListPois.length})`
              : `Landmarks (${cardListPois.length})`}
          </h2>
          {filteredMapPois.some((p) => p.images.length === 0) && (
            <button
              type="button"
              onClick={() => setShowAllInList((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                showAllInList
                  ? 'border-gold-400 bg-gold-500 text-obsidian font-bold'
                  : 'border-gold-500/35 bg-gold-500/10 hover:bg-gold-500/20 text-gold-300'
              }`}
            >
              {showAllInList
                ? lang === 'el'
                  ? `Μόνο με φωτογραφίες (${filteredMapPois.filter((p) => p.images.length > 0).length})`
                  : `With photos only (${filteredMapPois.filter((p) => p.images.length > 0).length})`
                : lang === 'el'
                ? `Εμφάνιση όλων των σημείων χάρτη (${filteredMapPois.length})`
                : `Show all map points (${filteredMapPois.length})`}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cardListPois.map((poi) => {
            const meta = CATEGORY_META[poi.category];
            const dist = userPos
              ? distanceKm(userPos.lat, userPos.lng, poi.lat, poi.lng)
              : null;
            return (
              <div
                key={poi.id}
                onClick={() => focusPoi(poi)}
                className="cursor-pointer group rounded-2xl border border-white/10 hover:border-gold-500/50 bg-charcoal overflow-hidden transition-all shadow-lg flex flex-col justify-between"
              >
                <div>
                  {poi.images[0] ? (
                    <div className="relative h-44 overflow-hidden bg-obsidian">
                      <img
                        src={poi.images[0]}
                        alt={poi.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {poi.images.length > 1 && (
                        <span className="absolute bottom-2 right-2 rounded-full bg-obsidian/80 backdrop-blur px-2 py-0.5 text-[11px] font-bold text-parchment">
                          📷 {poi.images.length}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="h-28 bg-gradient-to-br from-slatewarm to-obsidian flex items-center justify-center text-3xl">
                      {meta?.icon || '📍'}
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-gold-400">
                      <span>
                        {meta?.icon} {poi.category}
                      </span>
                      {dist !== null && <span>{dist.toFixed(1)} km</span>}
                    </div>
                    <h3 className="font-bold text-base text-white mt-1 group-hover:text-gold-300 transition-colors">
                      {poi.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-parchment/70 line-clamp-3 leading-relaxed">
                      {poi.desc}
                    </p>
                  </div>
                </div>
                <div className="px-4 pb-3.5 pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="text-gold-300 font-semibold">
                    {lang === 'el' ? 'Λεπτομέρειες & Χάρτης' : 'Details & Map'}
                  </span>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${poi.lat},${poi.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-parchment/75 hover:text-gold-300 font-semibold"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    GPS
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* POI Detail Modal */}
      {selectedPoi && (
        <div
          className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPoi(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-gold-500/40 bg-charcoal shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-3.5 bg-charcoal/95 backdrop-blur border-b border-white/10">
              <div className="text-xs font-bold text-gold-400">
                {CATEGORY_META[selectedPoi.category]?.icon} {selectedPoi.category}
              </div>
              <button
                type="button"
                onClick={() => setSelectedPoi(null)}
                aria-label="Κλείσιμο"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {selectedPoi.images.length > 0 && (
              <div className="relative bg-obsidian">
                <img
                  src={selectedPoi.images[photoIdx] || selectedPoi.images[0]}
                  alt={selectedPoi.name}
                  className="w-full max-h-[380px] object-contain mx-auto"
                />
                {selectedPoi.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoIdx((i) => (i - 1 + selectedPoi.images.length) % selectedPoi.images.length)
                      }
                      aria-label="Προηγούμενη"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-obsidian/80 hover:bg-obsidian text-white border border-white/15"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhotoIdx((i) => (i + 1) % selectedPoi.images.length)}
                      aria-label="Επόμενη"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-obsidian/80 hover:bg-obsidian text-white border border-white/15"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-obsidian/80 px-3 py-1 text-xs font-bold text-parchment">
                      {photoIdx + 1} / {selectedPoi.images.length}
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="p-6 space-y-4">
              <h3 className="font-heritage text-2xl sm:text-3xl font-bold text-white">
                {selectedPoi.name}
              </h3>
              <div className="flex flex-wrap items-center gap-3 text-xs text-parchment/65">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gold-400" />
                  {selectedPoi.lat.toFixed(5)}, {selectedPoi.lng.toFixed(5)}
                </span>
                {userPos && (
                  <span className="rounded-full bg-gold-500/15 px-2.5 py-0.5 text-gold-300 font-semibold">
                    {distanceKm(userPos.lat, userPos.lng, selectedPoi.lat, selectedPoi.lng).toFixed(1)} km
                  </span>
                )}
              </div>
              <p className="text-sm sm:text-base text-parchment/85 leading-relaxed">
                {selectedPoi.desc}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${selectedPoi.lat},${selectedPoi.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-bold text-sm px-4 py-2.5 transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  {lang === 'el' ? 'Οδηγίες Google Maps' : 'Directions in Google Maps'}
                </a>
                <button
                  type="button"
                  onClick={async () => {
                    const url = `https://www.google.com/maps?q=${selectedPoi.lat},${selectedPoi.lng}`;
                    const res = await shareContent(selectedPoi.name, selectedPoi.desc, url);
                    onToast(res === 'copied' ? 'Οι συντεταγμένες αντιγράφηκαν!' : 'Έτοιμο για κοινοποίηση!');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-gold-500/40 bg-white/5 hover:bg-gold-500/15 text-gold-300 font-bold text-sm px-4 py-2.5 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  {lang === 'el' ? 'Κοινοποίηση σημείου' : 'Share location'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
