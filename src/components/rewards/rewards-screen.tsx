import { AppIcon } from '@/components/ui/app-icon';
import { router } from 'expo-router';
import { Alert, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BCard } from '@/components/rewards/b-card';
import { EarnCard } from '@/components/rewards/earn-card';
import { ReferralBanner } from '@/components/rewards/referral-banner';
import { RewardsStats } from '@/components/rewards/rewards-stats';
import { WalletQuickActions } from '@/components/rewards/wallet-quick-actions';
import type { BrandPalette } from '@/constants/brand';
import {
  EARN_OPPORTUNITIES,
  MOCK_BP_BALANCE,
  RECENT_ACTIVITY,
  REFERRAL_CODE,
  REFERRAL_REWARD_BP,
  formatRewardBp,
} from '@/constants/rewards';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

const LIFETIME_BP = 8_420;
const MONTH_BP = 640;

async function shareReferral() {
  const message = `Join me on Backbenchers! Code ${REFERRAL_CODE} — we both get ${formatRewardBp(REFERRAL_REWARD_BP)}.`;
  try {
    await Share.share({ message });
  } catch {
    Alert.alert('Invite friends', message);
  }
}

function handleEarnPress(id: string) {
  switch (id) {
    case 'referral':
      shareReferral();
      return;
    case 'redeem':
      router.push('/hunt');
      return;
    case 'profile':
      router.push('/profile');
      return;
    default:
      Alert.alert('Coming soon', 'This reward track launches in the next update.');
  }
}

function SectionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const sectionStyles = useThemedStyles(createSectionStyles);

  return (
    <View style={sectionStyles.card}>
      <View style={sectionStyles.header}>
        <Text style={sectionStyles.title}>{title}</Text>
        {subtitle ? <Text style={sectionStyles.subtitle}>{subtitle}</Text> : null}
      </View>
      {children}
    </View>
  );
}

function createSectionStyles(brand: BrandPalette) {
  return {
    card: {
      backgroundColor: brand.white,
      borderRadius: 22,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: brand.gray100,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 10,
      elevation: 2,
    },
    header: {
      paddingHorizontal: 18,
      paddingTop: 18,
      paddingBottom: 4,
      gap: 2,
    },
    title: {
      fontSize: 17,
      fontWeight: '800',
      color: brand.gray900,
      letterSpacing: -0.2,
    },
    subtitle: {
      fontSize: 13,
      fontWeight: '500',
      color: brand.gray400,
    },
  };
}

export function RewardsScreen() {
  const insets = useSafeAreaInsets();
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + Spacing.two,
            paddingBottom: insets.bottom + BottomTabInset + Spacing.four,
          },
        ]}>
        <View style={styles.header}>
          {/* <View>
            <Text style={styles.eyebrow}>Wallet</Text>
            <Text style={styles.title}>Backbenchers Points</Text>
          </View>
          <Pressable style={styles.helpBtn}>
            <SymbolView name="questionmark.circle" size={22} tintColor={brand.gray400} />
          </Pressable> */}
        </View>

        <BCard balanceBp={MOCK_BP_BALANCE} memberName=" Virat Kohli" />

        <WalletQuickActions
          actions={[
            {
              id: 'earn',
              label: 'Earn BP',
              icon: 'plus.circle.fill',
              onPress: () => router.push('/hunt'),
            },
            {
              id: 'history',
              label: 'History',
              icon: 'clock.arrow.circlepath',
              onPress: () =>
                Alert.alert('History', 'Full transaction history is coming soon.'),
            },
            // {
            //   id: 'scan',
            //   label: 'Scan',
            //   icon: 'qrcode',
            //   onPress: () => Alert.alert('Scan', 'Scan at partner stores to redeem BP.'),
            // },
          ]}
        />

        <RewardsStats lifetimeBp={LIFETIME_BP} monthBp={MONTH_BP} />

        <SectionCard title="Grow your balance" subtitle="Ways to stack points on backbenchers">
          <ReferralBanner />
          {EARN_OPPORTUNITIES.filter((o) => o.id !== 'referral').map((item, index, arr) => (
            <EarnCard
              key={item.id}
              item={item}
              isLast={index === arr.length - 1}
              onPress={() => handleEarnPress(item.id)}
            />
          ))}
        </SectionCard>

        <SectionCard title="Recent activity" subtitle="Last 7 days">
          {RECENT_ACTIVITY.map((item, index) => (
            <View
              key={item.id}
              style={[styles.activityRow, index < RECENT_ACTIVITY.length - 1 && styles.activityBorder]}>
              <View style={styles.activityIcon}>
                <Text style={styles.activityIconText}>B</Text>
              </View>
              <View style={styles.activityBody}>
                <Text style={styles.activityLabel}>{item.label}</Text>
                <Text style={styles.activityWhen}>{item.when}</Text>
              </View>
              <Text style={styles.activityBp}>{item.bp}</Text>
            </View>
          ))}
        </SectionCard>

        <View style={styles.disclaimer}>
          <AppIcon name="lock.fill" size={14} tintColor={brand.gray400} />
          <Text style={styles.disclaimerText}>
            Secured for verified students · 1 BP = ₹0.30 · Points don&apos;t expire while active
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    screen: {
      flex: 1,
      backgroundColor: brand.screen,
    },
    content: {
      paddingHorizontal: Spacing.three,
      gap: 16,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: 4,
    },
    eyebrow: {
      fontSize: 13,
      fontWeight: '600',
      color: brand.purple,
      textTransform: 'uppercase',
      letterSpacing: 0.8,
      marginBottom: 2,
    },
    title: {
      fontSize: 26,
      fontWeight: '800',
      color: brand.gray900,
      letterSpacing: -0.5,
    },
    helpBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: brand.white,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: brand.gray100,
    },
    activityRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 14,
      paddingHorizontal: 18,
    },
    activityBorder: {
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: brand.gray200,
    },
    activityIcon: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: brand.purpleLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    activityIconText: {
      fontSize: 16,
      fontWeight: '800',
      color: brand.purple,
    },
    activityBody: {
      flex: 1,
      gap: 2,
    },
    activityLabel: {
      fontSize: 15,
      fontWeight: '600',
      color: brand.gray900,
    },
    activityWhen: {
      fontSize: 12,
      fontWeight: '500',
      color: brand.gray400,
    },
    activityBp: {
      fontSize: 14,
      fontWeight: '700',
      color: brand.magenta,
      fontVariant: ['tabular-nums'],
    },
    disclaimer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingHorizontal: 4,
      paddingTop: 4,
    },
    disclaimerText: {
      flex: 1,
      fontSize: 11,
      fontWeight: '500',
      color: brand.gray400,
      lineHeight: 16,
    },
  };
}
