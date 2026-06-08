import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';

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
              style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
              onPress={() => {
                if (offer.vendorId) router.push(`/hunt/${offer.vendorId}`);
              }}>

              {/* Image */}
              <View style={styles.imageWrap}>
                <Image
                  source={{ uri: offer.imageUri }}
                  style={styles.image}
                  contentFit="cover"
                />

                {/* Dark gradient scrim at bottom of image */}
                <View style={styles.scrim} />

                {/* Discount label — bottom-left over image */}
                {offer.discountLabel ? (
                  <BrandGradient variant="card" style={styles.discountBadge}>
                    <Text style={styles.discountText} numberOfLines={2}>
                      {offer.discountLabel}
                    </Text>
                  </BrandGradient>
                ) : null}
              </View>

              {/* Footer */}
              <View style={styles.footer}>
                <View style={styles.footerTop}>
                  <View style={styles.footerLeft}>
                    <Text style={styles.category}>{offer.category}</Text>
                    <Text style={styles.name} numberOfLines={1}>
                      {offer.name}
                    </Text>
                  </View>

                  {/* Deals pill — bottom-right of footer */}
                  {offer.deals ? (
                    <View style={styles.dealsPill}>
                      <Text style={styles.dealsCount}>{offer.deals}</Text>
                      <Text style={styles.dealsLabel}>{offer.deals === 1 ? 'deal' : 'deals'}</Text>
                    </View>
                  ) : null}
                </View>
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

    // Card
    card: {
      width: 240,
      backgroundColor: brand.white,
      borderRadius: 20,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: brand.gray100,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 16,
      elevation: 4,
    },
    cardPressed: {
      opacity: 0.93,
      transform: [{ scale: 0.98 }],
    },

    // Image area
    imageWrap: {
      height: 150,
      position: 'relative',
    },
    image: {
      width: '100%',
      height: '100%',
    },

    // Subtle dark scrim so discount badge text pops
    scrim: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 64,
      backgroundColor: 'rgba(0,0,0,0.28)',
    },

    // Discount label: pill sitting bottom-left over the image
    discountBadge: {
      position: 'absolute',
      bottom: 10,
      left: 10,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 5,
      maxWidth: '75%',
      overflow: 'hidden',
    },
    discountText: {
      fontSize: 11,
      fontWeight: '700',
      color: '#FFFFFF',
      lineHeight: 15,
    },

    // Footer
    footer: {
      padding: 12,
    },
    footerTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
    },
    footerLeft: {
      flex: 1,
      gap: 2,
    },
    category: {
      fontSize: 11,
      fontWeight: '600',
      color: brand.purpleMuted,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    name: {
      fontSize: 16,
      fontWeight: '700',
      color: brand.gray900,
    },

    // Deals pill: sits right side of footer
    dealsPill: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.purpleLight,
      borderRadius: 10,
      paddingHorizontal: 10,
      paddingVertical: 6,
      minWidth: 44,
    },
    dealsCount: {
      fontSize: 15,
      fontWeight: '800',
      color: brand.purple,
      lineHeight: 18,
    },
    dealsLabel: {
      fontSize: 9,
      fontWeight: '600',
      color: brand.purpleMuted,
      textTransform: 'uppercase',
      letterSpacing: 0.4,
    },
  };
}