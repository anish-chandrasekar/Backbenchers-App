export type Coordinates = {
  latitude: number;
  longitude: number;
};

const EARTH_RADIUS_M = 6_371_000;

export function distanceMeters(a: Coordinates, b: Coordinates): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;

  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(h));
}

export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }
  const km = meters / 1000;
  return km < 10 ? `${km.toFixed(1)} km` : `${Math.round(km)} km`;
}

export function regionForRadius(center: Coordinates, radiusMeters: number) {
  const latDelta = (radiusMeters / 111_320) * 2.8;
  const lngDelta =
    (radiusMeters / (111_320 * Math.cos((center.latitude * Math.PI) / 180))) * 2.8;

  return {
    latitude: center.latitude,
    longitude: center.longitude,
    latitudeDelta: Math.max(latDelta, 0.008),
    longitudeDelta: Math.max(lngDelta, 0.008),
  };
}
