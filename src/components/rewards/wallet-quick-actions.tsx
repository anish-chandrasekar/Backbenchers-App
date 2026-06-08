import { AppIcon } from '@/components/ui/app-icon';
import { Pressable, Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

type Action = {
  id: string;
  label: string;
  icon: 'plus.circle.fill' | 'clock.arrow.circlepath' | 'qrcode';
  onPress?: () => void;
};

type WalletQuickActionsProps = {
  actions: Action[];
};

export function WalletQuickActions({ actions }: WalletQuickActionsProps) {
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.row}>
      {actions.map((action) => (
        <Pressable
          key={action.id}
          onPress={action.onPress}
          style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
          <View style={styles.iconCircle}>
            <AppIcon name={action.icon} size={22} tintColor={brand.purple} />
          </View>
          <Text style={styles.label}>{action.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    row: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      backgroundColor: brand.white,
      borderRadius: 20,
      paddingVertical: 18,
      paddingHorizontal: 8,
      borderWidth: 1,
      borderColor: brand.gray100,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 8,
      elevation: 2,
    },
    item: {
      alignItems: 'center',
      gap: 8,
      minWidth: 72,
    },
    pressed: {
      opacity: 0.75,
    },
    iconCircle: {
      width: 48,
      height: 48,
      borderRadius: 16,
      backgroundColor: brand.purpleSoft,
      alignItems: 'center',
      justifyContent: 'center',
    },
    label: {
      fontSize: 12,
      fontWeight: '600',
      color: brand.gray600,
    },
  };
}
