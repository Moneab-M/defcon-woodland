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
} from "react-leaflet";
import L from "leaflet";
import { defaultIcon } from "../leaflet-icon";
import { usePageText } from "../context/LanguageContext";
import { useText } from "../i18n/useText";
import NarrationButton from "../Components/NarrationButton";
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
        font-size: 28px;
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        transform: translate(-50%, -50%);
      ">
        ${emoji}
      </div>
    `,
    className: "emoji-marker",
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });

const ICONS = {
  trailhead: emojiIcon("🚶‍♂️"),
  farmhouse: emojiIcon("🏠"),
  well: emojiIcon("💧"),
  sittingArea: emojiIcon("🪑"),
  yellowBirch: emojiIcon("🌳"),
  labyrinth: emojiIcon("🧭"),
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

export default function MapView() {
  const { pageText, getTreeText, language } = usePageText("map");
  const t = useText();

  const [map, setMap] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [statusKey, setStatusKey] = useState("defaultStatus");
  const [nearestPoi, setNearestPoi] = useState(null);
  const { activeId, stop, toggleMikmaqSpeech } = usePrerecordedAudio();
  const poiAudioId = nearestPoi && getSectionAudioId("map", nearestPoi.id);
  const gpsIntervalRef = useRef(null);
  const gpsStartedRef = useRef(false);
  const siteBoundsRef = useRef(null);

  useEffect(() => {
    siteBoundsRef.current = L.latLngBounds(SITE_BOUNDS_COORDS);
  }, []);

  useEffect(() => {
    return () => {
      if (gpsIntervalRef.current) clearInterval(gpsIntervalRef.current);
    };
  }, []);

  const updateNearestPoiFromLocation = (lat, lng) => {
    if (!lat || !lng) {
      setNearestPoi(null);
      return;
    }

    const pos = [lat, lng];
    let closest = null;

    TALKING_TREE_POI_CONFIG.forEach((poi) => {
      const d = distanceInMeters(pos, poi.position);
      if (d <= 3) {
        if (!closest || d < closest.distance) {
          closest = { id: poi.id, distance: d };
        }
      }
    });

    setNearestPoi(closest);
  };

  const startGpsInterval = () => {
    if (gpsIntervalRef.current || !navigator.geolocation) return;

    gpsIntervalRef.current = setInterval(() => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setUserLocation([latitude, longitude]);
          updateNearestPoiFromLocation(latitude, longitude);
        },
        () => {},
        { enableHighAccuracy: true }
      );
    }, 15000);
  };

  const handleLocateUser = () => {
    if (!navigator.geolocation) {
      setStatusKey("gpsUnsupported");
      return;
    }

    setStatusKey("locating");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const loc = [latitude, longitude];
        setUserLocation(loc);
        updateNearestPoiFromLocation(latitude, longitude);
        setStatusKey("locationFound");

        if (map) {
          map.flyTo(loc, 18, { duration: 1.2 });
        }

        if (!gpsStartedRef.current) {
          gpsStartedRef.current = true;
          startGpsInterval();
        }
      },
      () => {
        setStatusKey("gpsError");
      },
      { enableHighAccuracy: true }
    );
  };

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
    if (poiAudioId) stop(poiAudioId);
  }, [poiAudioId, stop]);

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

  const statusMessage =
    pageText[statusKey] ||
    pageText.defaultStatus ||
    "GPS is used only to place a marker on the map; coordinates are never shown.";

  return (
    <div
      className="w-full py-6 px-4 sm:px-6 bg-[#f4f6f4] text-neutral-900 dark:bg-[#0d0f0e] dark:text-neutral-100"
      data-cy="map-page"
    >
      <div className="mx-auto max-w-6xl text-center mb-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400 mb-1">
          {pageText.badge || "INTERACTIVE TRAIL GUIDE"}
        </p>
        <h1 className="text-3xl sm:text-4xl font-normal tracking-tight">
          {pageText.pageTitle || "Interactive Woodland Site Map"}
        </h1>

        <div className="flex flex-wrap justify-center gap-3 mt-5 mb-3">
          <button
            type="button"
            onClick={handleLocateUser}
            className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-black dark:bg-white text-white dark:text-black shadow hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 transition"
          >
            {pageText.youAreHereBtn || "YOU ARE HERE"}
          </button>
          <button
            type="button"
            onClick={handleReturnToSiteMap}
            className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium border border-black/15 dark:border-white/20 bg-white dark:bg-[#151816] text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 transition"
          >
            {pageText.returnToMapBtn || "Return to Site Map"}
          </button>
          <Link
            to="/trees"
            className="inline-flex min-h-[44px] items-center px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium border border-black/15 dark:border-white/20 bg-white dark:bg-[#151816] text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-white/10 transition"
          >
            {t("common.nav.trees")}
          </Link>
        </div>

        <p role="status" aria-live="polite" data-cy="map-status" className="text-center text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 px-4">
          {statusMessage}
        </p>
      </div>

      <div className="isolate mx-auto max-w-6xl border border-black/10 dark:border-white/15 rounded-3xl overflow-hidden shadow-xl">
        <MapContainer
          center={initialCenter}
          zoom={16}
          minZoom={15}
          maxZoom={19}
          style={{ height: "78vh", width: "100%" }}
          whenCreated={setMap}
          maxBounds={siteBounds.pad(0.15)}
          maxBoundsViscosity={1.0}
          scrollWheelZoom={true}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution={t("map.attribution")}
          />

          <div
            className="leaflet-top leaflet-right"
            style={{ pointerEvents: "none" }}
          >
            <div className="m-2 bg-white/90 rounded-md shadow px-2 py-1 text-xs font-semibold text-neutral-800 flex flex-col items-center">
              <span>{pageText.northLabel || "North"}</span>
              <span>↑</span>
            </div>
          </div>

          <Polygon
            positions={SITE_BOUNDS_COORDS}
            pathOptions={{
              color: "green",
              weight: 2,
              fillOpacity: 0,
            }}
          />

          <Polygon
            positions={REWILDING_COORDS}
            pathOptions={{
              color: "darkgreen",
              weight: 2,
              fillColor: "#3fbf3f",
              fillOpacity: 0.1,
            }}
          />

          <Polyline
            positions={PATH_COORDS}
            pathOptions={{
              color: "#2c7be5",
              weight: 3,
              dashArray: "6 6",
            }}
          />

          <NamedMarker position={POINTS.dock} icon={defaultIcon} name={dockText.name || "Dock"}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {dockText.name || "Dock"}
            </Tooltip>
          </NamedMarker>

          <NamedMarker position={POINTS.trailhead} icon={ICONS.trailhead} name={trailheadText.name || "Trailhead"}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {trailheadText.name || "Trailhead"}
            </Tooltip>
            <Popup>
              <strong>{trailheadText.name || "Trailhead"}</strong>
              <p>
                {trailheadText.desc || "Main entrance to the woodland trails."}
              </p>
            </Popup>
          </NamedMarker>

          <NamedMarker
            position={POINTS.farmhouseFoundation}
            icon={ICONS.farmhouse}
            name={farmhouseText.name || "Farmhouse Foundation"}
          >
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {farmhouseText.name || "Farmhouse Foundation"}
            </Tooltip>
            <Popup>
              <strong>{farmhouseText.name || "Farmhouse Foundation"}</strong>
              <p>
                {farmhouseText.desc || "The remains of an early farmhouse."}
              </p>
            </Popup>
          </NamedMarker>

          <NamedMarker position={POINTS.well} icon={ICONS.well} name={wellText.name || "Well"}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {wellText.name || "Well"}
            </Tooltip>
            <Popup>
              <strong>{wellText.name || "Well"}</strong>
              <p>
                {wellText.desc || "This old well supplied water to the area."}
              </p>
            </Popup>
          </NamedMarker>

          <NamedMarker position={POINTS.sittingArea} icon={ICONS.sittingArea} name={sittingAreaText.name || "Sitting Area"}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {sittingAreaText.name || "Sitting Area"}
            </Tooltip>
            <Popup>
              <strong>{sittingAreaText.name || "Sitting Area"}</strong>
              <p>
                {sittingAreaText.desc ||
                  "A quiet place to rest and observe nature."}
              </p>
            </Popup>
          </NamedMarker>

          <NamedMarker position={POINTS.yellowBirch} icon={ICONS.yellowBirch} name={yellowBirchText.name || "Coastal Yellow Birch"}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {yellowBirchText.name || "Coastal Yellow Birch"}
            </Tooltip>
            <Popup>
              <strong>{yellowBirchText.name || "Coastal Yellow Birch"}</strong>
              <p>
                {yellowBirchText.desc ||
                  "An important tree species for biodiversity."}
              </p>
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

      {nearestPoi && nearestTreeText && (
        <div className="fixed bottom-6 right-20 z-40 flex max-w-[calc(100vw-6rem)] items-center gap-2 rounded-2xl bg-black px-3 text-xs font-medium text-white shadow-xl sm:text-sm">
          <span aria-hidden="true">{nearestTreeText.name} ({nearestPoi.distance.toFixed(1)} m)</span>
          {language === "mic" ? (
            <NarrationButton
              data-cy="map-poi-narration"
              tone="lightImage"
              playing={activeId === poiAudioId}
              aria-pressed={activeId === poiAudioId}
              label={`${pageText.playAudioPrefix} ${nearestTreeText.name} (${nearestPoi.distance.toFixed(1)} m)`}
              onClick={() => toggleMikmaqSpeech(poiAudioId, nearestTreeText.tts, { restart: true })}
            />
          ) : (
            <SectionAudioButton
              pageId="map"
              sectionId={nearestPoi.id}
              sectionTitle={nearestTreeText.name}
              readLabel={`${pageText.playAudioPrefix} ${nearestTreeText.name} (${nearestPoi.distance.toFixed(1)} m)`}
              testId="map-poi-narration"
              tone="lightImage"
              noticeClassName="text-xs pb-2"
            />
          )}
        </div>
      )}

      <p className="mt-4 text-center text-xs text-neutral-500">
        {pageText.disclaimer ||
          "Map bounds, paths, and Talking Trees are approximations to support on-site navigation and education."}
      </p>
    </div>
  );
}
