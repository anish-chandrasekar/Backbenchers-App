import { Dimensions, Text, View } from 'react-native';

import { BrandGradient } from '@/components/ui/brand-gradient';
import type { BrandPalette } from '@/constants/brand';
import { bpToInr, formatBp, formatInr } from '@/constants/rewards';
import { useThemedStyles } from '@/hooks/use-themed-styles';

const CARD_WIDTH = Dimensions.get('window').width - 48;

type BCardProps = {
  balanceBp?: number;
  memberName?: string;
};

export function BCard({ balanceBp = 0, memberName }: BCardProps) {
  const styles = useThemedStyles(createStyles);
  const inrValue = bpToInr(balanceBp);

  return (
    <View style={[styles.wrapper, { width: CARD_WIDTH }]}>
      <BrandGradient variant="hero" style={styles.card}>
        <View style={styles.glow} />

        <View style={styles.top}>
          <View style={styles.mark}>
            <Text style={styles.markText}>B</Text>
          </View>
          <View style={styles.topText}>
            <Text style={styles.cardTitle}>B Card</Text>
            <Text style={styles.cardSub}>Backbenchers Points</Text>
          </View>
        </View>

        <View style={styles.balanceBlock}>
          <Text style={styles.balanceLabel}>Available balance</Text>
          <Text style={styles.balance}>{formatBp(balanceBp)}</Text>
          <Text style={styles.inr}>≈ {formatInr(inrValue)}</Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.ratePill}>
            <Text style={styles.rate}>1 BP = ₹0.30</Text>
          </View>
          {memberName ? (
            <Text style={styles.member} numberOfLines={1}>
              {memberName}
            </Text>
          ) : (
            <Text style={styles.member}>Student account</Text>
          )}
        </View>
      </BrandGradient>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    wrapper: {
      alignSelf: 'center',
      borderRadius: 24,
      overflow: 'hidden',
      shadowColor: brand.purpleDeep,
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.22,
      shadowRadius: 20,
      elevation: 8,
    },
    card: {
      paddingHorizontal: 24,
      paddingVertical: 22,
      minHeight: 188,
      justifyContent: 'space-between',
      gap: 28,
    },
    glow: {
      position: 'absolute',
      top: -40,
      right: -30,
      width: 160,
      height: 160,
      borderRadius: 80,
      backgroundColor: 'rgba(255,255,255,0.1)',
    },
    top: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      zIndex: 1,
    },
    mark: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: 'rgba(255,255,255,0.18)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    markText: {
      fontSize: 22,
      fontWeight: '800',
      color: '#FFFFFF',
    },
    topText: {
      gap: 2,
    },
    cardTitle: {
      fontSize: 17,
      fontWeight: '700',
      color: '#FFFFFF',
      letterSpacing: -0.2,
    },
    cardSub: {
      fontSize: 13,
      fontWeight: '500',
      color: 'rgba(255,255,255,0.72)',
    },
    balanceBlock: {
      gap: 4,
      zIndex: 1,
    },
    balanceLabel: {
      fontSize: 12,
      fontWeight: '500',
      color: 'rgba(255,255,255,0.65)',
      letterSpacing: 0.3,
    },
    balance: {
      fontSize: 34,
      fontWeight: '700',
      color: '#FFFFFF',
      letterSpacing: -0.8,
      fontVariant: ['tabular-nums'],
    },
    inr: {
      fontSize: 15,
      fontWeight: '500',
      color: 'rgba(255,255,255,0.88)',
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      zIndex: 1,
    },
    ratePill: {
      backgroundColor: 'rgba(255,255,255,0.16)',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 999,
    },
    rate: {
      fontSize: 13,
      fontWeight: '600',
      color: '#FFFFFF',
    },
    member: {
      flex: 1,
      fontSize: 12,
      fontWeight: '500',
      color: 'rgba(255,255,255,0.55)',
      textAlign: 'right',
    },
  };
}
