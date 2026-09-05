"use client";

import L from "leaflet";
import { Marker } from "react-leaflet";

type EventMarkerProps = {
  latitude: number;
  longitude: number;
};

const eventIcon = L.divIcon({
  className: "",
  html: `
    <div class="event-marker">
      <div class="event-marker-dot"></div>
    </div>
  `,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

export default function EventMarker({
  latitude,
  longitude,
}: EventMarkerProps) {
  return (
    <Marker
      position={[latitude, longitude]}
      icon={eventIcon}
    />
  );
}