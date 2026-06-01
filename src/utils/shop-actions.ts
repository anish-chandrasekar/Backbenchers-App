import * as Linking from 'expo-linking';
import { Alert, Platform } from 'react-native';

import type { HuntShop, ShopLocation } from '@/constants/hunt-shops';

export function openShopLocationInMaps(shop: HuntShop, location: ShopLocation) {
  const { latitude, longitude } = location.coordinate;
  const label = encodeURIComponent(`${shop.name} — ${location.label}`);
  const url =
    Platform.select({
      ios: `maps:0,0?q=${label}@${latitude},${longitude}`,
      android: `geo:${latitude},${longitude}?q=${latitude},${longitude}(${label})`,
      default: `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`,
    }) ?? `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

  Linking.openURL(url);
}

export function openShopInMaps(shop: HuntShop, location?: ShopLocation) {
  openShopLocationInMaps(shop, location ?? shop.locations[0]);
}

export function callShop(shop: HuntShop) {
  Linking.openURL(`tel:${shop.phone.replace(/\s/g, '')}`);
}

export function redeemDeal(shop: HuntShop) {
  Alert.alert(
    'Redeem deal',
    `Show your student ID at ${shop.name} to redeem ${shop.discountLabel}.`,
    [{ text: 'Got it' }],
  );
}
