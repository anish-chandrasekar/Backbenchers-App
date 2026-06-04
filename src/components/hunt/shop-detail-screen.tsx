import { Image } from 'expo-image';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ShopLocationsModal } from '@/components/hunt/shop-locations-modal';
import { GradientPill } from '@/components/ui/gradient-pill';
import type { BrandPalette } from '@/constants/brand';
import type { HuntShop } from '@/constants/hunt-shops';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useBrand } from '@/hooks/use-brand';
import { useHuntLocation } from '@/hooks/use-hunt-location';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import { callShop, openShopInMaps, redeemDeal } from '@/utils/shop-actions';
import { getNearestLocation, locationsLabel } from '@/utils/shop-helpers';

type ShopDetailScreenProps = {
  shop: HuntShop;
};


export function ShopDetailScreen({ shop }: ShopDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);
  const { center } = useHuntLocation();
  const [locationsOpen, setLocationsOpen] = useState(false);

  const nearest = getNearestLocation(shop, center);
  const hasMultiple = shop.locations.length > 1;
  console.log("detail logoUri:", shop.logoUri);
  return (
    <View style={styles.screen}>
      <ShopLocationsModal
        shop={shop}
        visible={locationsOpen}
        onClose={() => setLocationsOpen(false)}
        userCenter={center}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: insets.bottom + BottomTabInset + Spacing.four,
        }}>
        <View style={styles.heroWrap}>
          <Image source={{ uri: shop.imageUri }} style={styles.hero} contentFit="cover" />
          <View style={styles.heroOverlay} />
          <View style={[styles.heroHeader, { paddingTop: insets.top + Spacing.two }]}>
            <Pressable onPress={() => router.back()} style={styles.backFloating}>
              <SymbolView name="chevron.left" size={20} tintColor="#FFFFFF" />
            </Pressable>
            <GradientPill label={shop.discountLabel} variant="card" style={styles.discountPill} />
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.nameRow}>
            <Image source={{ uri: shop.logoUri }} style={[styles.logo, styles.logoFallback]} contentFit="cover" />
            <View style={styles.nameBlock}>
              <Text style={styles.name}>{shop.name}</Text>
              <Text style={styles.category}>{shop.category}</Text>
            </View>
          </View>

          <Pressable
            onPress={() => setLocationsOpen(true)}
            style={({ pressed }) => [styles.locationsBtn, pressed && styles.locationsPressed]}>
            <View style={styles.locationsIcon}>
              <SymbolView name="mappin.and.ellipse" size={20} tintColor={brand.purple} />
            </View>
            <View style={styles.locationsText}>
              <Text style={styles.locationsTitle}>
                {hasMultiple ? locationsLabel(shop.locations.length) : 'Location'}
              </Text>
              <Text style={styles.locationsSubtitle} numberOfLines={1}>
                {nearest.location.label} · {nearest.location.address}
              </Text>
            </View>
            <SymbolView name="chevron.right" size={14} tintColor={brand.gray400} />
          </Pressable>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About this deal</Text>
            <Text style={styles.details}>{shop.details}</Text>
          </View>

          {shop.dealCount > 1 ? (
            <Text style={styles.moreDeals}>
              +{shop.dealCount - 1} more {shop.dealCount - 1 === 1 ? 'deal' : 'deals'} at this shop
            </Text>
          ) : null}

          <Pressable
            onPress={() => redeemDeal(shop)}
            style={({ pressed }) => [styles.redeemBtn, pressed && styles.redeemPressed]}>
            <SymbolView name="ticket.fill" size={20} tintColor="#FFFFFF" />
            <Text style={styles.redeemText}>Redeem</Text>
          </Pressable>

          <View style={styles.actionRow}>
            <Pressable
              onPress={() =>
                hasMultiple ? setLocationsOpen(true) : openShopInMaps(shop)
              }
              style={({ pressed }) => [styles.actionBtn, pressed && styles.actionPressed]}>
              <SymbolView name="map.fill" size={20} tintColor={brand.purple} />
              <Text style={styles.actionText}>
                {hasMultiple ? 'View locations' : 'View in maps'}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => callShop(shop)}
              style={({ pressed }) => [styles.actionBtn, pressed && styles.actionPressed]}>
              <SymbolView name="phone.fill" size={20} tintColor={brand.purple} />
              <Text style={styles.actionText}>Call</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    logoFallback: {
      backgroundColor: brand.purpleLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoInitial: {
      fontSize: 22,
      fontWeight: '700',
      color: brand.purpleDark,
    },
    screen: {
      flex: 1,
      backgroundColor: brand.screen,
    },
    heroWrap: {
      position: 'relative',
      height: 280,
    },
    hero: {
      width: '100%',
      height: '100%',
    },
    heroOverlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: 'rgba(0,0,0,0.25)',
    },
    heroHeader: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: Spacing.three,
    },
    backFloating: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: 'rgba(0,0,0,0.35)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    discountPill: {
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 12,
    },
    content: {
      padding: Spacing.three,
      gap: 16,
      marginTop: -24,
      backgroundColor: brand.white,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
    },
    nameRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
    },
    logo: {
      width: 56,
      height: 56,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: brand.gray100,
    },
    nameBlock: {
      flex: 1,
      gap: 4,
    },
    name: {
      fontSize: 26,
      fontWeight: '800',
      color: brand.gray900,
      letterSpacing: -0.3,
    },
    category: {
      fontSize: 15,
      fontWeight: '600',
      color: brand.purple,
    },
    locationsBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 14,
      borderRadius: 16,
      backgroundColor: brand.purpleSoft,
      borderWidth: 1,
      borderColor: brand.purpleLight,
    },
    locationsPressed: {
      opacity: 0.9,
    },
    locationsIcon: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: brand.white,
      alignItems: 'center',
      justifyContent: 'center',
    },
    locationsText: {
      flex: 1,
      gap: 2,
    },
    locationsTitle: {
      fontSize: 15,
      fontWeight: '700',
      color: brand.purpleDark,
    },
    locationsSubtitle: {
      fontSize: 13,
      fontWeight: '500',
      color: brand.gray600,
    },
    section: {
      gap: 8,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: brand.gray900,
    },
    details: {
      fontSize: 15,
      fontWeight: '500',
      color: brand.gray600,
      lineHeight: 22,
    },
    moreDeals: {
      fontSize: 13,
      fontWeight: '600',
      color: brand.purpleMuted,
    },
    redeemBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      backgroundColor: brand.magenta,
      paddingVertical: 16,
      borderRadius: 16,
      marginTop: 4,
    },
    redeemPressed: {
      opacity: 0.9,
    },
    redeemText: {
      fontSize: 20,
      fontWeight: '700',
      color: '#FFFFFF',
    },
    actionRow: {
      flexDirection: 'row',
      gap: 12,
    },
    actionBtn: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingVertical: 14,
      borderRadius: 14,
      backgroundColor: brand.purpleSoft,
      borderWidth: 1,
      borderColor: brand.purpleLight,
    },
    actionPressed: {
      opacity: 0.85,
    },
    actionText: {
      fontSize: 14,
      fontWeight: '700',
      color: brand.purpleDark,
    },
  };
}
