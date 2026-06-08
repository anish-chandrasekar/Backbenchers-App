import { AppIcon } from '@/components/ui/app-icon';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import type { ProfileMenuItem } from '@/constants/profile';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

type ProfileMenuRowProps = {
  item: ProfileMenuItem;
  onPress?: () => void;
  isLast?: boolean;
};

export function ProfileMenuRow({ item, onPress, isLast }: ProfileMenuRowProps) {
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);
  const tint = item.destructive ? '#DC2626' : brand.purple;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        !isLast && styles.border,
        pressed && styles.pressed,
      ]}>
      <View style={[styles.iconWrap, item.destructive && styles.iconDestructive]}>
        <AppIcon name={item.icon} size={18} tintColor={tint} />
      </View>
      <View style={styles.body}>
        <Text style={[styles.label, item.destructive && styles.labelDestructive]}>
          {item.label}
        </Text>
        {item.subtitle ? <Text style={styles.subtitle}>{item.subtitle}</Text> : null}
      </View>
      {!item.destructive ? (
        <AppIcon name="chevron.right" size={13} tintColor={brand.gray400} />
      ) : null}
    </Pressable>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 14,
      paddingHorizontal: 18,
    },
    border: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: brand.gray200,
    },
    pressed: {
      backgroundColor: brand.purpleSoft,
    },
    iconWrap: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: brand.purpleLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconDestructive: {
      backgroundColor: '#FEE2E2',
    },
    body: {
      flex: 1,
      gap: 2,
    },
    label: {
      fontSize: 15,
      fontWeight: '600',
      color: brand.gray900,
    },
    labelDestructive: {
      color: '#DC2626',
    },
    subtitle: {
      fontSize: 12,
      fontWeight: '500',
      color: brand.gray400,
    },
  };
}
