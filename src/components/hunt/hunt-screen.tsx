import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  FlatList,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { HuntHeader } from '@/components/hunt/hunt-header';
import { ShopCard } from '@/components/hunt/shop-card';
import type { BrandPalette } from '@/constants/brand';
import { HUNT_SHOPS } from '@/constants/hunt-shops';
import { useHuntLocation } from '@/hooks/use-hunt-location';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import { BottomTabInset, Spacing } from '@/constants/theme';

export function HuntScreen() {
  const insets = useSafeAreaInsets();
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);
  const { center } = useHuntLocation();
  const [query, setQuery] = useState('');

  const filteredShops = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HUNT_SHOPS;
    return HUNT_SHOPS.filter(
      (shop) =>
        shop.name.toLowerCase().includes(q) ||
        shop.category.toLowerCase().includes(q) ||
        shop.discountLabel.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <View style={styles.screen}>
      <View
        style={[
          styles.header,
          { paddingTop: insets.top + Spacing.two, paddingHorizontal: Spacing.three },
        ]}>
        <HuntHeader />
        <View style={styles.searchRow}>
          <SymbolView name="magnifyingglass" size={18} tintColor={brand.gray400} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search shops or deals…"
            placeholderTextColor={brand.gray400}
            style={styles.searchInput}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
        </View>
      </View>

      <FlatList
        data={filteredShops}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + BottomTabInset + Spacing.three },
        ]}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyTitle}>No shops found</Text>
            <Text style={styles.emptySubtitle}>Try a different search term.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <ShopCard
            shop={item}
            center={center}
            onPress={() => router.push(`/hunt/${item.id}`)}
          />
        )}
      />
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    screen: {
      flex: 1,
      backgroundColor: brand.gray50,
    },
    header: {
      gap: 14,
      paddingBottom: Spacing.two,
      backgroundColor: brand.screen,
      borderBottomWidth: 1,
      borderBottomColor: brand.gray100,
    },
    searchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      backgroundColor: brand.gray50,
      borderRadius: 999,
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderWidth: 1,
      borderColor: brand.gray200,
    },
    searchInput: {
      flex: 1,
      fontSize: 15,
      fontWeight: '500',
      color: brand.gray900,
      padding: 0,
    },
    list: {
      padding: Spacing.three,
      gap: 14,
    },
    separator: {
      height: 14,
    },
    empty: {
      alignItems: 'center',
      paddingTop: 48,
      gap: 8,
    },
    emptyEmoji: {
      fontSize: 40,
    },
    emptyTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: brand.gray900,
    },
    emptySubtitle: {
      fontSize: 14,
      color: brand.gray400,
      textAlign: 'center',
    },
  };
}
