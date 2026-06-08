import { AppIcon } from '@/components/ui/app-icon';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import type { EarnOpportunity } from '@/constants/rewards';
import { formatRewardBp } from '@/constants/rewards';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

type EarnCardProps = {
  item: EarnOpportunity;
  onPress?: () => void;
  isLast?: boolean;
};

export function EarnCard({ item, onPress, isLast }: EarnCardProps) {
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        !isLast && styles.rowBorder,
        pressed && styles.pressed,
      ]}>
      <View style={styles.iconWrap}>
        <AppIcon name={item.icon} size={20} tintColor={brand.purple} />
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
      <View style={styles.trailing}>
        <Text style={styles.reward}>{formatRewardBp(item.rewardBp)}</Text>
        <AppIcon name="chevron.right" size={12} tintColor={brand.gray400} />
      </View>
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
      paddingHorizontal: 16,
    },
    rowBorder: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: brand.gray200,
    },
    pressed: {
      backgroundColor: brand.purpleSoft,
    },
    iconWrap: {
      width: 44,
      height: 44,
      borderRadius: 14,
      backgroundColor: brand.purpleLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    body: {
      flex: 1,
      gap: 3,
    },
    title: {
      fontSize: 15,
      fontWeight: '700',
      color: brand.gray900,
    },
    description: {
      fontSize: 12,
      fontWeight: '500',
      color: brand.gray400,
      lineHeight: 16,
    },
    trailing: {
      alignItems: 'flex-end',
      gap: 6,
    },
    reward: {
      fontSize: 13,
      fontWeight: '800',
      color: brand.magenta,
    },
  };
}
