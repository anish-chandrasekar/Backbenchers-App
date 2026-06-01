import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import type { HuntShop } from '@/constants/hunt-shops';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import { formatDistance, type Coordinates } from '@/utils/geo';
import { getNearestLocation, locationsLabel } from '@/utils/shop-helpers';

type ShopListItemProps = {
  shop: HuntShop;
  center: Coordinates;
  onPress?: () => void;
};

export function ShopListItem({ shop, center, onPress }: ShopListItemProps) {
  const styles = useThemedStyles(createStyles);
  const { location, distanceMeters: meters } = getNearestLocation(shop, center);
  const distance = formatDistance(meters);
  const locHint =
    shop.locations.length > 1 ? ` · ${locationsLabel(shop.locations.length)}` : '';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Image source={{ uri: shop.logoUri }} style={styles.logo} contentFit="cover" />
      <View style={styles.body}>
        <Text style={styles.name}>{shop.name}</Text>
            <Text style={styles.category}>
              {shop.category}
              {locHint} · {distance} · {location.label}
            </Text>
        <Text style={styles.deal}>{shop.discountLabel}</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{shop.dealCount}</Text>
      </View>
    </Pressable>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      backgroundColor: brand.white,
      borderRadius: 16,
      padding: 12,
      borderWidth: 1,
      borderColor: brand.gray100,
    },
    pressed: {
      opacity: 0.9,
    },
    logo: {
      width: 52,
      height: 52,
      borderRadius: 14,
    },
    body: {
      flex: 1,
      gap: 2,
    },
    name: {
      fontSize: 16,
      fontWeight: '700',
      color: brand.gray900,
    },
    category: {
      fontSize: 13,
      fontWeight: '500',
      color: brand.gray400,
    },
    deal: {
      fontSize: 13,
      fontWeight: '700',
      color: brand.purple,
      marginTop: 2,
    },
    badge: {
      minWidth: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: brand.purple,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 8,
    },
    badgeText: {
      fontSize: 13,
      fontWeight: '800',
      color: brand.white,
    },
  };
}
