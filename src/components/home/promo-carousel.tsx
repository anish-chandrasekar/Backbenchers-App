import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { BrandGradient } from '@/components/ui/brand-gradient';
import type { BrandPalette } from '@/constants/brand';
import { PROMO_SLIDES } from '@/constants/home-data';
import { getCarouselSlides, type PromoSlide } from '@/constants/promotions';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

const CARD_WIDTH = Dimensions.get('window').width - 48;
const CARD_GAP = 12;

export function PromoCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slides, setSlides] = useState<PromoSlide[]>(PROMO_SLIDES);
  const [loading, setLoading] = useState(true);
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  useEffect(() => {
    getCarouselSlides()
      .then((data) => {
        if (data.length > 0) setSlides(data);
      })
      .finally(() => setLoading(false));
  }, []);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / (CARD_WIDTH + CARD_GAP));
    setActiveIndex(index);
  };

  if (loading && slides.length === 0) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator color={brand.purple} />
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + CARD_GAP}
        decelerationRate="fast"
        contentContainerStyle={styles.scrollContent}
        onScroll={onScroll}
        scrollEventThrottle={16}>
        {slides.map((slide) => (
          <BrandGradient
            key={slide.id}
            variant={slide.gradient}
            style={[styles.card, { width: CARD_WIDTH }]}>
            <View style={styles.pattern}>
              {['%', '%', '%'].map((char, i) => (
                <Text key={i} style={styles.patternText}>
                  {char}
                </Text>
              ))}
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{slide.title}</Text>
              <Text style={styles.cardSubtitle}>{slide.subtitle}</Text>
              <Pressable
                style={styles.cta}
                onPress={() => {
                  if (slide.vendorId) router.push(`/hunt/${slide.vendorId}`);
                }}>
                <Text style={styles.ctaText}>{slide.cta}</Text>
              </Pressable>
            </View>
            <Text style={styles.mascot}>🎓</Text>
          </BrandGradient>
        ))}
      </ScrollView>
      <View style={styles.dots}>
        {slides.map((slide, i) => (
          <View key={slide.id} style={[styles.dot, i === activeIndex && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    wrapper: {
      gap: 12,
    },
    loader: {
      height: 168,
      alignItems: 'center',
      justifyContent: 'center',
    },
    scrollContent: {
      gap: CARD_GAP,
      paddingRight: 4,
    },
    card: {
      borderRadius: 24,
      padding: 22,
      minHeight: 168,
      overflow: 'hidden',
      justifyContent: 'space-between',
    },
    pattern: {
      ...StyleSheet.absoluteFill,
      flexDirection: 'row',
      flexWrap: 'wrap',
      opacity: 0.08,
      padding: 8,
      gap: 24,
    },
    patternText: {
      fontSize: 48,
      fontWeight: '800',
      color: '#FFFFFF',
    },
    cardContent: {
      gap: 6,
      zIndex: 1,
      maxWidth: '72%',
    },
    cardTitle: {
      fontSize: 28,
      fontWeight: '800',
      color: '#FFFFFF',
      letterSpacing: -0.5,
    },
    cardSubtitle: {
      fontSize: 14,
      fontWeight: '500',
      color: 'rgba(255,255,255,0.9)',
      lineHeight: 20,
    },
    cta: {
      marginTop: 10,
      alignSelf: 'flex-start',
      backgroundColor: brand.magenta,
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 999,
    },
    ctaText: {
      fontSize: 14,
      fontWeight: '700',
      color: '#FFFFFF',
    },
    mascot: {
      position: 'absolute',
      right: 16,
      bottom: 12,
      fontSize: 56,
      zIndex: 1,
    },
    dots: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 6,
    },
    dot: {
      width: 24,
      height: 4,
      borderRadius: 2,
      backgroundColor: brand.gray200,
    },
    dotActive: {
      backgroundColor: brand.purple,
      width: 32,
    },
  };
}
