import { router } from 'expo-router';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProfileMenuRow } from '@/components/profile/profile-menu-row';
import { AppIcon } from '@/components/ui/app-icon';
import { BrandGradient } from '@/components/ui/brand-gradient';
import { SectionCard } from '@/components/ui/section-card';
import type { BrandPalette } from '@/constants/brand';
import { MOCK_PROFILE, PROFILE_MENU } from '@/constants/profile';
import { formatBp } from '@/constants/rewards';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

function handleMenuPress(
  id: string,
  signOut: () => Promise<void>,
) {
  switch (id) {
    case 'rewards':
      router.push('/rewards');
      return;
    case 'saved':
      router.push('/hunt');
      return;
    case 'logout':
      Alert.alert('Log out', 'Are you sure you want to log out?', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log out',
          style: 'destructive',
          onPress: () => {
            signOut().then(() => router.replace('/auth/login'));
          },
        },
      ]);
      return;
    default:
      Alert.alert('Coming soon', 'This setting will be available in a future update.');
  }
}

export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);
  const { session, profile, loading, signOut } = useAuth();

  if (!loading && !session) {
    return (
      <View style={[styles.screen, styles.authGate]}>
        <Text style={styles.gateTitle}>Sign in to your account</Text>
        <Text style={styles.gateSubtitle}>
          Access your student profile, saved deals, and BP balance
        </Text>
        <Pressable
          onPress={() => router.push('/auth/login')}
          style={({ pressed }) => [styles.gateBtn, pressed && styles.gateBtnPressed]}>
          <Text style={styles.gateBtnText}>Sign in</Text>
        </Pressable>
        <Pressable onPress={() => router.push('/auth/signup')}>
          <Text style={styles.gateLink}>Create account</Text>
        </Pressable>
      </View>
    );
  }

  const display = profile ?? {
    fullName: MOCK_PROFILE.name,
    email: MOCK_PROFILE.email,
    campus: MOCK_PROFILE.campus,
    studentId: MOCK_PROFILE.studentId,
    year: MOCK_PROFILE.year,
    verified: MOCK_PROFILE.verified,
    dealsSaved: MOCK_PROFILE.dealsSaved,
    bpBalance: MOCK_PROFILE.bpBalance,
  };

  const initials = display.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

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
        <View style={styles.profileHero}>
          <BrandGradient variant="soft" style={styles.avatarRing}>
            <View style={styles.avatar}>
              <Text style={styles.initials}>{initials}</Text>
            </View>
          </BrandGradient>
          <Text style={styles.name}>{display.fullName}</Text>
          <Text style={styles.email}>{display.email}</Text>
          <View style={styles.metaRow}>
            {display.campus ? (
              <View style={styles.campusPill}>
                <AppIcon name="building.2.fill" size={12} tintColor={brand.purple} />
                <Text style={styles.campusText}>{display.campus}</Text>
              </View>
            ) : null}
            {display.verified ? (
              <View style={styles.verifiedPill}>
                <AppIcon name="checkmark.seal.fill" size={12} tintColor={brand.magenta} />
                <Text style={styles.verifiedText}>Verified student</Text>
              </View>
            ) : null}
          </View>
          {display.year ? <Text style={styles.year}>{display.year}</Text> : null}
        </View>

        <View style={styles.statsRow}>
          <Pressable
            onPress={() => router.push('/hunt')}
            style={({ pressed }) => [styles.statCard, pressed && styles.statPressed]}>
            <Text style={styles.statValue}>{display.dealsSaved}</Text>
            <Text style={styles.statLabel}>Deals saved</Text>
          </Pressable>
          <Pressable
            onPress={() => router.push('/rewards')}
            style={({ pressed }) => [styles.statCard, pressed && styles.statPressed]}>
            <Text style={[styles.statValue, styles.statValueAccent]}>
              {formatBp(display.bpBalance)}
            </Text>
            <Text style={styles.statLabel}>BP balance</Text>
          </Pressable>
        </View>

        {display.studentId ? (
          <SectionCard title="Student ID" subtitle="Show at partner stores">
            <View style={styles.idCard}>
              <View style={styles.idLeft}>
                <Text style={styles.idLabel}>ID number</Text>
                <Text style={styles.idValue}>{display.studentId}</Text>
              </View>
              <Pressable
                onPress={() => Alert.alert('Student ID', display.studentId)}
                style={styles.idCopy}>
                <AppIcon name="doc.on.doc" size={18} tintColor={brand.purple} />
              </Pressable>
            </View>
            <Text style={styles.idHint}>
              Verified students unlock exclusive campus discounts when claiming offers.
            </Text>
          </SectionCard>
        ) : null}

        <SectionCard noHeader>
          {PROFILE_MENU.map((item, index) => (
            <ProfileMenuRow
              key={item.id}
              item={item}
              isLast={index === PROFILE_MENU.length - 1}
              onPress={() => handleMenuPress(item.id, signOut)}
            />
          ))}
        </SectionCard>

        <Text style={styles.version}>Backbenchers v1.0.0</Text>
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
    authGate: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: Spacing.three,
      gap: 12,
    },
    gateTitle: {
      fontSize: 24,
      fontWeight: '800',
      color: brand.gray900,
      textAlign: 'center',
    },
    gateSubtitle: {
      fontSize: 15,
      fontWeight: '500',
      color: brand.gray400,
      textAlign: 'center',
      lineHeight: 22,
      marginBottom: 8,
    },
    gateBtn: {
      backgroundColor: brand.magenta,
      paddingHorizontal: 32,
      paddingVertical: 14,
      borderRadius: 14,
      width: '100%',
      alignItems: 'center',
    },
    gateBtnPressed: {
      opacity: 0.9,
    },
    gateBtnText: {
      fontSize: 16,
      fontWeight: '700',
      color: '#FFFFFF',
    },
    gateLink: {
      fontSize: 14,
      fontWeight: '600',
      color: brand.purple,
      marginTop: 4,
    },
    content: {
      paddingHorizontal: Spacing.three,
      gap: 16,
    },
    profileHero: {
      alignItems: 'center',
      gap: 6,
      paddingVertical: 8,
    },
    avatarRing: {
      width: 96,
      height: 96,
      borderRadius: 48,
      padding: 3,
      marginBottom: 4,
    },
    avatar: {
      flex: 1,
      borderRadius: 45,
      backgroundColor: brand.white,
      alignItems: 'center',
      justifyContent: 'center',
    },
    initials: {
      fontSize: 32,
      fontWeight: '800',
      color: brand.purple,
    },
    name: {
      fontSize: 22,
      fontWeight: '800',
      color: brand.gray900,
      letterSpacing: -0.3,
    },
    email: {
      fontSize: 14,
      fontWeight: '500',
      color: brand.gray400,
    },
    metaRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: 8,
      marginTop: 6,
    },
    campusPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      backgroundColor: brand.white,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: brand.gray100,
    },
    campusText: {
      fontSize: 12,
      fontWeight: '600',
      color: brand.gray600,
    },
    verifiedPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      backgroundColor: brand.magentaSoft,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 999,
    },
    verifiedText: {
      fontSize: 12,
      fontWeight: '600',
      color: brand.magenta,
    },
    year: {
      fontSize: 13,
      fontWeight: '500',
      color: brand.gray400,
      marginTop: 2,
    },
    statsRow: {
      flexDirection: 'row',
      gap: 12,
    },
    statCard: {
      flex: 1,
      backgroundColor: brand.white,
      borderRadius: 18,
      padding: 16,
      gap: 4,
      borderWidth: 1,
      borderColor: brand.gray100,
    },
    statPressed: {
      opacity: 0.9,
    },
    statValue: {
      fontSize: 22,
      fontWeight: '800',
      color: brand.gray900,
      letterSpacing: -0.3,
    },
    statValueAccent: {
      color: brand.magenta,
    },
    statLabel: {
      fontSize: 12,
      fontWeight: '500',
      color: brand.gray400,
    },
    idCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginHorizontal: 18,
      marginTop: 8,
      padding: 14,
      backgroundColor: brand.purpleSoft,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: brand.purpleLight,
    },
    idLeft: {
      gap: 4,
    },
    idLabel: {
      fontSize: 11,
      fontWeight: '600',
      color: brand.gray400,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    idValue: {
      fontSize: 17,
      fontWeight: '800',
      color: brand.purpleDark,
      letterSpacing: 0.5,
    },
    idCopy: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: brand.white,
      alignItems: 'center',
      justifyContent: 'center',
    },
    idHint: {
      fontSize: 12,
      fontWeight: '500',
      color: brand.gray400,
      lineHeight: 17,
      paddingHorizontal: 18,
      paddingTop: 10,
      paddingBottom: 16,
    },
    version: {
      textAlign: 'center',
      fontSize: 12,
      fontWeight: '500',
      color: brand.gray400,
      paddingTop: 4,
    },
  };
}
