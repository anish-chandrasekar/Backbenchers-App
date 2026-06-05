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
  // const [center, setCenter] = useState<Coordinates>(DEFAULT_MAP_CENTER);
  const [center, setCenter] = useState<Coordinates | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);

    try {

      const { status } = await Location.requestForegroundPermissionsAsync();


      if (status !== 'granted') {

        setPermissionDenied(true);
        setCenter(DEFAULT_MAP_CENTER);
        return;
      }

      setPermissionDenied(false);


      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      try {
        const places = await Location.reverseGeocodeAsync({
          latitude,
          longitude,
        });

        if (places.length > 0) {
          const place = places[0];
        
          const detectedCity =
            place.city ||
            place.subregion ||
            place.district ||
            place.region ||
            null;
        
          setCity(detectedCity);
        
          // console.log('🏙️ Detected City:', detectedCity);
          // console.log('🏙️ Full Place Object:', place);
        } else {
          setCity(null);
        }
      } catch (error) {
        console.log('❌ Reverse geocode error:', error);
      }

      setCenter({
        latitude,
        longitude,
      });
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
