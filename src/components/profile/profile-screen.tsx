import { router } from 'expo-router';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { BrandPalette } from '@/constants/brand';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import { Image } from 'expo-image';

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
          <ScrollView
            style={styles.screen}
            contentContainerStyle={[
              styles.guestContent,
              {
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + BottomTabInset + 24,
              },
            ]}>
            <View style={styles.guestHero}>
              <Image
                source={require('@/assets/backy.png')}
                contentFit="contain"
                style={styles.backyImage}
              />

              <Text style={styles.guestTitle}>
                You're missing out 👀
              </Text>

              <Text style={styles.guestSubtitle}>
                Sign in to unlock exclusive student discounts, rewards, and campus offers curated by Backbenchers.
              </Text>

              <Pressable
                onPress={() => router.push('/auth/signup')}
                style={({ pressed }) => [
                  styles.primaryGuestButton,
                  pressed && { opacity: 0.9 },
                ]}>
                <Text style={styles.primaryGuestButtonText}>
                  Sign Up
                </Text>
              </Pressable>

              <Pressable
                onPress={() => router.push('/auth/login')}
                style={({ pressed }) => [
                  styles.secondaryGuestButton,
                  pressed && { opacity: 0.8 },
                ]}>
                <Text style={styles.secondaryGuestButtonText}>
                  Sign In
                </Text>
              </Pressable>
            </View>

            {/* <SectionCard title="Why create an account?">
              <View style={styles.benefitsList}>
                {[
                  'Verified student discounts',
                  'Exclusive coupon codes',
                  'Save your favourite brands',
                  'Personalized offers nearby',
                  'Deal alerts',
                ].map((item) => (
                  <View key={item} style={styles.benefitRow}>
                    <View style={styles.benefitIcon}>
                      <AppIcon
                        name="checkmark"
                        size={14}
                        tintColor={brand.purple}
                      />
                    </View>

                    <Text style={styles.benefitText}>
                      {item}
                    </Text>
                  </View>
                ))}
              </View>
            </SectionCard>

            <SectionCard title="Browse without an account">
              <View style={styles.guestActions}>
                <Pressable
                  style={styles.guestAction}
                  onPress={() => router.push('/offers')}>
                  <AppIcon
                    name="tag.fill"
                    size={22}
                    tintColor={brand.purple}
                  />
                  <Text style={styles.guestActionText}>
                    Browse offers
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.guestAction}
                  onPress={() => router.push('/search')}>
                  <AppIcon
                    name="magnifyingglass"
                    size={22}
                    tintColor={brand.purple}
                  />
                  <Text style={styles.guestActionText}>
                    Search brands
                  </Text>
                </Pressable>
              </View>
            </SectionCard> */}
          </ScrollView>
    );
  }

  // const display = profile ?? {
  //   fullName: MOCK_PROFILE.name,
  //   email: MOCK_PROFILE.email,
  //   campus: MOCK_PROFILE.campus,
  //   studentId: MOCK_PROFILE.studentId,
  //   year: MOCK_PROFILE.year,
  //   verified: MOCK_PROFILE.verified,
  //   dealsSaved: MOCK_PROFILE.dealsSaved,
  //   bpBalance: MOCK_PROFILE.bpBalance,
  // };

  // const initials = display.fullName
  //   .split(' ')
  //   .map((n) => n[0])
  //   .join('')
  //   .slice(0, 2)
  //   .toUpperCase();

  // return (
  //   <View style={styles.screen}>
  //     <ScrollView
  //       showsVerticalScrollIndicator={false}
  //       contentContainerStyle={[
  //         styles.content,
  //         {
  //           paddingTop: insets.top + Spacing.two,
  //           paddingBottom: insets.bottom + BottomTabInset + Spacing.four,
  //         },
  //       ]}>
  //       <View style={styles.profileHero}>
  //         <BrandGradient variant="soft" style={styles.avatarRing}>
  //           <View style={styles.avatar}>
  //             <Text style={styles.initials}>{initials}</Text>
  //           </View>
  //         </BrandGradient>
  //         <Text style={styles.name}>{display.fullName}</Text>
  //         <Text style={styles.email}>{display.email}</Text>
  //         <View style={styles.metaRow}>
  //           {display.campus ? (
  //             <View style={styles.campusPill}>
  //               <AppIcon name="building.2.fill" size={12} tintColor={brand.purple} />
  //               <Text style={styles.campusText}>{display.campus}</Text>
  //             </View>
  //           ) : null}
  //           {display.verified ? (
  //             <View style={styles.verifiedPill}>
  //               <AppIcon name="checkmark.seal.fill" size={12} tintColor={brand.magenta} />
  //               <Text style={styles.verifiedText}>Verified student</Text>
  //             </View>
  //           ) : null}
  //         </View>
  //         {display.year ? <Text style={styles.year}>{display.year}</Text> : null}
  //       </View>

  //       <View style={styles.statsRow}>
  //         <Pressable
  //           onPress={() => router.push('/hunt')}
  //           style={({ pressed }) => [styles.statCard, pressed && styles.statPressed]}>
  //           <Text style={styles.statValue}>{display.dealsSaved}</Text>
  //           <Text style={styles.statLabel}>Deals saved</Text>
  //         </Pressable>
  //         <Pressable
  //           onPress={() => router.push('/rewards')}
  //           style={({ pressed }) => [styles.statCard, pressed && styles.statPressed]}>
  //           <Text style={[styles.statValue, styles.statValueAccent]}>
  //             {formatBp(display.bpBalance)}
  //           </Text>
  //           <Text style={styles.statLabel}>BP balance</Text>
  //         </Pressable>
  //       </View>

  //       {display.studentId ? (
  //         <SectionCard title="Student ID" subtitle="Show at partner stores">
  //           <View style={styles.idCard}>
  //             <View style={styles.idLeft}>
  //               <Text style={styles.idLabel}>ID number</Text>
  //               <Text style={styles.idValue}>{display.studentId}</Text>
  //             </View>
  //             <Pressable
  //               onPress={() => Alert.alert('Student ID', display.studentId)}
  //               style={styles.idCopy}>
  //               <AppIcon name="doc.on.doc" size={18} tintColor={brand.purple} />
  //             </Pressable>
  //           </View>
  //           <Text style={styles.idHint}>
  //             Verified students unlock exclusive campus discounts when claiming offers.
  //           </Text>
  //         </SectionCard>
  //       ) : null}

  //       <SectionCard noHeader>
  //         {PROFILE_MENU.map((item, index) => (
  //           <ProfileMenuRow
  //             key={item.id}
  //             item={item}
  //             isLast={index === PROFILE_MENU.length - 1}
  //             onPress={() => handleMenuPress(item.id, signOut)}
  //           />
  //         ))}
  //       </SectionCard>

  //       <Text style={styles.version}>Backbenchers v1.0.0</Text>
  //     </ScrollView>
  //   </View>
  // );
}

function createStyles(brand: BrandPalette) {
  return {
    backyImage: {
      width: 260,
      height: 260,
      marginBottom: 8,
    },
    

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
    guestContent: {
      paddingHorizontal: Spacing.three,
      gap: 16,
    },

    guestHero: {
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 420,
      paddingVertical: 24,
    },

    guestAvatar: {
      width: 96,
      height: 96,
      borderRadius: 48,
      backgroundColor: brand.purpleSoft,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 20,
    },

    guestTitle: {
      fontSize: 32,
      fontWeight: '900',
      color: brand.gray900,
      textAlign: 'center',
      marginBottom: 12,
    },
    guestSubtitle: {
      fontSize: 15,
      color: brand.gray400,
      textAlign: 'center',
      lineHeight: 22,
      marginBottom: 28,
      maxWidth: 300,
    },

    primaryGuestButton: {
      width: '100%',
      backgroundColor: brand.magenta,
      paddingVertical: 16,
      borderRadius: 18,
      alignItems: 'center',
      marginBottom: 12,
    },

    primaryGuestButtonText: {
      color: brand.white,
      fontSize: 17,
      fontWeight: '700',
    },

    secondaryGuestButton: {
      width: '100%',
      borderWidth: 1.5,
      borderColor: brand.magenta,
      paddingVertical: 16,
      borderRadius: 18,
      alignItems: 'center',
    },

    secondaryGuestButtonText: {
      color: brand.magenta,
      fontSize: 17,
      fontWeight: '700',
    },

    benefitsList: {
      paddingHorizontal: 18,
      paddingBottom: 18,
      gap: 14,
    },

    benefitRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },

    benefitIcon: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: brand.purpleSoft,
      alignItems: 'center',
      justifyContent: 'center',
    },

    benefitText: {
      flex: 1,
      fontSize: 15,
      fontWeight: '600',
      color: brand.gray900,
    },

    guestActions: {
      flexDirection: 'row',
      gap: 12,
      padding: 18,
    },

    guestAction: {
      flex: 1,
      backgroundColor: brand.purpleSoft,
      borderRadius: 16,
      paddingVertical: 18,
      alignItems: 'center',
      gap: 8,
    },

    guestActionText: {
      fontSize: 13,
      fontWeight: '600',
      color: brand.gray900,
      textAlign: 'center',
    },


  };
}
