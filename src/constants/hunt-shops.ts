import type { Coordinates } from "@/utils/geo";
import { supabase } from "@/utils/supabase";

export type ShopLocation = {
  id: string;
  label: string;
  address: string;
  coordinate: Coordinates;
};

export type HuntShop = {
  id: string;
  name: string;
  category: string;
  dealCount: number;
  discountLabel: string;
  details: string;
  logoUri: string;
  imageUri: string;
  phone: string;
  locations: ShopLocation[];
};

export const DEFAULT_MAP_CENTER: Coordinates = {
  latitude: 22.2604,
  longitude: 84.8536,
};
function toImageUri(value: string | null): string {
  if (!value) return "";
  if (value.startsWith("http://") || value.startsWith("https://")) return value;
  return ""; // reject data: URIs, bare paths, anything else
}

export const RADIUS_OPTIONS = [
  { label: "500 m", meters: 500 },
  { label: "1 km", meters: 1000 },
  { label: "2 km", meters: 2000 },
  { label: "5 km", meters: 5000 },
  { label: "10 km", meters: 10000 },
  { label: "15 km", meters: 15000 },
  { label: "25 km", meters: 25000 },
  { label: "50 km", meters: 5000000 },
] as const;

export async function getNearbyShops(
  latitude: number,
  longitude: number,
  radiusMeters = 50000
): Promise<HuntShop[]> {
  const { data, error } = await supabase.rpc(
    "nearby_vendors",
    {
      p_lat: latitude,
      p_lng: longitude,
      p_radius_m: radiusMeters,
    }
  );

  if (error) {
    console.error(error);
    return [];
  }

  const shops = new Map<string, HuntShop>();

  for (const row of data ?? []) {
    if (!shops.has(row.vendor_id)) {
      shops.set(row.vendor_id, {
        id: row.vendor_id,
        name: row.vendor_name,
        category: row.category ?? "Store",
        dealCount: row.deal_count ?? 0,

        // optional
        discountLabel: row.discount_label ?? "",

        details: row.about ?? "",

        logoUri: row.logo_url ?? "",
        imageUri: row.banner_url ?? "",

        // central vendor phone
        phone: row.main_phone ?? "",

        locations: [],
      });
    }

    shops.get(row.vendor_id)?.locations.push({
      id: row.location_id,

      // branch name
      label: row.branch_name ?? "",

      address: row.address ?? "",

      coordinate: {
        latitude: row.latitude,
        longitude: row.longitude,
      },
    });
  }

  return Array.from(shops.values());
}

export async function getShopById(
  shopId: string
): Promise<HuntShop | null> {
  const { data, error } = await supabase
    .from("vendors")
    .select(`
      *,
      vendor_locations (
        id,
        branch_name,
        address,
        phone_number,
        location
      )
    `)
    .eq("id", shopId)
    .single();

  if (error || !data) {
    console.error(error);
    return null;
  }

  return {
    id: data.id,
    name: data.name,
    category: data.category ?? "Store",

    dealCount: data.deal_count ?? 0,

    discountLabel: data.discount_label ?? "",

    details: data.about ?? "",

    logoUri: toImageUri(data.logo_url) ?? "",

    imageUri: toImageUri(data.banner_url) ?? "",

    phone: data.phone_number ?? "",

    locations:
      data.vendor_locations?.map((location: any) => ({
        id: location.id,

        label: location.branch_name ?? "",

        address: location.address ?? "",

        coordinate: {
          latitude: location.location.coordinates[1],
          longitude: location.location.coordinates[0],
        },
      })) ?? [],
  };
}