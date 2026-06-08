import { router } from "expo-router";
import { AppIcon } from "@/components/ui/app-icon";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HuntHeader } from "@/components/hunt/hunt-header";
import { ShopCard } from "@/components/hunt/shop-card";

import type { BrandPalette } from "@/constants/brand";
import {
  getNearbyShops,
  type HuntShop,
} from "@/constants/hunt-shops";

import { BottomTabInset, Spacing } from "@/constants/theme";
import { useBrand } from "@/hooks/use-brand";
import { useHuntLocation } from "@/hooks/use-hunt-location";
import { useThemedStyles } from "@/hooks/use-themed-styles";

export function HuntScreen() {
  const insets = useSafeAreaInsets();
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  const { center, city } = useHuntLocation();

  const [query, setQuery] = useState("");
  const [shops, setShops] = useState<HuntShop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!center) return;
    loadShops();
  }, [center]);

  async function loadShops() {
    try {
      setLoading(true);

      const data = await getNearbyShops(
        center.latitude,
        center.longitude,
        50000
      );

      setShops(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const filteredShops = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) return shops;

    return shops.filter(
      (shop) =>
        shop.name.toLowerCase().includes(q) ||
        shop.category.toLowerCase().includes(q) ||
        shop.discountLabel.toLowerCase().includes(q)
    );
  }, [query, shops]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + Spacing.two,
            paddingHorizontal: Spacing.three,
          },
        ]}
      >
        <HuntHeader city={city ?? ""} />

        <View style={styles.searchRow}>
          <AppIcon
            name="magnifyingglass"
            size={18}
            tintColor={brand.gray400}
          />

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search shops or deals..."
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
          {
            paddingBottom:
              insets.bottom +
              BottomTabInset +
              Spacing.three,
          },
        ]}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🚀</Text>
            <Text style={styles.emptyTitle}>
              We're just getting started here
            </Text>
            <Text style={styles.emptySubtitle}>
              New stores are joining every week. Check back soon or try expanding your search radius.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <ShopCard
            shop={item}
            center={center}
            onPress={() =>
              router.push(`/hunt/${item.id}`)
            }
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
      flexDirection: "row",
      alignItems: "center",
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
      fontWeight: "500",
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
      alignItems: "center",
      paddingTop: 48,
      gap: 8,
    },

    emptyEmoji: {
      fontSize: 40,
    },

    emptyTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: brand.gray900,
    },

    emptySubtitle: {
      fontSize: 14,
      color: brand.gray400,
      textAlign: "center",
    },
  };
}