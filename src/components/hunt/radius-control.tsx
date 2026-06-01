import { Pressable, ScrollView, Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import { RADIUS_OPTIONS } from '@/constants/hunt-shops';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import { formatDistance } from '@/utils/geo';

type RadiusControlProps = {
  radiusMeters: number;
  onRadiusChange: (meters: number) => void;
  shopCount: number;
};

export function RadiusControl({ radiusMeters, onRadiusChange, shopCount }: RadiusControlProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search radius</Text>
        <Text style={styles.meta}>
          {formatDistance(radiusMeters)} · {shopCount} {shopCount === 1 ? 'shop' : 'shops'}
        </Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}>
        {RADIUS_OPTIONS.map((option) => {
          const active = option.meters === radiusMeters;
          return (
            <Pressable
              key={option.meters}
              onPress={() => onRadiusChange(option.meters)}
              style={[styles.chip, active && styles.chipActive]}>
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    container: {
      gap: 10,
      backgroundColor: brand.white,
      borderRadius: 16,
      padding: 14,
      borderWidth: 1,
      borderColor: brand.gray100,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    title: {
      fontSize: 14,
      fontWeight: '700',
      color: brand.gray900,
    },
    meta: {
      fontSize: 13,
      fontWeight: '600',
      color: brand.purple,
    },
    chips: {
      gap: 8,
    },
    chip: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 999,
      backgroundColor: brand.gray100,
      borderWidth: 1,
      borderColor: brand.gray100,
    },
    chipActive: {
      backgroundColor: brand.purpleLight,
      borderColor: brand.purple,
    },
    chipText: {
      fontSize: 13,
      fontWeight: '600',
      color: brand.gray600,
    },
    chipTextActive: {
      color: brand.purpleDark,
    },
  };
}
