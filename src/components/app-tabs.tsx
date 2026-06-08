import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useMemo } from 'react';

import { useBrand } from '@/hooks/use-brand';

export default function AppTabs() {
  const brand = useBrand();

  const tabsConfig = useMemo(() => ({
    backgroundColor: brand.white,
    indicatorColor: brand.purpleLight,
    iconColor: brand.gray400,
    tintColor: brand.purple,
    labelStyle: {
      default: { color: brand.gray400 },
      selected: { color: brand.purple },
    },
  }), [brand]);

  return (
    <NativeTabs {...tabsConfig}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'house', selected: 'house.fill' }}
          md={{ default: 'home', selected: 'home' }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="hunt">
        <NativeTabs.Trigger.Label>Hunt</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="magnifyingglass" md="search" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="rewards">
        <NativeTabs.Trigger.Label>Wallet</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'creditcard', selected: 'creditcard.fill' }}
          md={{ default: 'account_balance_wallet', selected: 'account_balance_wallet' }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'person', selected: 'person.fill' }}
          md={{ default: 'person', selected: 'person' }}
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}