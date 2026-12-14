"use client";

// The service area on a map, for the "we aren't serving this area" screen:
// the area shaded, and a pin where the customer's address is (when it is near
// enough to show on the same map). The outline comes from the booking API, so
// it always matches the ZIP codes that can book. If it can't be loaded, the
// screen simply has no map.
import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { api } from "@/lib/booking/api";

const BRAND = "#135bec";
const PIN = "#d97706";
// A pin farther than this from the area (in degrees, about 70 km) would shrink
// the area to a speck, so the map then shows the area alone.
const PIN_REACH = 0.6;

let outlineRequest = null;
const loadOutline = () => {
  outlineRequest ??= api.areaMap().catch((error) => {
    outlineRequest = null;
    throw error;
  });
  return outlineRequest;
};

const nearArea = (near, [[south, west], [north, east]]) =>
  near &&
  Number.isFinite(near.lat) &&
  Number.isFinite(near.lng) &&
  near.lat > south - PIN_REACH &&
  near.lat < north + PIN_REACH &&
  near.lng > west - PIN_REACH &&
  near.lng < east + PIN_REACH;

export default function ServiceAreaMap({ near, t }) {
  const containerRef = useRef(null);
  const [state, setState] = useState("loading");
  const [pinShown, setPinShown] = useState(false);

  useEffect(() => {
    let map = null;
    let cancelled = false;
    Promise.all([loadOutline(), import("leaflet")])
      .then(([area, L]) => {
        if (cancelled || !containerRef.current) return;
        // One finger scrolls the page on a phone; two fingers zoom the map.
        map = L.map(containerRef.current, { dragging: !L.Browser.mobile, scrollWheelZoom: false, zoomSnap: 0.25 });
        map.attributionControl.setPrefix(false);
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map);
        // The view is set first: Leaflet can't draw shapes on a map without one.
        const bounds = L.latLngBounds(area.bounds);
        const showPin = nearArea(near, area.bounds);
        if (showPin) bounds.extend([near.lat, near.lng]);
        map.fitBounds(bounds, { padding: [24, 24] });
        L.geoJSON(area.outline, {
          interactive: false,
          style: { color: BRAND, weight: 2, opacity: 0.9, fillColor: BRAND, fillOpacity: 0.18 },
        }).addTo(map);
        if (showPin) {
          L.circleMarker([near.lat, near.lng], { radius: 8, color: "#fff", weight: 3, fillColor: PIN, fillOpacity: 1, interactive: false }).addTo(map);
        }
        setPinShown(showPin);
        setState("ready");
      })
      .catch(() => {
        if (!cancelled) setState("failed");
      });
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [near]);

  if (state === "failed") return null;
  return (
    <figure className="mb-8 text-left">
      <div
        ref={containerRef}
        role="img"
        aria-label={t.outsideMapLabel}
        className="isolate h-60 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
      />
      <figcaption className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-muted dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block size-3 rounded-sm border-2" style={{ borderColor: BRAND, backgroundColor: `${BRAND}2e` }} />
          {t.outsideMapArea}
        </span>
        {pinShown && (
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block size-3 rounded-full border-2 border-white shadow" style={{ backgroundColor: PIN }} />
            {t.outsideMapYou}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
