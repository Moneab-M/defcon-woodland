/**
 * Interactive Site Map Component
 *
 * Description:
 * Displays the conservation site using an interactive Leaflet map, styled in the
 * "Rooted" woodland theme and localized via Localized Page & Tree Text Lookup.
 *
 * Author: Patrick Gosse (A00463761) | Multilingual & Theme: DEFCON
 * Course: CSCI 3428 – Software Engineering
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 201], [ID 410]
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polygon,
  Polyline,
  Tooltip,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { defaultIcon } from "../leaflet-icon";
import { usePageText } from "../context/LanguageContext";
import { useText } from "../i18n/useText";
import NarrationButton from "../Components/NarrationButton";
import TreeNearbyPrompt from "../Components/TreeNearbyPrompt";
import ImmersiveTrail from "../Components/ImmersiveTrail";
import { getTreeByMapPoiId } from "../talkingTrees/trees";
import SectionAudioButton from "../Components/SectionAudioButton";
import { getSectionAudioId } from "../audio/sectionAudio";
import { usePrerecordedAudio } from "../context/PrerecordedAudioContext";

const COORDS = {
  dock: [44.620807, -63.914325],
  birchForest: [44.62464, -63.920329],
  labyrinthEntrance: [44.624081, -63.919488],
  naturalBurial: [44.62506, -63.921247],
  farmhouse: [44.62643, -63.923172],
  entrance: [44.626556, -63.923382],
};

const POINTS = {
  trailhead: COORDS.entrance,
  farmhouseFoundation: COORDS.farmhouse,
  well: [44.6256, -63.9224],
  sittingArea: COORDS.naturalBurial,
  yellowBirch: COORDS.birchForest,
  labyrinthEntrance: COORDS.labyrinthEntrance,
  dock: COORDS.dock,
};

const SITE_BOUNDS_COORDS = [
  [44.6235, -63.9255],
  [44.6235, -63.9185],
  [44.6277, -63.9185],
  [44.6277, -63.9255],
];

const REWILDING_COORDS = [
  [44.6248, -63.9237],
  [44.6248, -63.9204],
  [44.6269, -63.9204],
  [44.6269, -63.9237],
];

const PATH_COORDS = [
  POINTS.trailhead,
  POINTS.farmhouseFoundation,
  POINTS.well,
  POINTS.sittingArea,
  POINTS.yellowBirch,
  POINTS.labyrinthEntrance,
];

const TALKING_TREE_POI_CONFIG = [
  { id: "trailhead", position: POINTS.trailhead },
  { id: "farmhouse", position: POINTS.farmhouseFoundation },
  { id: "well", position: POINTS.well },
  { id: "sittingArea", position: POINTS.sittingArea },
  { id: "yellowBirch", position: POINTS.yellowBirch },
];

const emojiIcon = (emoji) =>
  L.divIcon({
    html: `
      <div aria-hidden="true" style="
        font-size: 18px;
        color: var(--woodland-text);
        background: var(--woodland-control);
        border: 2px solid var(--woodland-border);
        border-radius: 50%;
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;

      ">
        ${emoji}
      </div>
    `,
    className: "emoji-marker",
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });

const ICONS = {
  trailhead: emojiIcon("T"),
  farmhouse: emojiIcon("F"),
  well: emojiIcon("W"),
  sittingArea: emojiIcon("S"),
  yellowBirch: emojiIcon("B"),
  labyrinth: emojiIcon("L"),
};

function NamedMarker({ name, ...props }) {
  const markerRef = useRef(null);
  useEffect(() => {
    const marker = markerRef.current?.getElement();
    marker?.setAttribute("title", name);
    marker?.setAttribute("aria-label", name);
  }, [name]);
  return <Marker ref={markerRef} title={name} alt={name} {...props} />;
}

function distanceInMeters(a, b) {
  const la = L.latLng(a[0], a[1]);
  const lb = L.latLng(b[0], b[1]);
  return la.distanceTo(lb);
}

function MapInstance({ onReady }) {
  const instance = useMap();
  useEffect(() => { onReady(instance); }, [instance, onReady]);
  return null;
}

// Pure proximity calculation: the existing approximate POIs are unchanged.
export function nearestMapPoi(lat, lng) {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  let closest = null;
  for (const poi of TALKING_TREE_POI_CONFIG) {
    const distance = distanceInMeters([lat, lng], poi.position);
    if (distance <= 3 && (!closest || distance < closest.distance)) {
      closest = { id: poi.id, distance };
    }
  }
  return closest;
}

export default function MapView() {
  const { pageText, getTreeText, language } = usePageText("map");
  const t = useText();

  const [map, setMap] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [statusKey, setStatusKey] = useState("defaultStatus");
  const [nearestPoi, setNearestPoi] = useState(null);
  const { activeId, stop, toggleMikmaqSpeech } = usePrerecordedAudio();
  const poiAudioId = nearestPoi && getSectionAudioId("map", nearestPoi.id);
  const [openPoiId, setOpenPoiId] = useState(null);
  const [dismissedTreeId, setDismissedTreeId] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [trailActive, setTrailActive] = useState(false);
  const gpsWatchRef = useRef(null);
  const gpsRunRef = useRef(0);
  const siteBoundsRef = useRef(null);

  useEffect(() => {
    siteBoundsRef.current = L.latLngBounds(SITE_BOUNDS_COORDS);
  }, []);

  // Invalidate pending callbacks, including those from a stopped or older request.
  const clearGps = () => {
    gpsRunRef.current += 1;
    if (gpsWatchRef.current !== null) {
      navigator.geolocation?.clearWatch?.(gpsWatchRef.current);
      gpsWatchRef.current = null;
    }
  };
  useEffect(() => () => {
    gpsRunRef.current += 1;
    if (gpsWatchRef.current !== null) navigator.geolocation?.clearWatch?.(gpsWatchRef.current);
    gpsWatchRef.current = null;
  }, []);

  const stopTracking = () => {
    setTrailActive(false);
    clearGps();
    setTracking(false);
    setUserLocation(null);
    setNearestPoi(null);
    setStatusKey("defaultStatus");
  };

  const handleLocateUser = () => {
    clearGps();
    setUserLocation(null);
    setNearestPoi(null);
    setTracking(false);
    const gps = navigator.geolocation;
    if (!gps) {
      setTrailActive(false);
      setStatusKey("gpsUnsupported");
      return;
    }
    const run = gpsRunRef.current;
    let first = true;
    setTracking(true);
    setStatusKey("locating");
    const onPosition = (pos) => {
      if (gpsRunRef.current !== run) return;
      const { latitude, longitude } = pos.coords;
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return;
      const loc = [latitude, longitude];
      setUserLocation(loc);
      setNearestPoi(nearestMapPoi(latitude, longitude));
      setStatusKey("locationFound");
      if (first) {
        first = false;
        if (map && siteBoundsRef.current?.contains(loc)) {
          map.flyTo(loc, 18, { duration: 1.2 });
        }
      }
    };
    const onError = () => {
      if (gpsRunRef.current !== run) return;
      clearGps();
      setTrailActive(false);
      setTracking(false);
      setUserLocation(null);
      setNearestPoi(null);
      setStatusKey("gpsError");
    };
    const options = { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 };
    try {
      if (typeof gps.watchPosition === "function") {
        const watch = gps.watchPosition(onPosition, onError, options);
        // Some test doubles call the error callback synchronously.
        if (gpsRunRef.current === run) gpsWatchRef.current = watch;
        else gps.clearWatch?.(watch);
      } else {
        gps.getCurrentPosition(onPosition, onError, options);
      }
    } catch {
      onError();
    }
  };

  // A language change ends automatic narration and GPS for this session.
  const previousLanguage = useRef(language);
  useLayoutEffect(() => {
    if (previousLanguage.current !== language) {
      previousLanguage.current = language;
      if (trailActive) stopTracking();
    }
  }, [language, trailActive]);

  const handleReturnToSiteMap = () => {
    if (map && siteBoundsRef.current) {
      map.flyToBounds(siteBoundsRef.current, {
        duration: 1.0,
        paddingTopLeft: [40, 40],
        paddingBottomRight: [40, 40],
      });
    }
  };

  useLayoutEffect(() => () => {
    if (language === "mic" && poiAudioId) stop(poiAudioId);
  }, [language, poiAudioId, stop]);

  const siteBounds = siteBoundsRef.current || L.latLngBounds(SITE_BOUNDS_COORDS);
  const initialCenter = [44.6255, -63.9222];

  // Localized Tree & POI lookups
  const dockText = getTreeText("dock") || {};
  const trailheadText = getTreeText("trailhead") || {};
  const farmhouseText = getTreeText("farmhouse") || {};
  const wellText = getTreeText("well") || {};
  const sittingAreaText = getTreeText("sittingArea") || {};
  const yellowBirchText = getTreeText("yellowBirch") || {};
  const labyrinthText = getTreeText("labyrinth") || {};
  const nearestTreeText = nearestPoi?.id ? getTreeText(nearestPoi.id) : null;
  const nearbyTree = getTreeByMapPoiId(nearestPoi?.id);
  const nearbyTreeId = nearbyTree?.id || null;
  useEffect(() => { setDismissedTreeId(null); }, [nearbyTreeId]);

  const fallback = statusKey === "gpsError" || statusKey === "gpsUnsupported";
  const french = language === "fr";
  const supportedNarration = language === "en" || language === "fr";
  const popupEvents = (id) => ({
    popupopen: () => setOpenPoiId(id),
    popupclose: () => setOpenPoiId((current) => current === id ? null : current),
  });
  const poiNarration = (id, text, testId) => (
    <SectionAudioButton
      pageId="map" sectionId={id} sectionTitle={text.name}
      testId={testId} noticeClassName="woodland-copy"
    />
  );
  const popupContent = (id, text, name, description) => (
    <div data-cy={`map-poi-popup-${id}`} className="woodland-copy woodland-ink space-y-2">
      <h3 className="font-normal">{text.name || name}</h3>
      {supportedNarration && <p>{french ? "Description enregistrée" : "Recorded description"}</p>}
      <p>{supportedNarration ? (text.tts || text.desc || description) : (text.desc || description)}</p>
      {supportedNarration && openPoiId === id && poiNarration(id, text, `map-popup-narration-${id}`)}
      {id === "yellowBirch" && <Link className="woodland-action inline-flex items-center rounded-xl px-3 py-2" to="/trees/yellow-birch-1">{t("trees.nearby.meet")}</Link>}
    </div>
  );

  const statusMessage =
    pageText[statusKey] ||
    pageText.defaultStatus ||
    "GPS is used only to place a marker on the map; coordinates are never shown.";

  return (
    <div
      className="w-full py-6 px-4 sm:px-6 woodland-page woodland-content woodland-map"
      data-cy="map-page"
    >
      <div className="mx-auto max-w-6xl text-center mb-6">
        <p className="woodland-copy uppercase tracking-[0.22em] woodland-ink mb-1">
          {pageText.badge || "INTERACTIVE TRAIL GUIDE"}
        </p>
        <h1 className="text-3xl sm:text-4xl font-normal tracking-tight">
          {pageText.pageTitle || "Interactive Woodland Site Map"}
        </h1>

        <div className="flex flex-wrap justify-center gap-3 mt-5 mb-3">
          <button
            type="button"
            onClick={() => { setTrailActive(false); handleLocateUser(); }}
            className="px-6 py-2.5 rounded-full woodland-copy font-normal woodland-action shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] transition"
          >
            {pageText.youAreHereBtn || "YOU ARE HERE"}
          </button>
          <button
            type="button"
            onClick={handleReturnToSiteMap}
            className="px-6 py-2.5 rounded-full woodland-copy font-normal woodland-action focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] transition"
          >
            {pageText.returnToMapBtn || "Return to Site Map"}
          </button>
          <Link
            to="/trees"
            className="inline-flex min-h-[44px] items-center px-6 py-2.5 rounded-full woodland-copy font-normal woodland-action transition"
          >
            {t("common.nav.trees")}
          </Link>
        </div>

        <p role="status" aria-live="polite" data-cy="map-status" className="text-center woodland-copy woodland-ink px-4">
          {fallback && supportedNarration
            ? (french ? "Ce n’est pas grave. Vous pouvez explorer sans partager votre position." : "That’s okay. You can explore without sharing where you are.")
            : statusMessage}
        </p>
        {tracking && supportedNarration && (
          <button type="button" onClick={stopTracking} data-cy="map-stop-location" className="woodland-action rounded-full px-4 py-2 mt-3">
            {french ? "Arrêter la localisation" : "Stop sharing location"}
          </button>
        )}
        {fallback && (
          <div data-cy="location-fallback" className="flex flex-wrap justify-center gap-3 mt-3">
            <Link className="woodland-action inline-flex items-center rounded-full px-4 py-2" to="/trees#scan" data-cy="location-fallback-scan">{t("trees.nearby.scan")}</Link>
            <Link className="woodland-action inline-flex items-center rounded-full px-4 py-2" to="/trees" data-cy="location-fallback-list">{t("trees.scanner.pickFromList")}</Link>
          </div>
        )}
      </div>

      {supportedNarration && (
        <ImmersiveTrail
          key={language}
          language={language}
          enabled={trailActive}
          nearestPoi={nearestPoi}
          nearbyTree={nearbyTree}
          getTreeText={getTreeText}
          onStart={() => { setTrailActive(true); handleLocateUser(); }}
          onExit={stopTracking}
        />
      )}

      {nearestPoi && nearestTreeText && (
        <section className="mx-auto max-w-6xl mb-4 woodland-surface woodland-status border rounded-2xl p-4 space-y-3" data-cy="map-nearby-info">
          <h2 className="text-xl font-normal" role="status" aria-live="polite">{nearestTreeText.name}</h2>
          <p className="woodland-copy">{nearestTreeText.tts || nearestTreeText.desc}</p>
          {language === "mic" ? (
            <NarrationButton
              data-cy="map-poi-narration" tone="lightImage"
              playing={activeId === poiAudioId} aria-pressed={activeId === poiAudioId}
              label={`${pageText.playAudioPrefix} ${nearestTreeText.name}`}
              onClick={() => toggleMikmaqSpeech(poiAudioId, nearestTreeText.tts, { restart: true })}
            />
          ) : !trailActive && openPoiId !== nearestPoi.id && poiNarration(nearestPoi.id, nearestTreeText, "map-poi-narration")}
          {nearbyTree && dismissedTreeId !== nearbyTree.id && (
            <>
              <p className="woodland-copy">{t(`trees.species.${nearbyTree.species}.greeting`)}</p>
              <TreeNearbyPrompt tree={nearbyTree} onDismiss={() => setDismissedTreeId(nearbyTree.id)} />
            </>
          )}
        </section>
      )}

      <div className="isolate mx-auto max-w-6xl border border-black/10 dark:border-white/15 rounded-3xl overflow-hidden shadow-xl">
        <MapContainer
          center={initialCenter}
          zoom={16}
          minZoom={15}
          maxZoom={19}
          style={{ height: "78vh", width: "100%" }}
          maxBounds={siteBounds.pad(0.15)}
          maxBoundsViscosity={1.0}
          scrollWheelZoom={true}
        >
          <MapInstance onReady={setMap} />
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution={t("map.attribution")}
          />

          <div
            className="leaflet-top leaflet-right"
            style={{ pointerEvents: "none" }}
          >
            <div className="m-2 woodland-surface rounded-md shadow px-2 py-1 woodland-copy font-normal woodland-ink flex flex-col items-center">
              <span>{pageText.northLabel || "North"}</span>
              <span>↑</span>
            </div>
          </div>

          <Polygon
            positions={SITE_BOUNDS_COORDS}
            pathOptions={{
              color: "#3E5566",
              weight: 2,
              fillOpacity: 0,
            }}
          />

          <Polygon
            positions={REWILDING_COORDS}
            pathOptions={{
              color: "#6B4F3A",
              weight: 2,
              fillColor: "#C9B79C",
              fillOpacity: 0.1,
            }}
          />

          <Polyline
            positions={PATH_COORDS}
            pathOptions={{
              color: "#315A85",
              weight: 3,
              dashArray: "6 6",
            }}
          />

          <NamedMarker position={POINTS.dock} icon={defaultIcon} name={dockText.name || "Dock"}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {dockText.name || "Dock"}
            </Tooltip>
            <Popup>
              <h3>{dockText.name || "Dock"}</h3>
              <p>{dockText.desc}</p>
            </Popup>
          </NamedMarker>

          <NamedMarker position={POINTS.trailhead} icon={ICONS.trailhead} name={trailheadText.name || "Trailhead"} eventHandlers={popupEvents("trailhead")}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {trailheadText.name || "Trailhead"}
            </Tooltip>
            <Popup>
              {popupContent("trailhead", trailheadText, "Trailhead", "Main entrance to the woodland trails.")}
            </Popup>
          </NamedMarker>

          <NamedMarker
            position={POINTS.farmhouseFoundation}
            icon={ICONS.farmhouse}
            name={farmhouseText.name || "Farmhouse Foundation"} eventHandlers={popupEvents("farmhouse")}
          >
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {farmhouseText.name || "Farmhouse Foundation"}
            </Tooltip>
            <Popup>
              {popupContent("farmhouse", farmhouseText, "Farmhouse Foundation", "The remains of an early farmhouse.")}
            </Popup>
          </NamedMarker>

          <NamedMarker position={POINTS.well} icon={ICONS.well} name={wellText.name || "Well"} eventHandlers={popupEvents("well")}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {wellText.name || "Well"}
            </Tooltip>
            <Popup>
              {popupContent("well", wellText, "Well", "This old well supplied water to the area.")}
            </Popup>
          </NamedMarker>

          <NamedMarker position={POINTS.sittingArea} icon={ICONS.sittingArea} name={sittingAreaText.name || "Sitting Area"} eventHandlers={popupEvents("sittingArea")}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {sittingAreaText.name || "Sitting Area"}
            </Tooltip>
            <Popup>
              {popupContent("sittingArea", sittingAreaText, "Sitting Area", "A quiet place to rest and observe nature.")}
            </Popup>
          </NamedMarker>

          <NamedMarker position={POINTS.yellowBirch} icon={ICONS.yellowBirch} name={yellowBirchText.name || "Coastal Yellow Birch"} eventHandlers={popupEvents("yellowBirch")}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {yellowBirchText.name || "Coastal Yellow Birch"}
            </Tooltip>
            <Popup>
              {popupContent("yellowBirch", yellowBirchText, "Coastal Yellow Birch", "An important tree species for biodiversity.")}
            </Popup>
          </NamedMarker>

          <NamedMarker position={POINTS.labyrinthEntrance} icon={ICONS.labyrinth} name={labyrinthText.name || "Labyrinth Entrance"}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {labyrinthText.name || "Labyrinth Entrance"}
            </Tooltip>
            <Popup>
              <strong>{labyrinthText.name || "Labyrinth Entrance"}</strong>
              <p>
                {labyrinthText.desc ||
                  "Entrance to the small woodland labyrinth."}
              </p>
            </Popup>
          </NamedMarker>

          {userLocation && (
            <NamedMarker position={userLocation} icon={defaultIcon} name={pageText.youAreHereTooltip || "You are here"}>
              <Tooltip direction="top" offset={[0, -8]} permanent>
                {pageText.youAreHereTooltip || "You are here"}
              </Tooltip>
            </NamedMarker>
          )}
        </MapContainer>
      </div>

      <p className="mt-4 text-center woodland-copy woodland-ink">
        {pageText.disclaimer ||
          "Map bounds, paths, and Talking Trees are approximations to support on-site navigation and education."}
      </p>
    </div>
  );
}
