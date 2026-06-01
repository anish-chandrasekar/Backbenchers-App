import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HuntHeader } from '@/components/hunt/hunt-header';
import { HuntMap } from '@/components/hunt/hunt-map';
import { RadiusControl } from '@/components/hunt/radius-control';
import { ShopListItem } from '@/components/hunt/shop-list-item';
import { HUNT_SHOPS, RADIUS_OPTIONS } from '@/constants/hunt-shops';
import type { BrandPalette } from '@/constants/brand';
import { useHuntLocation } from '@/hooks/use-hunt-location';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import { BottomTabInset, Spacing } from '@/constants/theme';
import {
  expandShopsToMapMarkers,
  isShopInRadius,
  shopIdFromMarkerId,
} from '@/utils/shop-helpers';

export function HuntMapScreen() {
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(createStyles);
  const { center, loading, permissionDenied } = useHuntLocation();
  const [radiusMeters, setRadiusMeters] = useState<number>(RADIUS_OPTIONS[2].meters);
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);

  const shopsInRadius = useMemo(
    () => HUNT_SHOPS.filter((shop) => isShopInRadius(shop, center, radiusMeters)),
    [center, radiusMeters],
  );

  const mapMarkers = useMemo(
    () => expandShopsToMapMarkers(shopsInRadius),
    [shopsInRadius],
  );

  const selectedShop = useMemo(() => {
    if (!selectedMarkerId) return null;
    const shopId = shopIdFromMarkerId(selectedMarkerId);
    return shopsInRadius.find((s) => s.id === shopId) ?? null;
  }, [selectedMarkerId, shopsInRadius]);

  return (
    <View style={styles.screen}>
      <View
        style={[
          styles.header,
          { paddingTop: insets.top + Spacing.two, paddingHorizontal: Spacing.three },
        ]}>
        <HuntHeader
          title="Map"
          subtitle={permissionDenied ? 'Campus area · enable location' : 'Shops in your radius'}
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
          { paddingBottom: insets.bottom + BottomTabInset + Spacing.two },
        ]}>
        <HuntMap
          center={center}
          radiusMeters={radiusMeters}
          markers={mapMarkers}
          selectedMarkerId={selectedMarkerId}
          onSelectMarker={setSelectedMarkerId}
          loading={loading}
        />
        {selectedShop ? (
          <Pressable onPress={() => router.push(`/hunt/${selectedShop.id}`)}>
            <ShopListItem shop={selectedShop} center={center} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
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
      paddingHorizontal: Spacing.three,
      paddingTop: Spacing.two,
      gap: Spacing.two,
    },
  };
}
