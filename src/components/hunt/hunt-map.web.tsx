import { useMemo } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { ShopMarkerBubble } from '@/components/hunt/shop-marker-bubble';
import type { BrandPalette } from '@/constants/brand';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import type { Coordinates } from '@/utils/geo';
import { distanceMeters } from '@/utils/geo';
import type { MapShopMarker } from '@/utils/shop-helpers';

type HuntMapProps = {
  center: Coordinates;
  radiusMeters: number;
  markers: MapShopMarker[];
  selectedMarkerId: string | null;
  onSelectMarker: (markerId: string | null) => void;
  loading?: boolean;
};

function offsetPercent(
  coord: Coordinates,
  center: Coordinates,
  radiusMeters: number,
): { x: number; y: number } {
  const latM = (coord.latitude - center.latitude) * 111_320;
  const lngM =
    (coord.longitude - center.longitude) *
    111_320 *
    Math.cos((center.latitude * Math.PI) / 180);

  const scale = 42 / Math.max(radiusMeters, 1);
  return {
    x: 50 + lngM * scale,
    y: 50 - latM * scale,
  };
}

export function HuntMap({
  center,
  radiusMeters,
  markers,
  selectedMarkerId,
  onSelectMarker,
  loading,
}: HuntMapProps) {
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  const positioned = useMemo(
    () =>
      markers.map((marker) => ({
        marker,
        pos: offsetPercent(marker.location.coordinate, center, radiusMeters),
      })),
    [markers, center, radiusMeters],
  );

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={brand.purple} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.radiusRing} />
      <View style={styles.centerDot} />
      <Text style={styles.webNote}>Map preview — use iOS or Android for full maps</Text>
      {positioned.map(({ marker, pos }) => {
        const inRange =
          distanceMeters(center, marker.location.coordinate) <= radiusMeters;
        if (!inRange) return null;

        return (
          <Pressable
            key={marker.markerId}
            style={[
              styles.marker,
              {
                left: `${Math.min(88, Math.max(8, pos.x))}%`,
                top: `${Math.min(82, Math.max(12, pos.y))}%`,
              },
            ]}
            onPress={() =>
              onSelectMarker(
                selectedMarkerId === marker.markerId ? null : marker.markerId,
              )
            }>
            <ShopMarkerBubble
              shop={marker.shop}
              selected={selectedMarkerId === marker.markerId}
              locationCount={marker.shop.locations.length}
            />
          </Pressable>
        );
      })}
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    container: {
      flex: 1,
      borderRadius: 20,
      overflow: 'hidden',
      backgroundColor: brand.purpleSoft,
      borderWidth: 1,
      borderColor: brand.purpleLight,
      position: 'relative',
    },
    radiusRing: {
      position: 'absolute',
      width: '72%',
      aspectRatio: 1,
      borderRadius: 9999,
      borderWidth: 2,
      borderColor: brand.purple,
      backgroundColor: 'rgba(124, 58, 237, 0.1)',
      top: '14%',
      left: '14%',
    },
    centerDot: {
      position: 'absolute',
      width: 14,
      height: 14,
      borderRadius: 7,
      backgroundColor: brand.purple,
      borderWidth: 2,
      borderColor: brand.white,
      top: '50%',
      left: '50%',
      marginLeft: -7,
      marginTop: -7,
      zIndex: 2,
    },
    webNote: {
      position: 'absolute',
      top: 12,
      left: 12,
      right: 12,
      fontSize: 11,
      fontWeight: '600',
      color: brand.purpleDark,
      backgroundColor: 'rgba(255,255,255,0.9)',
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 8,
      overflow: 'hidden',
      zIndex: 3,
    },
    marker: {
      position: 'absolute',
      marginLeft: -28,
      marginTop: -60,
      zIndex: 4,
    },
    loading: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.purpleSoft,
      borderRadius: 20,
    },
  };
}
