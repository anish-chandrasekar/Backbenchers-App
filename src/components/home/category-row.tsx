import { Image, Pressable, Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import { CATEGORIES } from '@/constants/home-data';
import { useThemedStyles } from '@/hooks/use-themed-styles';

export function CategoryRow() {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.section}>
      <View style={styles.grid}>
        {CATEGORIES.slice(0, 6).map((cat) => (
          <Pressable key={cat.id} style={styles.item}>
            <View style={[styles.imageBox, { backgroundColor: cat.color }]}>
              <Image
                source={cat.image}
                style={styles.image}
                resizeMode="cover"
              />
            </View>
            <Text style={styles.label}>{cat.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    section: {},
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    item: {
      gap: 8,
      width: '80',
    },
    imageBox: {
      width: '100%',
      aspectRatio: 1,
      borderRadius: 20,
      overflow: 'hidden',
    },
    image: {
      width: '64',
      height: '64',
    },
    label: {
      fontSize: 13,
      fontWeight: '600',
      color: brand.gray900,
      textAlign: 'center',
    },
  };
}
