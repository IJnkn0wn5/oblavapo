"use client";

import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import MapController from "./MapController";
import MapClickHandler from "./MapClickHandler";
import EventMarker from "../event/EventMarker";

type MapProps = {
  targetLocation: {
    latitude: number;
    longitude: number;
  } | null;

  selectedLocation: {
    latitude: number;
    longitude: number;
  } | null;

  onMapClick: (latitude: number, longitude: number) => void;
};

export default function Map({ targetLocation, selectedLocation, onMapClick }: MapProps) {
  return (
    <MapContainer
      center={[55.751244, 37.618423]}
      zoom={12}
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapController targetLocation={targetLocation} />
      <MapClickHandler onMapClick={onMapClick} />
      {selectedLocation && (
        <EventMarker
          latitude={selectedLocation.latitude}
          longitude={selectedLocation.longitude}
        />
      )}
    </MapContainer>
  );
}