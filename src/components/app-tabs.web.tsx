import {
  Tabs,
  TabList,
  TabSlot,
  TabTrigger,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';
import { SymbolView } from 'expo-symbols';
import { Pressable, View } from 'react-native';

import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

import type { BrandPalette } from '@/constants/brand';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

const TAB_ICONS = {
  home: 'house.fill',
  hunt: 'magnifyingglass',
  rewards: 'gift.fill',
  profile: 'person.fill',
} as const;

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton icon={TAB_ICONS.home}>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="hunt" href="/hunt" asChild>
            <TabButton icon={TAB_ICONS.hunt}>Hunt</TabButton>
          </TabTrigger>
          <TabTrigger name="rewards" href="/rewards" asChild>
            <TabButton icon={TAB_ICONS.rewards}>Rewards</TabButton>
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            <TabButton icon={TAB_ICONS.profile}>Profile</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

type TabButtonProps = TabTriggerSlotProps & {
  icon: (typeof TAB_ICONS)[keyof typeof TAB_ICONS];
};

export function TabButton({ children, isFocused, icon, ...props }: TabButtonProps) {
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  return (
    <Pressable {...props} style={({ pressed }) => [styles.tabButton, pressed && styles.pressed]}>
      <View style={[styles.tabIconWrap, isFocused && styles.tabIconWrapActive]}>
        <SymbolView
          name={icon}
          size={22}
          tintColor={isFocused ? brand.purple : brand.gray600}
        />
      </View>
      <ThemedText
        type="small"
        style={[styles.tabLabel, isFocused && styles.tabLabelActive]}
        themeColor={isFocused ? undefined : 'textSecondary'}>
        {children}
      </ThemedText>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View {...props} style={styles.tabListContainer}>
      <ThemedView style={styles.innerContainer}>{props.children}</ThemedView>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    tabListContainer: {
      position: 'absolute',
      width: '100%',
      paddingHorizontal: Spacing.three,
      paddingBottom: Spacing.three,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    innerContainer: {
      paddingVertical: Spacing.two,
      paddingHorizontal: Spacing.three,
      borderRadius: 28,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      flexGrow: 1,
      maxWidth: MaxContentWidth,
      backgroundColor: brand.white,
      borderWidth: 1,
      borderColor: brand.gray200,
      shadowColor: '#7C3AED',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 16,
    },
    tabButton: {
      alignItems: 'center',
      gap: 4,
      flex: 1,
      paddingVertical: Spacing.one,
    },
    tabIconWrap: {
      padding: 8,
      borderRadius: 16,
    },
    tabIconWrapActive: {
      backgroundColor: brand.purpleLight,
    },
    tabLabel: {
      fontSize: 11,
      fontWeight: '600',
    },
    tabLabelActive: {
      color: brand.purple,
    },
    pressed: {
      opacity: 0.7,
    },
  };
}
