import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { BrandGradient } from '@/components/ui/brand-gradient';
import type { BrandPalette } from '@/constants/brand';
import { TRENDING_OFFERS } from '@/constants/home-data';
import { getTrendingOffers, type TrendingOffer } from '@/constants/promotions';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

export function TrendingOffers() {
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);
  const [offers, setOffers] = useState<TrendingOffer[]>(
    TRENDING_OFFERS.map((o) => ({
      id: o.id,
      name: o.name,
      category: o.category,
      discountLabel: o.discountLabel,
      imageUri: o.imageUri,
    })),
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTrendingOffers()
      .then((data) => {
        if (data.length > 0) setOffers(data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>
        TRENDING <Text style={styles.headingAccent}>OFFERS 🔥</Text>
      </Text>
      {loading && offers.length === 0 ? (
        <ActivityIndicator color={brand.purple} style={styles.loader} />
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scroll}>
          {offers.map((offer) => (
            <Pressable
              key={offer.id}
              style={styles.card}
              onPress={() => {
                if (offer.vendorId) router.push(`/hunt/${offer.vendorId}`);
              }}>
              <View style={styles.imageWrap}>
                <Image source={{ uri: offer.imageUri }} style={styles.image} contentFit="cover" />
                <Pressable style={styles.favorite}>
                  <AppIcon name="heart" size={18} tintColor={brand.gray900} />
                </Pressable>
                {offer.discountLabel ? (
                  <BrandGradient variant="card" style={styles.discountBadge}>
                    <Text style={styles.discountText}>{offer.discountLabel}</Text>
                  </BrandGradient>
                ) : null}
              </View>
              <View style={styles.footer}>
                <Text style={styles.category}>{offer.category}</Text>
                <Text style={styles.name}>{offer.name}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    section: {
      gap: 16,
    },
    loader: {
      paddingVertical: 40,
    },
    heading: {
      fontSize: 22,
      fontWeight: '800',
      color: brand.gray900,
      letterSpacing: -0.3,
    },
    headingAccent: {
      color: brand.magenta,
    },
    scroll: {
      gap: 14,
      paddingRight: 4,
    },
    card: {
      width: 260,
      backgroundColor: brand.white,
      borderRadius: 20,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: brand.gray100,
      shadowColor: brand.purple,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 3,
    },
    imageWrap: {
      height: 160,
      position: 'relative',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    favorite: {
      position: 'absolute',
      top: 12,
      right: 12,
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: brand.white,
      alignItems: 'center',
      justifyContent: 'center',
    },
    discountBadge: {
      position: 'absolute',
      bottom: 12,
      right: 12,
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    discountText: {
      fontSize: 9,
      fontWeight: '800',
      color: '#FFFFFF',
      textAlign: 'center',
    },
    footer: {
      padding: 14,
      gap: 2,
    },
    category: {
      fontSize: 12,
      fontWeight: '600',
      color: brand.purpleMuted,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    name: {
      fontSize: 18,
      fontWeight: '700',
      color: brand.gray900,
    },
  };
}
