import { router } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CategoryRow } from '@/components/home/category-row';
import { PromoCarousel } from '@/components/home/promo-carousel';
import { SearchBar } from '@/components/home/search-bar';
import { TrendingOffers } from '@/components/home/trending-offers';
import { BrandGradient } from '@/components/ui/brand-gradient';
import type { BrandPalette } from '@/constants/brand';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/contexts/app-theme-context';
import { useThemedStyles } from '@/hooks/use-themed-styles';

const STUDENT_NAME = 'there';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { toggleColorScheme, isDark } = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const bottomPadding = insets.bottom + BottomTabInset + Spacing.three;

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + Spacing.three, paddingBottom: bottomPadding },
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.greetingBlock}>
            <Text style={styles.greeting}>
              Hey <Text style={styles.greetingName}>{STUDENT_NAME}</Text>,{'\n'}ready to save?
            </Text>
            <Text style={styles.subGreeting}>Student deals near campus</Text>
          </View>
          <Pressable
            onPress={toggleColorScheme}
            accessibilityRole="button"
            accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            style={({ pressed }) => [pressed && styles.avatarPressed]}>
            <BrandGradient variant="card" style={styles.avatar}>
              <Text style={styles.avatarEmoji}>{isDark ? '🌙' : '🎒'}</Text>
            </BrandGradient>
          </Pressable>
        </View>

        <SearchBar onPress={() => router.push('/hunt')} />

        <PromoCarousel />

        <CategoryRow />

        <TrendingOffers />

        <BrandGradient variant="invite" style={styles.juneBanner}>
          <Text style={styles.juneTitle}>50% OFF — June</Text>
          <Text style={styles.juneSubtitle}>Swipe for more campus picks this month</Text>
        </BrandGradient>
      </ScrollView>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: brand.screen,
    },
    scroll: {
      flex: 1,
    },
    content: {
      paddingHorizontal: 24,
      gap: 28,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 16,
    },
    greetingBlock: {
      flex: 1,
      gap: 6,
    },
    greeting: {
      fontSize: 28,
      fontWeight: '800',
      color: brand.gray900,
      lineHeight: 34,
      letterSpacing: -0.5,
    },
    greetingName: {
      color: brand.magenta,
    },
    subGreeting: {
      fontSize: 15,
      fontWeight: '500',
      color: brand.gray400,
    },
    avatar: {
      width: 52,
      height: 52,
      borderRadius: 26,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    avatarPressed: {
      opacity: 0.85,
    },
    avatarEmoji: {
      fontSize: 26,
    },
    juneBanner: {
      borderRadius: 20,
      padding: 20,
      gap: 4,
      marginBottom: Platform.OS === 'web' ? Spacing.two : 0,
      overflow: 'hidden',
    },
    juneTitle: {
      fontSize: 20,
      fontWeight: '800',
      color: '#FFFFFF',
    },
    juneSubtitle: {
      fontSize: 14,
      fontWeight: '500',
      color: 'rgba(255,255,255,0.85)',
    },
  });
}
