import { Pressable, Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { GradientPill } from '@/components/ui/gradient-pill';
import type { BrandPalette } from '@/constants/brand';
import type { Promotion } from '@/constants/promotions';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

type PromotionTileProps = {
  promotion: Promotion;
  onClaim: (promotion: Promotion) => void;
};

function formatValidity(validUntil: string | null): string {
  if (!validUntil) return 'No expiry';
  const date = new Date(validUntil);
  return `Valid till ${date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`;
}

export function PromotionTile({ promotion, onClaim }: PromotionTileProps) {
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.tile}>
      <View style={styles.header}>
        <GradientPill label={promotion.discountLabel} variant="card" style={styles.pill} />
        <Text style={styles.validity}>{formatValidity(promotion.validUntil)}</Text>
      </View>
      <Text style={styles.title}>{promotion.title}</Text>
      {promotion.description ? (
        <Text style={styles.description} numberOfLines={2}>
          {promotion.description}
        </Text>
      ) : null}
      <Pressable
        onPress={() => onClaim(promotion)}
        style={({ pressed }) => [styles.claimBtn, pressed && styles.claimPressed]}>
        <AppIcon name="ticket.fill" size={18} tintColor="#FFFFFF" />
        <Text style={styles.claimText}>Claim offer</Text>
      </Pressable>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    tile: {
      padding: 16,
      borderRadius: 18,
      backgroundColor: brand.white,
      borderWidth: 1,
      borderColor: brand.purpleLight,
      gap: 8,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
    },
    pill: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 10,
    },
    validity: {
      fontSize: 11,
      fontWeight: '600',
      color: brand.gray400,
    },
    title: {
      fontSize: 17,
      fontWeight: '700',
      color: brand.gray900,
    },
    description: {
      fontSize: 14,
      fontWeight: '500',
      color: brand.gray600,
      lineHeight: 20,
    },
    claimBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      backgroundColor: brand.magenta,
      paddingVertical: 12,
      borderRadius: 12,
      marginTop: 4,
    },
    claimPressed: {
      opacity: 0.9,
    },
    claimText: {
      fontSize: 15,
      fontWeight: '700',
      color: '#FFFFFF',
    },
  };
}
