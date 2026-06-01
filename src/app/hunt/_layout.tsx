import { Stack } from 'expo-router';

import { useBrand } from '@/hooks/use-brand';

export default function HuntLayout() {
  const brand = useBrand();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: brand.screen },
      }}
    />
  );
}
