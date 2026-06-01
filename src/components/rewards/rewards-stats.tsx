import { Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import { formatBp } from '@/constants/rewards';
import { useThemedStyles } from '@/hooks/use-themed-styles';

type RewardsStatsProps = {
  lifetimeBp: number;
  monthBp: number;
};

export function RewardsStats({ lifetimeBp, monthBp }: RewardsStatsProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.row}>
      <View style={styles.stat}>
        <Text style={styles.label}>Lifetime earned</Text>
        <Text style={styles.value}>{formatBp(lifetimeBp)}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.stat}>
        <Text style={styles.label}>This month</Text>
        <Text style={[styles.value, styles.valueAccent]}>+{formatBp(monthBp)}</Text>
      </View>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    row: {
      flexDirection: 'row',
      backgroundColor: brand.white,
      borderRadius: 18,
      paddingVertical: 16,
      paddingHorizontal: 20,
      borderWidth: 1,
      borderColor: brand.gray100,
    },
    stat: {
      flex: 1,
      gap: 4,
    },
    divider: {
      width: 1,
      backgroundColor: brand.gray200,
      marginHorizontal: 16,
    },
    label: {
      fontSize: 12,
      fontWeight: '500',
      color: brand.gray400,
    },
    value: {
      fontSize: 18,
      fontWeight: '800',
      color: brand.gray900,
      letterSpacing: -0.3,
    },
    valueAccent: {
      color: brand.magenta,
    },
  };
}
