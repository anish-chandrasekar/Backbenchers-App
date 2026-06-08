import { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import MapView, { Circle, Marker, PROVIDER_DEFAULT, PROVIDER_GOOGLE } from 'react-native-maps';

import { ShopMarkerBubble } from '@/components/hunt/shop-marker-bubble';
import type { BrandPalette } from '@/constants/brand';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import type { Coordinates } from '@/utils/geo';
import { regionForRadius } from '@/utils/geo';
import type { MapShopMarker } from '@/utils/shop-helpers';

type HuntMapProps = {
  center: Coordinates;
  radiusMeters: number;
  markers: MapShopMarker[];
  selectedMarkerId: string | null;
  onSelectMarker: (markerId: string | null) => void;
  loading?: boolean;
};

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
  const mapRef = useRef<MapView>(null);
  const [tracksChanges, setTracksChanges] = useState(true);

  const region = useMemo(
    () => regionForRadius(center, radiusMeters),
    [center, radiusMeters],
  );

  useEffect(() => {
    mapRef.current?.animateToRegion(region, 350);
  }, [region]);

  useEffect(() => {
    const timer = setTimeout(() => setTracksChanges(false), 800);
    return () => clearTimeout(timer);
  }, [markers]);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={brand.purple} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : PROVIDER_DEFAULT}
        initialRegion={region}
        showsUserLocation
        showsMyLocationButton={Platform.OS === 'android'}
        showsCompass={false}
        onPress={() => onSelectMarker(null)}>
        <Circle
          center={center}
          radius={radiusMeters}
          fillColor="rgba(124, 58, 237, 0.12)"
          strokeColor={brand.purple}
          strokeWidth={2}
        />

        {markers.map(({ shop, location, markerId }) => (
          <Marker
            key={markerId}
            coordinate={location.coordinate}
            onPress={() => onSelectMarker(markerId)}
            tracksViewChanges={tracksChanges}
            anchor={{ x: 0.5, y: 1 }}
            zIndex={selectedMarkerId === markerId ? 10 : 1}>
            <ShopMarkerBubble
              shop={shop}
              selected={selectedMarkerId === markerId}
              locationCount={shop.locations.length}
            />
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    container: {
      flex: 1,
      borderRadius: 20,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: brand.gray200,
    },
    map: {
      width: '100%',
      height: '100%',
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
