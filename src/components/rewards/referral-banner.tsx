import { AppIcon } from '@/components/ui/app-icon';
import { Alert, Pressable, Share, StyleSheet, Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import { REFERRAL_CODE, REFERRAL_REWARD_BP, formatRewardBp } from '@/constants/rewards';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

type ReferralBannerProps = {
  compact?: boolean;
};

export function ReferralBanner({ compact }: ReferralBannerProps) {
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  const onInvite = async () => {
    const message = `Join me on Backbenchers! Code ${REFERRAL_CODE} — we both get ${formatRewardBp(REFERRAL_REWARD_BP)}.`;
    try {
      await Share.share({ message });
    } catch {
      Alert.alert('Invite friends', message);
    }
  };

  return (
    <View style={[styles.wrap, compact && styles.wrapCompact]}>
      <View style={styles.iconBox}>
        <AppIcon name="person.2.fill" size={22} tintColor={brand.purple} />
      </View>
      <View style={styles.copy}>
        <Text style={styles.title}>Invite friends</Text>
        <Text style={styles.subtitle}>
          {formatRewardBp(REFERRAL_REWARD_BP)} each · Code{' '}
          <Text style={styles.code}>{REFERRAL_CODE}</Text>
        </Text>
      </View>
      <Pressable
        onPress={onInvite}
        style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}>
        <Text style={styles.ctaText}>Invite</Text>
      </Pressable>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    wrap: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 16,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: brand.gray200,
    },
    wrapCompact: {
      borderBottomWidth: 0,
    },
    iconBox: {
      width: 48,
      height: 48,
      borderRadius: 14,
      backgroundColor: brand.purpleLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    copy: {
      flex: 1,
      gap: 3,
    },
    title: {
      fontSize: 16,
      fontWeight: '700',
      color: brand.gray900,
    },
    subtitle: {
      fontSize: 13,
      fontWeight: '500',
      color: brand.gray600,
      lineHeight: 18,
    },
    code: {
      fontWeight: '800',
      color: brand.purple,
      letterSpacing: 0.5,
    },
    cta: {
      backgroundColor: brand.magenta,
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 12,
    },
    ctaPressed: {
      opacity: 0.9,
    },
    ctaText: {
      fontSize: 14,
      fontWeight: '700',
      color: brand.white,
    },
  };
}
