import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PromotionTile } from '@/components/hunt/promotion-tile';
import { RedemptionSheet } from '@/components/hunt/redemption-sheet';
import { ShopLocationsModal } from '@/components/hunt/shop-locations-modal';
import { AppIcon } from '@/components/ui/app-icon';
import type { BrandPalette } from '@/constants/brand';
import type { HuntShop } from '@/constants/hunt-shops';
import type { Promotion } from '@/constants/promotions';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useBrand } from '@/hooks/use-brand';
import { useHuntLocation } from '@/hooks/use-hunt-location';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import { callShop, openShopInMaps } from '@/utils/shop-actions';
import { getNearestLocation, locationsLabel } from '@/utils/shop-helpers';

type ShopDetailScreenProps = {
  shop: HuntShop;
  promotions: Promotion[];
  promotionsLoading?: boolean;
};

export function ShopDetailScreen({ shop, promotions, promotionsLoading }: ShopDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);
  const { center } = useHuntLocation();
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [selectedPromotion, setSelectedPromotion] = useState<Promotion | null>(null);

  const nearest = center
    ? getNearestLocation(shop, center)
    : {
        location: shop.locations[0],
        distanceMeters: 0,
      };
  const hasMultiple = shop.locations.length > 1;
  const headlineDiscount = promotions[0]?.discountLabel ?? shop.discountLabel;

  return (
    <View style={styles.screen}>
      <ShopLocationsModal
        shop={shop}
        visible={locationsOpen}
        onClose={() => setLocationsOpen(false)}
        userCenter={center}
      />

      <RedemptionSheet
        visible={selectedPromotion !== null}
        shop={shop}
        promotion={selectedPromotion}
        onClose={() => setSelectedPromotion(null)}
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
            <Pressable onPress={() => router.push('/hunt')} style={styles.backFloating}>
              <AppIcon name="chevron.left" size={20} tintColor="#FFFFFF" />
            </Pressable>
            {/* {headlineDiscount ? (
              <GradientPill label={headlineDiscount} variant="card" style={styles.discountPill} />
            ) : null} */}
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.nameRow}>
            <Image
              source={{ uri: shop.logoUri }}
              style={[styles.logo, styles.logoFallback]}
              contentFit="cover"
            />
            <View style={styles.nameBlock}>
              <Text style={styles.name}>{shop.name}</Text>
              <Text style={styles.category}>{shop.category}</Text>
            </View>
          </View>

          <Pressable
            onPress={() => setLocationsOpen(true)}
            style={({ pressed }) => [styles.locationsBtn, pressed && styles.locationsPressed]}>
            <View style={styles.locationsIcon}>
              <AppIcon name="mappin.and.ellipse" size={20} tintColor={brand.purple} />
            </View>
            <View style={styles.locationsText}>
              <Text style={styles.locationsTitle}>
                {hasMultiple ? locationsLabel(shop.locations.length) : 'Location'}
              </Text>
              <Text style={styles.locationsSubtitle} numberOfLines={1}>
                {nearest.location.label} · {nearest.location.address}
              </Text>
            </View>
            <AppIcon name="chevron.right" size={14} tintColor={brand.gray400} />
          </Pressable>

          {shop.details ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>About</Text>
              <Text style={styles.details}>{shop.details}</Text>
            </View>
          ) : null}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {promotions.length > 1 ? `${promotions.length} offers` : 'Offers'}
            </Text>
            {promotionsLoading ? (
              <ActivityIndicator color={brand.purple} style={styles.promoLoader} />
            ) : promotions.length > 0 ? (
              <View style={styles.promoList}>
                {promotions.map((promotion) => (
                  <PromotionTile
                    key={promotion.id}
                    promotion={promotion}
                    onClaim={setSelectedPromotion}
                  />
                ))}
              </View>
            ) : (
              <View style={styles.emptyPromos}>
                <AppIcon name="ticket.fill" size={24} tintColor={brand.gray400} />
                <Text style={styles.emptyText}>No active offers right now. Check back soon!</Text>
              </View>
            )}
          </View>

          <View style={styles.actionRow}>
            <Pressable
              onPress={() => (hasMultiple ? setLocationsOpen(true) : openShopInMaps(shop))}
              style={({ pressed }) => [styles.actionBtn, pressed && styles.actionPressed]}>
              <AppIcon name="map.fill" size={20} tintColor={brand.purple} />
              <Text style={styles.actionText}>
                {hasMultiple ? 'View locations' : 'View in maps'}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => callShop(shop)}
              style={({ pressed }) => [styles.actionBtn, pressed && styles.actionPressed]}>
              <AppIcon name="phone.fill" size={20} tintColor={brand.purple} />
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
      gap: 10,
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
    promoList: {
      gap: 12,
    },
    promoLoader: {
      paddingVertical: 20,
    },
    emptyPromos: {
      alignItems: 'center',
      gap: 8,
      paddingVertical: 24,
      backgroundColor: brand.purpleSoft,
      borderRadius: 16,
    },
    emptyText: {
      fontSize: 14,
      fontWeight: '500',
      color: brand.gray400,
      textAlign: 'center',
      paddingHorizontal: 20,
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
