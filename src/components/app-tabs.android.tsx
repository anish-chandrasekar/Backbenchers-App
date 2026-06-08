import { Ionicons } from '@expo/vector-icons';
import { BlurView, BlurTargetView } from 'expo-blur';
import {
  Tabs,
  TabList,
  TabSlot,
  TabTrigger,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';
import { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { BrandPalette } from '@/constants/brand';
import { TabBarHeight } from '@/constants/theme';
import { useAppTheme } from '@/contexts/app-theme-context';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

const TAB_ICONS = {
  home: { default: 'home-outline', selected: 'home' },
  hunt: { default: 'search-outline', selected: 'search' },
  rewards: { default: 'card-outline', selected: 'card' },
  profile: { default: 'person-outline', selected: 'person' },
} as const;

const ICON_SIZE = 24;
const LABEL_SIZE = 10;

export default function AppTabs() {
  const blurTargetRef = useRef<View>(null);

  return (
    <Tabs style={{ flex: 1 }}>
      <BlurTargetView ref={blurTargetRef} style={{ flex: 1 }}>
        <TabSlot style={{ flex: 1 }} />
      </BlurTargetView>
      <TabList asChild>
        <GlassTabList blurTargetRef={blurTargetRef}>
          <TabTrigger name="index" href="/" asChild>
            <GlassTabButton icons={TAB_ICONS.home}>Home</GlassTabButton>
          </TabTrigger>
          <TabTrigger name="hunt" href="/hunt" asChild>
            <GlassTabButton icons={TAB_ICONS.hunt}>Hunt</GlassTabButton>
          </TabTrigger>
          <TabTrigger name="rewards" href="/rewards" asChild>
            <GlassTabButton icons={TAB_ICONS.rewards}>Wallet</GlassTabButton>
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            <GlassTabButton icons={TAB_ICONS.profile}>Profile</GlassTabButton>
          </TabTrigger>
        </GlassTabList>
      </TabList>
    </Tabs>
  );
}

type GlassTabButtonProps = TabTriggerSlotProps & {
  icons: { default: keyof typeof Ionicons.glyphMap; selected: keyof typeof Ionicons.glyphMap };
};

function GlassTabButton({ children, isFocused, icons, ...props }: GlassTabButtonProps) {
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);
  const iconName = isFocused ? icons.selected : icons.default;
  const color = isFocused ? brand.purple : brand.gray400;

  return (
    <Pressable
      {...props}
      style={({ pressed }) => [styles.tabButton, pressed && styles.pressed]}>
      <Ionicons name={iconName} size={ICON_SIZE} color={color} />
      <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>{children}</Text>
    </Pressable>
  );
}

type GlassTabListProps = TabListProps & {
  blurTargetRef: React.RefObject<View | null>;
};

function GlassTabList({ blurTargetRef, children, ...props }: GlassTabListProps) {
  const insets = useSafeAreaInsets();
  const { isDark } = useAppTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View
      {...props}
      style={[styles.tabListContainer, { paddingBottom: insets.bottom }]}>
      <BlurView
        blurTarget={blurTargetRef}
        blurMethod="dimezisBlurViewSdk31Plus"
        intensity={isDark ? 70 : 90}
        blurReductionFactor={2}
        tint={isDark ? 'systemChromeMaterialDark' : 'systemChromeMaterialLight'}
        style={styles.blurBar}>
        <View style={styles.innerContainer}>{children}</View>
      </BlurView>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    tabListContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
    },
    blurBar: {
      width: '100%',
      overflow: 'hidden',
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: isDarkBorder(brand),
    },
    innerContainer: {
      height: TabBarHeight,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      backgroundColor:
        brand.screen === '#0E0E14'
          ? 'rgba(0, 0, 0, 0.18)'
          : 'rgba(255, 255, 255, 0.22)',
    },
    tabButton: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      paddingTop: 6,
      paddingBottom: 2,
    },
    tabLabel: {
      fontSize: LABEL_SIZE,
      fontWeight: '500',
      color: brand.gray400,
      letterSpacing: 0.1,
    },
    tabLabelActive: {
      color: brand.purple,
      fontWeight: '600',
    },
    pressed: {
      opacity: 0.7,
    },
  };
}

function isDarkBorder(brand: BrandPalette): string {
  return brand.screen === '#0E0E14'
    ? 'rgba(255, 255, 255, 0.12)'
    : 'rgba(0, 0, 0, 0.08)';
}
