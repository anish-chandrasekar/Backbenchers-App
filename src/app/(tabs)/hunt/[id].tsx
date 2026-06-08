import { Redirect, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { ShopDetailScreen } from '@/components/hunt/shop-detail-screen';
import { getShopById, type HuntShop } from '@/constants/hunt-shops';
import { getPromotionsByVendor, type Promotion } from '@/constants/promotions';

export default function ShopDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [shop, setShop] = useState<HuntShop | null>(null);
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [promotionsLoading, setPromotionsLoading] = useState(true);

  useEffect(() => {
    loadShop();
  }, [id]);

  async function loadShop() {
    if (!id) {
      setLoading(false);
      setPromotionsLoading(false);
      return;
    }

    try {
      const shopData = await getShopById(id);
      setShop(shopData);

      if (shopData) {
        const promoData = await getPromotionsByVendor(id);
        if (promoData.length > 0) {
          setPromotions(promoData);
          console.log(promoData)
        } else if (shopData.discountLabel) {
          setPromotions([
            {
              id: `fallback-${shopData.id}`,
              vendorId: shopData.id,
              title: shopData.discountLabel,
              description: shopData.details,
              discountLabel: shopData.discountLabel,
              terms: '',
              validUntil: null,
            },
          ]);
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setPromotionsLoading(false);
    }
  }
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!shop) {
    return <Redirect href="/hunt" />;
  }
  console.log(promotions)
  return (
    <ShopDetailScreen
      shop={shop}
      promotions={promotions}
      promotionsLoading={promotionsLoading}
    />
  );
}
