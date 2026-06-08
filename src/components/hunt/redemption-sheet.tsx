import { Modal, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/ui/app-icon';
import { BrandGradient } from '@/components/ui/brand-gradient';
import type { BrandPalette } from '@/constants/brand';
import type { HuntShop } from '@/constants/hunt-shops';
import type { Promotion } from '@/constants/promotions';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

type RedemptionSheetProps = {
  visible: boolean;
  shop: HuntShop;
  promotion: Promotion | null;
  onClose: () => void;
};

export function RedemptionSheet({ visible, shop, promotion, onClose }: RedemptionSheetProps) {
  const insets = useSafeAreaInsets();
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  if (!promotion) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable style={styles.dismissArea} onPress={onClose} />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + 20 }]}>
          <View style={styles.handle} />
          <Pressable onPress={onClose} style={styles.closeBtn}>
            <AppIcon name="xmark" size={16} tintColor={brand.gray600} />
          </Pressable>

          <Text style={styles.eyebrow}>Claim offer</Text>
          <Text style={styles.shopName}>{shop.name}</Text>
          <Text style={styles.promoTitle}>{promotion.title}</Text>

          <BrandGradient variant="card" style={styles.codeCard}>
            <Text style={styles.codeLabel}>Your claim code</Text>
            <Text style={styles.codeValue}>BB-{promotion.id.slice(0, 8).toUpperCase()}</Text>
            <Text style={styles.codeHint}>Show this at the counter · Vendor verification coming soon</Text>
          </BrandGradient>

          <View style={styles.steps}>
            <Step number={1} text="Tap Claim offer on the promotion you want" />
            <Step number={2} text="Show your student ID and claim code at the store" />
            <Step number={3} text="Vendor confirms redemption — BP credited automatically" />
          </View>

          <View style={styles.notice}>
            <AppIcon name="lock.fill" size={14} tintColor={brand.gray400} />
            <Text style={styles.noticeText}>
              Redemption logic will activate once the vendor portal is live.
            </Text>
          </View>

          <Pressable
            onPress={onClose}
            style={({ pressed }) => [styles.doneBtn, pressed && styles.donePressed]}>
            <Text style={styles.doneText}>Got it</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function Step({ number, text }: { number: number; text: string }) {
  const styles = useThemedStyles(createStepStyles);

  return (
    <View style={styles.step}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{number}</Text>
      </View>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    backdrop: {
      flex: 1,
      justifyContent: 'flex-end',
      backgroundColor: 'rgba(0,0,0,0.45)',
    },
    dismissArea: {
      flex: 1,
    },
    sheet: {
      backgroundColor: brand.white,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingHorizontal: 24,
      paddingTop: 12,
      gap: 12,
    },
    handle: {
      alignSelf: 'center',
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: brand.gray200,
      marginBottom: 4,
    },
    closeBtn: {
      position: 'absolute',
      top: 16,
      right: 20,
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: brand.gray100,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1,
    },
    eyebrow: {
      fontSize: 12,
      fontWeight: '700',
      color: brand.purple,
      textTransform: 'uppercase',
      letterSpacing: 0.8,
    },
    shopName: {
      fontSize: 22,
      fontWeight: '800',
      color: brand.gray900,
      letterSpacing: -0.3,
    },
    promoTitle: {
      fontSize: 15,
      fontWeight: '600',
      color: brand.gray600,
      marginBottom: 4,
    },
    codeCard: {
      borderRadius: 16,
      padding: 20,
      alignItems: 'center',
      gap: 6,
    },
    codeLabel: {
      fontSize: 12,
      fontWeight: '600',
      color: 'rgba(255,255,255,0.85)',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    codeValue: {
      fontSize: 28,
      fontWeight: '800',
      color: '#FFFFFF',
      letterSpacing: 2,
    },
    codeHint: {
      fontSize: 11,
      fontWeight: '500',
      color: 'rgba(255,255,255,0.75)',
      textAlign: 'center',
      marginTop: 4,
    },
    steps: {
      gap: 12,
      marginTop: 4,
    },
    notice: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      backgroundColor: brand.purpleSoft,
      padding: 12,
      borderRadius: 12,
    },
    noticeText: {
      flex: 1,
      fontSize: 12,
      fontWeight: '500',
      color: brand.gray600,
      lineHeight: 17,
    },
    doneBtn: {
      backgroundColor: brand.magenta,
      paddingVertical: 16,
      borderRadius: 14,
      alignItems: 'center',
      marginTop: 4,
    },
    donePressed: {
      opacity: 0.9,
    },
    doneText: {
      fontSize: 16,
      fontWeight: '700',
      color: '#FFFFFF',
    },
  };
}

function createStepStyles(brand: BrandPalette) {
  return {
    step: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
    },
    badge: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: brand.purpleLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    badgeText: {
      fontSize: 12,
      fontWeight: '800',
      color: brand.purpleDark,
    },
    text: {
      flex: 1,
      fontSize: 14,
      fontWeight: '500',
      color: brand.gray600,
      lineHeight: 20,
    },
  };
}
