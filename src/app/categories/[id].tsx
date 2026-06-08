import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { BrandPalette } from '@/constants/brand';
import type { catShops } from '@/constants/home-data';
import { getShopsbyCategory } from '@/constants/home-data';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

export default function CategoryPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);
  const [shops, setShops] = useState<catShops[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getShopsbyCategory(id).then(setShops).finally(() => setLoading(false));
  }, [id]);

  const categoryTitle = id
    ? id.charAt(0).toUpperCase() + id.slice(1).toLowerCase()
    : 'Category';

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backArrow}>←</Text>
        </Pressable>

        <Text style={styles.title}>{categoryTitle}</Text>

        <View style={styles.countPill}>
          <Text style={styles.countText}>
            {loading ? '—' : `${shops.length} shops`}
          </Text>
        </View>
      </View>

      {loading ? (
        <ActivityIndicator
          color={brand.purple}
          style={styles.loader}
          size="large"
        />
      ) : shops.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🏪</Text>
          <Text style={styles.emptyTitle}>No shops yet</Text>
          <Text style={styles.emptySubtitle}>
            Check back soon for {categoryTitle.toLowerCase()} deals
          </Text>
        </View>
      ) : (
        <FlatList
          data={shops}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [
                styles.card,
                pressed && styles.cardPressed,
              ]}
              onPress={() => router.push(`/hunt/${item.vendor_id}`)}>

              {/* Shop Image */}
              <Image
                source={{ uri: item.logoUri }}
                style={styles.image}
                contentFit="cover"
              />

              {/* Info */}
              <View style={styles.info}>
                <Text style={styles.shopName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.categoryTag}>
                  {categoryTitle}
                </Text>
              </View>

              {/* Deals pill */}
              <View style={styles.dealsPill}>
                <Text style={styles.dealsCount}>{item.dealCount}</Text>
                <Text style={styles.dealsLabel}>{item.dealCount === 1 ? 'deal' : 'deals'}</Text>
              </View>
            </Pressable>
          )}
        />
      )}
    </SafeAreaView>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    safe: {
      flex: 1,
      backgroundColor: brand.background ?? brand.gray100,
    },

    // Header
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 16,
    },
    backBtn: {
      width: 36,
      height: 36,
      borderRadius: 12,
      backgroundColor: brand.white,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: brand.gray100,
    },
    backArrow: {
      fontSize: 18,
      color: brand.gray900,
      lineHeight: 22,
    },
    title: {
      fontSize: 22,
      fontWeight: '800',
      color: brand.gray900,
      letterSpacing: -0.3,
    },
    countPill: {
      backgroundColor: brand.purpleLight,
      borderRadius: 10,
      paddingHorizontal: 10,
      paddingVertical: 6,
    },
    countText: {
      fontSize: 12,
      fontWeight: '700',
      color: brand.purple,
    },

    // List
    list: {
      paddingHorizontal: 20,
      paddingBottom: 32,
      gap: 12,
    },

    // Card
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: brand.white,
      borderRadius: 18,
      padding: 12,
      gap: 14,
      borderWidth: 1,
      borderColor: brand.gray100,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.06,
      shadowRadius: 10,
      elevation: 3,
    },
    cardPressed: {
      opacity: 0.92,
      transform: [{ scale: 0.985 }],
    },

    // Image
    image: {
      width: 64,
      height: 64,
      borderRadius: 14,
      backgroundColor: brand.gray100,
    },

    // Info
    info: {
      flex: 1,
      gap: 4,
    },
    shopName: {
      fontSize: 16,
      fontWeight: '700',
      color: brand.gray900,
    },
    categoryTag: {
      fontSize: 12,
      fontWeight: '600',
      color: brand.purpleMuted,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },

    // Deals pill
    dealsPill: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.purpleLight,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 8,
      minWidth: 48,
    },
    dealsCount: {
      fontSize: 17,
      fontWeight: '800',
      color: brand.purple,
      lineHeight: 20,
    },
    dealsLabel: {
      fontSize: 9,
      fontWeight: '600',
      color: brand.purpleMuted,
      textTransform: 'uppercase',
      letterSpacing: 0.4,
    },

    // Loader
    loader: {
      flex: 1,
      justifyContent: 'center',
    },

    // Empty state
    emptyState: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      paddingBottom: 60,
    },
    emptyIcon: {
      fontSize: 52,
    },
    emptyTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: brand.gray900,
    },
    emptySubtitle: {
      fontSize: 14,
      color: brand.gray400,
      textAlign: 'center',
      paddingHorizontal: 40,
    },
  };
}