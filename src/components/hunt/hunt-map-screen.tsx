import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HuntHeader } from "@/components/hunt/hunt-header";
import { HuntMap } from "@/components/hunt/hunt-map";
import { RadiusControl } from "@/components/hunt/radius-control";
import { ShopListItem } from "@/components/hunt/shop-list-item";

import type { BrandPalette } from "@/constants/brand";
import {
  RADIUS_OPTIONS,
  getNearbyShops,
  type HuntShop,
} from "@/constants/hunt-shops";

import { BottomTabInset, Spacing } from "@/constants/theme";

import { useHuntLocation } from "@/hooks/use-hunt-location";
import { useThemedStyles } from "@/hooks/use-themed-styles";

import {
  expandShopsToMapMarkers,
  shopIdFromMarkerId,
} from "@/utils/shop-helpers";

export function HuntMapScreen() {
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(createStyles);

  const {
    center,
    loading,
    permissionDenied,
  } = useHuntLocation();

  const [radiusMeters, setRadiusMeters] =
    useState<number>(RADIUS_OPTIONS[2].meters);

  const [selectedMarkerId, setSelectedMarkerId] =
    useState<string | null>(null);

  const [shops, setShops] = useState<HuntShop[]>([]);

  useEffect(() => {
    if (!center) return;
    loadShops();
  }, [center, radiusMeters]);

  async function loadShops() {
    if (!center) return;

    try {
      const data = await getNearbyShops(
        center.latitude,
        center.longitude,
        radiusMeters
      );

      setShops(data);
    } catch (error) {
      console.log(error);
    }
  }

  const shopsInRadius = shops;

  const mapMarkers = useMemo(
    () => expandShopsToMapMarkers(shopsInRadius),
    [shopsInRadius]
  );

  const selectedShop = useMemo(() => {
    if (!selectedMarkerId) return null;

    const shopId =
      shopIdFromMarkerId(selectedMarkerId);

    return (
      shopsInRadius.find(
        (shop) => shop.id === shopId
      ) ?? null
    );
  }, [selectedMarkerId, shopsInRadius]);

  if (!center) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View
        style={[
          styles.header,
          {
            paddingTop:
              insets.top + Spacing.two,
            paddingHorizontal:
              Spacing.three,
          },
        ]}
      >
        <HuntHeader
          title="Map"
          subtitle={
            permissionDenied
              ? "Enable location access"
              : "Shops in your radius"
          }
          showMapButton={false}
          showBack
        />

        <RadiusControl
          radiusMeters={radiusMeters}
          onRadiusChange={setRadiusMeters}
          shopCount={shopsInRadius.length}
        />
      </View>

      <View
        style={[
          styles.body,
          {
            paddingBottom:
              insets.bottom +
              BottomTabInset +
              Spacing.two,
          },
        ]}
      >
        <HuntMap
          center={center}
          radiusMeters={radiusMeters}
          markers={mapMarkers}
          selectedMarkerId={
            selectedMarkerId
          }
          onSelectMarker={
            setSelectedMarkerId
          }
          loading={loading}
        />

        {selectedShop ? (
          <Pressable
            onPress={() =>
              router.push(
                `/hunt/${selectedShop.id}`
              )
            }
          >
            <ShopListItem
              shop={selectedShop}
              center={center}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

function createStyles(
  brand: BrandPalette
) {
  return {
    screen: {
      flex: 1,
      backgroundColor: brand.screen,
    },

    header: {
      gap: 12,
      paddingBottom: Spacing.two,
      borderBottomWidth: 1,
      borderBottomColor: brand.gray100,
    },

    body: {
      flex: 1,
      paddingHorizontal:
        Spacing.three,
      paddingTop: Spacing.two,
      gap: Spacing.two,
    },
  };
}