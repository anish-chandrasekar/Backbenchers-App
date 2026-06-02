import { useEffect, useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import { getCategories, type Category } from '@/constants/home-data';
import { useThemedStyles } from '@/hooks/use-themed-styles';

export function CategoryRow() {
  const styles = useThemedStyles(createStyles);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories().then((data) => setCategories(data ?? []));
  }, []);

  return (
    <View style={styles.section}>
      <View style={styles.grid}>
        {categories.slice(0, 6).map((cat) => (
          <Pressable key={cat.id} style={styles.item}>
            <View style={styles.imageBox}>
              <Image
                source={{ uri: cat.image }}
                style={styles.image}
                resizeMode=""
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
    section: {
      paddingHorizontal: 16,
    },
    grid: {
      flexDirection: 'row' as const,
      flexWrap: 'wrap' as const,
      gap: 12,
    },
    item: {
      gap: 6,
      width: '22%' as const, // 4 per row with gap
      alignItems: 'center' as const,
    },
    imageBox: {
      width: '100%',
      aspectRatio: 1,
      borderRadius: 20,
      overflow: 'hidden' as const,
    },
    image: {
      width: '120%',
      height: '120%',
      margin: '-10%',
    },
    label: {
      fontSize: 13,
      fontWeight: '600' as const,
      color: brand.gray900,
      textAlign: 'center' as const,
    },
  };
}