import { Redirect, useLocalSearchParams } from 'expo-router';

import { ShopDetailScreen } from '@/components/hunt/shop-detail-screen';
import { getShopById } from '@/constants/hunt-shops';

export default function ShopDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const shop = id ? getShopById(id) : undefined;

  if (!shop) {
    return <Redirect href="/hunt" />;
  }

  return <ShopDetailScreen shop={shop} />;
}
