import { AppIcon } from '@/components/ui/app-icon';
import { Pressable, StyleSheet, Text } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

type SearchBarProps = {
  onPress?: () => void;
};

export function SearchBar({ onPress }: SearchBarProps) {
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
      <AppIcon name="magnifyingglass" size={18} tintColor={brand.gray400} />
      <Text style={styles.placeholder}>Search deals, cafes, gyms…</Text>
    </Pressable>
  );
}

function createStyles(brand: BrandPalette) {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      backgroundColor: brand.white,
      borderWidth: 1,
      borderColor: brand.gray200,
      borderRadius: 999,
      paddingHorizontal: 18,
      paddingVertical: 14,
    },
    pressed: {
      opacity: 0.85,
    },
    placeholder: {
      flex: 1,
      fontSize: 15,
      color: brand.gray400,
      fontWeight: '500',
    },
  });
}
