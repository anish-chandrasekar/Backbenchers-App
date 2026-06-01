import { Text, View } from 'react-native';

import type { BrandPalette } from '@/constants/brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

type SectionCardProps = {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  noHeader?: boolean;
};

export function SectionCard({ title, subtitle, children, noHeader }: SectionCardProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.card}>
      {!noHeader && title ? (
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      ) : null}
      {children}
    </View>
  );
}

function createStyles(brand: BrandPalette) {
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
