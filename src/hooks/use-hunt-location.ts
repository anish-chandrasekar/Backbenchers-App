import * as Location from 'expo-location';
import { useCallback, useEffect, useState } from 'react';

import { DEFAULT_MAP_CENTER } from '@/constants/hunt-shops';
import type { Coordinates } from '@/utils/geo';

type HuntLocationState = {
  center: Coordinates;
  city: string | null;
  loading: boolean;
  permissionDenied: boolean;
  refresh: () => Promise<void>;
};

export function useHuntLocation(): HuntLocationState {
  const [center, setCenter] = useState<Coordinates | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);

    try {
      const permission =
        await Location.requestForegroundPermissionsAsync();

      console.log('permission:', permission);

      if (permission.status !== 'granted') {
        setPermissionDenied(true);
        setCenter(DEFAULT_MAP_CENTER);
        return;
      }

      setPermissionDenied(false);

      const servicesEnabled =
        await Location.hasServicesEnabledAsync();

      console.log('servicesEnabled:', servicesEnabled);

      if (!servicesEnabled) {
        setCenter(DEFAULT_MAP_CENTER);
        return;
      }

      let position = await Location.getLastKnownPositionAsync();

      console.log('lastKnown:', position);

      if (!position) {
        try {
          position = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });
        } catch (error) {
          console.log('❌ Current position error:', error);
          setCenter(DEFAULT_MAP_CENTER);
          return;
        }
      }

      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      console.log('📍 Location:', latitude, longitude);

      setCenter({
        latitude,
        longitude,
      });

      try {
        const places = await Location.reverseGeocodeAsync({
          latitude,
          longitude,
        });

        console.log('🏙️ Places:', places);

        if (places.length > 0) {
          const place = places[0];

          const detectedCity =
            place.city ||
            place.subregion ||
            place.district ||
            place.region ||
            null;

          console.log('🏙️ City:', detectedCity);

          setCity(detectedCity);
        } else {
          setCity(null);
        }
      } catch (error) {
        console.log('❌ Reverse geocode error:', error);
      }
    } catch (error) {
      console.log('❌ Location error:', error);

      setCenter(DEFAULT_MAP_CENTER);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    center,
    city,
    loading,
    permissionDenied,
    refresh,
  };
}