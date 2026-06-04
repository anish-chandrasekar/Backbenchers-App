import { Redirect, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  View,
} from "react-native";

import { ShopDetailScreen } from "@/components/hunt/shop-detail-screen";

import {
  getShopById,
  type HuntShop,
} from "@/constants/hunt-shops";

export default function ShopDetailRoute() {
  const { id } =
    useLocalSearchParams<{ id: string }>();

  const [shop, setShop] =
    useState<HuntShop | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadShop();
  }, [id]);

  async function loadShop() {
    if (!id) {
      setLoading(false);
      return;
    }

    try {
      const data =
        await getShopById(id);

      setShop(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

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

  if (!shop) {
    return <Redirect href="/hunt" />;
  }

  return (
    <ShopDetailScreen shop={shop} />
  );
}