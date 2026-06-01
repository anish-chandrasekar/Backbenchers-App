import { Image } from 'expo-image';
import { Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import type { HuntShop } from '@/constants/hunt-shops';
import { useThemedStyles } from '@/hooks/use-themed-styles';

type ShopMarkerBubbleProps = {
  shop: HuntShop;
  selected?: boolean;
  locationCount?: number;
};

export function ShopMarkerBubble({ shop, selected, locationCount }: ShopMarkerBubbleProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.wrap, selected && styles.wrapSelected]}>
      <View style={styles.bubble}>
        <Image source={{ uri: shop.logoUri }} style={styles.logo} contentFit="cover" />
      </View>
      <View style={styles.countBadge}>
        <Text style={styles.countText}>{shop.dealCount}</Text>
      </View>
      {locationCount && locationCount > 1 ? (
        <View style={styles.locBadge}>
          <Text style={styles.locText}>{locationCount}</Text>
        </View>
      ) : null}
      <View style={styles.pointer} />
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    wrap: {
      alignItems: 'center',
      width: 56,
      height: 68,
    },
    wrapSelected: {
      transform: [{ scale: 1.08 }],
    },
    bubble: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: brand.white,
      borderWidth: 2,
      borderColor: brand.white,
      overflow: 'hidden',
      shadowColor: brand.purpleDark,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 6,
    },
    logo: {
      width: '100%',
      height: '100%',
    },
    countBadge: {
      position: 'absolute',
      top: -2,
      right: 0,
      minWidth: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: brand.purple,
      borderWidth: 2,
      borderColor: brand.white,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 5,
    },
    countText: {
      fontSize: 11,
      fontWeight: '800',
      color: brand.white,
    },
    locBadge: {
      position: 'absolute',
      bottom: 14,
      left: -2,
      minWidth: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: brand.gray900,
      borderWidth: 2,
      borderColor: brand.white,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 4,
    },
    locText: {
      fontSize: 9,
      fontWeight: '800',
      color: brand.white,
    },
    pointer: {
      width: 10,
      height: 10,
      backgroundColor: brand.white,
      transform: [{ rotate: '45deg' }],
      marginTop: -6,
      borderRadius: 1,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
  };
}
