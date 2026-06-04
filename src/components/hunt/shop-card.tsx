import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';

import { BrandGradient } from '@/components/ui/brand-gradient';
import type { BrandPalette } from '@/constants/brand';
import type { HuntShop } from '@/constants/hunt-shops';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import { formatDistance, type Coordinates } from '@/utils/geo';
import { getNearestLocation, locationsLabel } from '@/utils/shop-helpers';

type ShopCardProps = {
  shop: HuntShop;
  center?: Coordinates;
  onPress: () => void;
};

export function ShopCard({ shop, center, onPress }: ShopCardProps) {
  const styles = useThemedStyles(createStyles);
  const nearest = center ? getNearestLocation(shop, center) : null;
  const distanceLabel = nearest ? formatDistance(nearest.distanceMeters) : null;
  const locationHint =
    shop.locations.length > 1 ? locationsLabel(shop.locations.length) : null;

  console.log("card logoUri:", shop.logoUri);
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Image source={{ uri: shop.imageUri }} style={styles.image} contentFit="cover" />
      <BrandGradient variant="card" style={styles.discountBadge}>
        <Text style={styles.discountText}>{shop.discountLabel}</Text>
      </BrandGradient>
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Image source={{ uri: shop.logoUri }} style={styles.logo} contentFit="cover" />
          <View style={styles.titleBlock}>
            <Text style={styles.name} numberOfLines={1}>
              {shop.name}
            </Text>
            <Text style={styles.meta}>
              {shop.category}
              {locationHint ? ` · ${locationHint}` : ''}
              {distanceLabel ? ` · ${distanceLabel}` : ''}
            </Text>
          </View>
          {shop.dealCount > 1 ? (
            <View style={styles.dealCount}>
              <Text style={styles.dealCountText}>{shop.dealCount} deals</Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    card: {
      borderRadius: 20,
      overflow: 'hidden',
      backgroundColor: brand.white,
      borderWidth: 1,
      borderColor: brand.gray100,
      shadowColor: brand.purpleDark,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 3,
    },
    pressed: {
      opacity: 0.92,
    },
    image: {
      width: '100%',
      height: 140,
    },
    discountBadge: {
      position: 'absolute',
      top: 12,
      left: 12,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 10,
      overflow: 'hidden',
    },
    discountText: {
      fontSize: 15,
      fontWeight: '800',
      color: '#FFFFFF',
      letterSpacing: 0.3,
    },
    body: {
      padding: 14,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    logo: {
      width: 44,
      height: 44,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: brand.gray100,
    },
    titleBlock: {
      flex: 1,
      gap: 2,
    },
    name: {
      fontSize: 17,
      fontWeight: '700',
      color: brand.gray900,
    },
    meta: {
      fontSize: 13,
      fontWeight: '500',
      color: brand.gray400,
    },
    dealCount: {
      backgroundColor: brand.purpleLight,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 8,
    },
    dealCountText: {
      fontSize: 11,
      fontWeight: '700',
      color: brand.purpleDark,
    },
  };
}
