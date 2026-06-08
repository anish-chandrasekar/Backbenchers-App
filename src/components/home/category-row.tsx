import { useEffect, useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import { getCategories, type Category } from '@/constants/home-data';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import { router } from 'expo-router';
const PRIORITY = ['food', 'fashion', 'entertainment', 'tech', 'fitness', 'lifestyle', 'careers', ];

function sortCategories(cats: Category[]): Category[] {
  const priority = cats.filter((c) => PRIORITY.includes(c.id));
  const rest = cats.filter((c) => !PRIORITY.includes(c.id));
  // sort priority by PRIORITY order
  priority.sort((a, b) => PRIORITY.indexOf(a.id) - PRIORITY.indexOf(b.id));
  return [...priority, ...rest];
}

export function CategoryRow() {
  const styles = useThemedStyles(createStyles);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    getCategories().then((data) => setCategories(sortCategories(data ?? [])));
  }, []);

  const visible = showAll ? categories : categories.slice(0, 7);

  return (
    <View style={styles.section}>
      <View style={styles.grid}>
        {visible.map((cat) => (
          <Pressable key={cat.id} style={styles.item} onPress={()=> router.push(`/categories/${cat.label}`)}>
            <View style={styles.imageBox}>
              <Image
                source={{ uri: cat.image }}
                style={styles.image}
                resizeMode="cover"
              />
            </View>
            <Text style={styles.label}>{cat.label}</Text>
          </Pressable>
        ))}

        {!showAll && categories.length > 7 && (
          <Pressable style={styles.item} onPress={() => setShowAll(true)}>
            <View style={styles.moreBox}>
              <Text style={styles.moreIcon}>+{categories.length - 7}</Text>
            </View>
            <Text style={styles.label}>More</Text>
          </Pressable>
        )}

        {showAll && (
          <Pressable style={styles.item} onPress={() => setShowAll(false)}>
            <View style={styles.moreBox}>
              <Text style={styles.moreIcon}>↑</Text>
            </View>
            <Text style={styles.label}>Less</Text>
          </Pressable>
        )}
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
      width: '22%' as const,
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
      margin: '-10%' as any,
    },
    moreBox: {
      width: '100%',
      aspectRatio: 1,
      borderRadius: 20,
      backgroundColor: brand.gray100,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
    },
    moreIcon: {
      fontSize: 18,
      fontWeight: '700' as const,
      color: brand.gray900,
    },
    label: {
      fontSize: 13,
      fontWeight: '600' as const,
      color: brand.gray900,
      textAlign: 'center' as const,
    },
  };
}