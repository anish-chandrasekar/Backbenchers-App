import type { HuntShop, ShopLocation } from '@/constants/hunt-shops';
import { distanceMeters, type Coordinates } from '@/utils/geo';

export type MapShopMarker = {
  shop: HuntShop;
  location: ShopLocation;
  markerId: string;
};

export function getNearestLocation(
  shop: HuntShop,
  from: Coordinates,
): { location: ShopLocation; distanceMeters: number } {
  let nearest = shop.locations[0];
  let min = distanceMeters(from, nearest.coordinate);
  
  for (const location of shop.locations.slice(1)) {
    const d = distanceMeters(from, location.coordinate);
    if (d < min) {
      min = d;
      nearest = location;
    }
  }

  return { location: nearest, distanceMeters: min };
}

export function isShopInRadius(
  shop: HuntShop,
  center: Coordinates,
  radiusMeters: number,
): boolean {
  return shop.locations.some(
    (loc) => distanceMeters(center, loc.coordinate) <= radiusMeters,
  );
}

export function expandShopsToMapMarkers(shops: HuntShop[]): MapShopMarker[] {
  return shops.flatMap((shop) =>
    shop.locations.map((location) => ({
      shop,
      location,
      markerId: `${shop.id}__${location.id}`,
    })),
  );
}

export function shopIdFromMarkerId(markerId: string): string {
  return markerId.split('__')[0] ?? markerId;
}

export function locationsLabel(count: number): string {
  if (count === 1) return '1 location';
  return `${count} locations`;
}
