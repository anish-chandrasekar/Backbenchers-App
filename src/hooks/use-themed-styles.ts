import { useMemo } from 'react';
import { StyleSheet } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import { useBrand } from '@/hooks/use-brand';

export function useThemedStyles<T>(
  factory: (brand: BrandPalette) => T,
): T {
  const brand = useBrand();
  // factory is a stable module-level function per screen/component
  // eslint-disable-next-line react-hooks/exhaustive-deps -- brand is the only dynamic input
  return useMemo(() => StyleSheet.create(factory(brand) as never), [brand]) as T;
}
