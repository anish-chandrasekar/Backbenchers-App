import { router } from 'expo-router';
import { AppIcon } from '@/components/ui/app-icon';
import { Pressable, Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

type HuntHeaderProps = {
  title?: string;
  subtitle?: string;
  city?: string;
  showMapButton?: boolean;
  showBack?: boolean;
  onBack?: () => void;
};

export function HuntHeader({
  title = 'Hunt Deals',
  subtitle = 'Student savings near you',
  city,
  showMapButton = true,
  showBack = false,
  onBack,
}: HuntHeaderProps) {
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.row}>
      <View style={styles.left}>
        {showBack ? (
          <Pressable
            onPress={onBack ?? (() => router.back())}
            style={styles.backBtn}
            hitSlop={8}>
            <AppIcon name="chevron.left" size={20} tintColor={brand.gray900} />
          </Pressable>
        ) : null}
        <View style={styles.titles}>
          <Text style={styles.title}>{title}</Text>

          <Text style={styles.subtitle}>
            {city ? `📍 ${city}` : subtitle}
          </Text>
        </View>
      </View>
      {showMapButton ? (
        <Pressable
          onPress={() => router.push('/hunt/map')}
          style={({ pressed }) => [styles.mapBtn, pressed && styles.mapBtnPressed]}>
          <AppIcon name="map.fill" size={20} tintColor={brand.purple} />
          <Text style={styles.mapBtnText}>Map</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12,
    },
    left: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 4,
    },
    backBtn: {
      width: 36,
      height: 36,
      borderRadius: 12,
      backgroundColor: brand.gray100,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 2,
    },
    titles: {
      flex: 1,
      gap: 2,
    },
    title: {
      fontSize: 28,
      fontWeight: '800',
      color: brand.gray900,
      letterSpacing: -0.5,
    },
    subtitle: {
      fontSize: 14,
      fontWeight: '500',
      color: brand.gray400,
    },
    mapBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 14,
      backgroundColor: brand.purpleLight,
      borderWidth: 1,
      borderColor: brand.purpleMuted,
    },
    mapBtnPressed: {
      opacity: 0.85,
    },
    mapBtnText: {
      fontSize: 14,
      fontWeight: '700',
      color: brand.purpleDark,
    },
  };
}
