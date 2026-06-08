import { useState } from 'react';
import {
  LayoutAnimation,
  Platform,
  Pressable,
  Text,
  UIManager,
  View,
} from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { GradientPill } from '@/components/ui/gradient-pill';
import type { BrandPalette } from '@/constants/brand';
import type { Promotion } from '@/constants/promotions';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type PromotionTileProps = {
  promotion: Promotion;
  onClaim: (promotion: Promotion) => void;
};

function formatValidity(validUntil: string | null): string {
  if (!validUntil) return 'No expiry';

  const date = new Date(validUntil);

  return `Valid till ${date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  })}`;
}

export function PromotionTile({
  promotion,
  onClaim,
}: PromotionTileProps) {
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  const [expanded, setExpanded] = useState(false);

  const toggleExpanded = () => {
    LayoutAnimation.configureNext(
      LayoutAnimation.Presets.easeInEaseOut
    );

    setExpanded((prev) => !prev);
  };

  return (
    <View style={styles.tile}>
      <Pressable onPress={toggleExpanded}>
        <View style={styles.header}>
          <View style={styles.leftSection}>
            <GradientPill
              label={promotion.discountLabel}
              variant="card"
              style={styles.pill}
              numberOfLines={2}
            />
          </View>

          <View style={styles.rightSection}>
            <Text style={styles.validity}>
              {formatValidity(promotion.validUntil)}
            </Text>

            <View
              style={[
                styles.chevronContainer,
                expanded && styles.chevronExpanded,
              ]}>
              <AppIcon
                name="chevron.down"
                size={14}
                tintColor={brand.gray400}
              />
            </View>
          </View>
        </View>

        <Text style={styles.title}>
          {promotion.title}
        </Text>

        {!!promotion.description && (
          <Text
            style={styles.description}
            numberOfLines={expanded ? undefined : 2}>
            {promotion.description}
          </Text>
        )}

        {!expanded && (
          <Text style={styles.expandHint}>
            Tap to view details
          </Text>
        )}

        {expanded && !!promotion.terms && (
          <View style={styles.termsContainer}>
            <Text style={styles.termsTitle}>
              Terms & Conditions
            </Text>

            <Text style={styles.terms}>
              {promotion.terms}
            </Text>
          </View>
        )}
      </Pressable>

      <Pressable
        onPress={() => onClaim(promotion)}
        style={({ pressed }) => [
          styles.claimBtn,
          pressed && styles.claimPressed,
        ]}>
        <AppIcon
          name="bolt.fill"
          size={18}
          tintColor="#FFFFFF"
        />

        <Text style={styles.claimText}>
          Redeem
        </Text>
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
      gap: 12,
    },

    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 8,
    },

    leftSection: {
      flex: 1,
    },

    rightSection: {
      flexDirection: 'column',  // stacked vertically so pill gets more room
      alignItems: 'flex-end',
      gap: 4,
      flexShrink: 0,
    },

    pill: {
      borderRadius: 10,
      alignSelf: 'flex-start', // don't stretch to full width
    },

    validity: {
      fontSize: 11,
      fontWeight: '600',
      color: brand.gray400,
      textAlign: 'right',
    },

    chevronContainer: {
      transform: [{ rotate: '0deg' }],
    },

    chevronExpanded: {
      transform: [{ rotate: '180deg' }],
    },

    title: {
      fontSize: 17,
      fontWeight: '700',
      color: brand.gray900,
      marginTop: 10,
    },

    description: {
      fontSize: 14,
      fontWeight: '500',
      color: brand.gray600,
      lineHeight: 20,
      marginTop: 6,
    },

    expandHint: {
      fontSize: 12,
      color: brand.gray400,
      marginTop: 6,
    },

    termsContainer: {
      marginTop: 12,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: brand.purpleLight,
    },

    termsTitle: {
      fontSize: 13,
      fontWeight: '700',
      color: brand.gray900,
      marginBottom: 6,
    },

    terms: {
      fontSize: 13,
      lineHeight: 20,
      color: brand.gray600,
    },

    claimBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      backgroundColor: brand.magenta,
      paddingVertical: 14,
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