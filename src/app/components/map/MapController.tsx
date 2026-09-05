"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";

type MapControllerProps = {
  targetLocation: {
    latitude: number;
    longitude: number;
  } | null;
};

export default function MapController({
  targetLocation,
}: MapControllerProps) {
  const map = useMap();

  useEffect(() => {
    if (!targetLocation) {
      return;
    }

    map.flyTo(
      [targetLocation.latitude, targetLocation.longitude],
      16,
      {
        duration: 1.5,
        easeLinearity: 0.25,
      }
    );
  }, [targetLocation, map]);

  return null;
}