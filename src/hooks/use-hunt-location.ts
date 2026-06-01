import * as Location from 'expo-location';
import { useCallback, useEffect, useState } from 'react';

import { DEFAULT_MAP_CENTER } from '@/constants/hunt-shops';
import type { Coordinates } from '@/utils/geo';

type HuntLocationState = {
  center: Coordinates;
  loading: boolean;
  permissionDenied: boolean;
  refresh: () => Promise<void>;
};

export function useHuntLocation(): HuntLocationState {
  const [center, setCenter] = useState<Coordinates>(DEFAULT_MAP_CENTER);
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

      setCenter({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
    } catch {
      setCenter(DEFAULT_MAP_CENTER);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { center, loading, permissionDenied, refresh };
}
