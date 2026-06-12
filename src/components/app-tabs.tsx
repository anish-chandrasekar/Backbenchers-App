import { useBrand } from '@/hooks/use-brand';
import { Image } from 'expo-image';
import { Tabs } from 'expo-router';
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useMemo } from 'react';
import { Platform } from 'react-native';
export default function AppTabs() {
  const brand = useBrand();

  const tabsConfig = useMemo(
    () => ({
      backgroundColor: brand.white,
      indicatorColor: brand.purpleLight,
      iconColor: brand.gray400,
      tintColor: brand.purple,
      labelStyle: {
        default: { color: brand.gray400 },
        selected: { color: brand.purple },
      },
    }),
    [brand]
  );

  if (Platform.OS === 'android') {
    return (
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: brand.purple,
          tabBarInactiveTintColor: brand.gray400,
          tabBarStyle: {
            backgroundColor: brand.white,
          },
          tabBarLabelStyle: {
            // fontWeight: 'bold',
            fontSize: 12,
          }
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({focused}) => <Image source={focused? require('@/assets/icons/focusedhome.svg') : require('@/assets/icons/home.svg')} style={{ width: 22, height: 22 }} />            
          }}
        />

        <Tabs.Screen
          name="hunt"
          options={{
            title: 'Hunt',
            tabBarIcon: ({focused}) => <Image source={focused? require('@/assets/icons/focusedsearch.svg') : require('@/assets/icons/search.svg')} style={{ width: 20, height: 20 }} />            
          }}
        />

        <Tabs.Screen
          name="rewards"
          options={{
            title: 'Wallet',
            tabBarIcon: ({focused}) => <Image source={focused? require('@/assets/icons/focusedcard.svg') : require('@/assets/icons/card.svg')} style={{ width: 24, height: 24 }} />            
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({focused}) => <Image source={focused? require('@/assets/icons/focuseduser.svg') : require('@/assets/icons/user.svg')} style={{ width: 28, height: 28 }} />            
          }}
        />
      </Tabs>
    );
  }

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
          md={{
            default: 'account_balance_wallet',
            selected: 'account_balance_wallet',
          }}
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