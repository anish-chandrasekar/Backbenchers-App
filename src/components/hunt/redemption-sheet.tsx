import { useRef, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/ui/app-icon';
import type { BrandPalette } from '@/constants/brand';
import type { HuntShop } from '@/constants/hunt-shops';
import type { Promotion } from '@/constants/promotions';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

// Simplified 3-step flow:
//   enter-bill  →  vendor-pin  →  student-confirm  →  done
//   (student)      (vendor sees breakdown + enters PIN)  (student pays)
type Step = 'enter-bill' | 'vendor-pin' | 'student-confirm' | 'done';

type TransitionConfig = {
  message: string;
  sub: string;
  icon: string;
  duration: number; // ms
};

type RedemptionSheetProps = {
  visible: boolean;
  shop: HuntShop;
  promotion: Promotion | null;
  onClose: () => void;
  onConfirmed?: (billAmount: number, discountedAmount: number) => void;
};

const VENDOR_PIN = '1234'; // In production: fetched securely per vendor session
const INR = '₹';
const DISCOUNT_PCT = 90; // e.g. promotion.discountPct — wire up from promotion prop as needed

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function fmt(amount: number) {
  return `${INR}${amount.toFixed(2)}`;
}

function calcDiscount(bill: number, pct: number) {
  const saving = (bill * pct) / 100;
  const payable = bill - saving;
  return { saving, payable };
}

// ─────────────────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────────────────

export function RedemptionSheet({
  visible,
  shop,
  promotion,
  onClose,
  onConfirmed,
}: RedemptionSheetProps) {
  const insets = useSafeAreaInsets();
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  const [step, setStep] = useState<Step>('enter-bill');
  const [billAmount, setBillAmount] = useState('');
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [pinAttempts, setPinAttempts] = useState(0);
  const [vendorFlagged, setVendorFlagged] = useState(false);
  const [transition, setTransition] = useState<TransitionConfig | null>(null);
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Pulse animation for the icon during transition
  const startPulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.12, duration: 700, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0.92, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  };

  function goToStep(next: Step, config: TransitionConfig) {
    setTransition(config);
    progressAnim.setValue(0);
    startPulse();
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: config.duration,
      useNativeDriver: false,
    }).start(() => {
      pulseAnim.stopAnimation();
      pulseAnim.setValue(1);
      setTransition(null);
      setStep(next);
    });
  }

  if (!promotion) return null;

  const discountPct = (promotion as any).discountPct ?? DISCOUNT_PCT;
  const parsedBill = parseFloat(billAmount);
  const billValid = !isNaN(parsedBill) && parsedBill > 0;
  const { saving, payable } = billValid
    ? calcDiscount(parsedBill, discountPct)
    : { saving: 0, payable: 0 };

  // ── Handlers ────────────────────────────────────────────────────────────────

  function resetAndClose() {
    setTransition(null);
    progressAnim.stopAnimation();
    pulseAnim.stopAnimation();
    pulseAnim.setValue(1);
    setStep('enter-bill');
    setBillAmount('');
    setPin('');
    setPinError(false);
    setPinAttempts(0);
    setVendorFlagged(false);
    onClose();
  }

  function shake() {
    shakeAnim.setValue(0);
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 12, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -12, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 7, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -7, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 55, useNativeDriver: true }),
    ]).start();
  }

  function handlePinDigit(digit: string) {
    if (pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    setPinError(false);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === VENDOR_PIN) {
          setPinAttempts(0);
          setPin('');
          // Vendor approved — return phone to student
          goToStep('student-confirm', {
            message: 'Return phone to student',
            sub: 'Vendor approved. Student can now see how much to pay.',
            icon: 'arrow.left.circle.fill',
            duration: 3000,
          });
        } else {
          const attempts = pinAttempts + 1;
          setPinAttempts(attempts);
          setPinError(true);
          setPin('');
          shake();
        }
      }, 120);
    }
  }

  function handlePinDelete() {
    setPin(p => p.slice(0, -1));
    setPinError(false);
  }

  function handleVendorFlag() {
    setVendorFlagged(true);
    setPin('');
    setPinError(false);
    setPinAttempts(0);
    setBillAmount('');
    goToStep('enter-bill', {
      message: 'Return phone to student',
      sub: 'Vendor flagged the amount — student needs to re-enter the correct bill total.',
      icon: 'exclamationmark.arrow.circlepath',
      duration: 3000,
    });
  }

  // ── Step progress ────────────────────────────────────────────────────────────

  const STEP_ORDER: Step[] = ['enter-bill', 'vendor-pin', 'student-confirm', 'done'];
  const stepIndex = STEP_ORDER.indexOf(step);
  const attemptsLeft = Math.max(0, 3 - pinAttempts);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={resetAndClose} presentationStyle="overFullScreen">
      <View style={styles.backdrop}>
        <Pressable
          style={styles.dismissArea}
          onPress={step === 'enter-bill' ? resetAndClose : undefined}
        />

        <View style={[styles.sheet, { paddingBottom: insets.bottom + 24 }]}>
          {/* Close — only on first step */}
          {step === 'enter-bill' && (
            <Pressable onPress={resetAndClose} style={styles.closeBtn} hitSlop={8}>
              <AppIcon name="xmark" size={14} tintColor={brand.gray600} />
            </Pressable>
          )}

          {/* Step progress dots */}
          <View style={[styles.progressRow, { paddingBottom: 10, paddingTop: 0 }]}>
            {STEP_ORDER.map((s, i) => (
              <View
                key={s}
                style={[
                  styles.progressDot,
                  i === stepIndex && styles.progressDotActive,
                  i < stepIndex && styles.progressDotDone,
                ]}
              />
            ))}
          </View>

          {/* ── Transition loading screen ─────────────────────────────── */}
          {transition && (
            <TransitionScreen
              message={transition.message}
              sub={transition.sub}
              icon={transition.icon}
              progressAnim={progressAnim}
              pulseAnim={pulseAnim}
              brand={brand}
            />
          )}

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            pointerEvents={transition ? 'none' : 'auto'}
          >

            {/* ── STEP 1: Student enters bill ────────────────────────────── */}
            {step === 'enter-bill' && (
              <>
                {/* Vendor flagged — return banner */}
                {vendorFlagged && (
                  <AlertBox variant="error" icon="flag.fill">
                    <Text style={styles.alertBold}>Vendor flagged this amount as incorrect.</Text>
                    {'\n'}Re-enter the exact figure shown on your printed receipt. Do not estimate.
                  </AlertBox>
                )}

                <Text style={styles.eyebrow}>Claim offer</Text>
                <Text style={styles.shopName}>{shop.name}</Text>
                <Text style={styles.promoTitle}>{promotion.title}</Text>

                <AlertBox variant="warning" icon="exclamationmark.triangle.fill">
                  Enter the <Text style={styles.alertBold}>exact total</Text> from your receipt before
                  any discount. Your points and savings are calculated from this — it cannot be changed
                  once you proceed.
                </AlertBox>

                {/* Bill input */}
                <View style={styles.billInputWrapper}>
                  <Text style={styles.currencyGlyph}>{INR}</Text>
                  <TextInput
                    style={styles.billInput}
                    placeholder="0.00"
                    placeholderTextColor={brand.gray400}
                    keyboardType="decimal-pad"
                    value={billAmount}
                    onChangeText={v => { setBillAmount(v); setVendorFlagged(false); }}
                    maxLength={9}
                    autoFocus
                    returnKeyType="done"
                    onSubmitEditing={() => billValid && setStep('vendor-pin')}
                  />
                </View>

                <Pressable
                  onPress={() => goToStep('vendor-pin', {
                    message: 'Pass phone to cashier',
                    sub: 'Vendor will check the bill and enter their PIN to approve.',
                    icon: 'arrow.right.circle.fill',
                    duration: 3000,
                  })}
                  disabled={!billValid}
                  style={({ pressed }) => [
                    styles.primaryBtn,
                    !billValid && styles.primaryBtnDisabled,
                    pressed && styles.primaryBtnPressed,
                  ]}>
                  <Text style={[styles.primaryBtnText, !billValid && styles.primaryBtnTextDisabled]}>
                    Continue
                  </Text>
                  {billValid && <AppIcon name="arrow.right" size={16} tintColor="#FFFFFF" />}
                </Pressable>

                <Text style={styles.footerHint}>
                  Pass your phone to the vendor after tapping — they'll verify and enter their PIN next.
                </Text>
              </>
            )}

            {/* ── STEP 2: Vendor sees full breakdown + enters PIN ─────────── */}
            {step === 'vendor-pin' && (
              <>
                {/* Compact header */}
                <Text style={styles.shopName}>Verify & approve</Text>

                {/* Slim inline breakdown */}
                <View style={styles.vendorBreakdown}>
                  <View style={styles.vendorBreakdownRow}>
                    <Text style={styles.vendorBreakdownLabel}>Bill total</Text>
                    <Text style={styles.vendorBreakdownValue}>{fmt(parsedBill)}</Text>
                  </View>
                  <View style={styles.vendorBreakdownRow}>
                    <Text style={styles.vendorBreakdownLabel}>Discount ({discountPct}%)</Text>
                    <Text style={[styles.vendorBreakdownValue, styles.vendorBreakdownSaving]}>−{fmt(saving)}</Text>
                  </View>
                  <View style={[styles.vendorBreakdownRow, styles.vendorBreakdownPayRow]}>
                    <Text style={styles.vendorBreakdownPayLabel}>Student pays</Text>
                    <Text style={styles.vendorBreakdownPayValue}>{fmt(payable)}</Text>
                  </View>
                </View>

                {/* PIN dots */}
                <Animated.View style={[styles.pinDotsRow, { transform: [{ translateX: shakeAnim }] }]}>
                  {[0, 1, 2, 3].map(i => (
                    <View
                      key={i}
                      style={[
                        styles.pinDot,
                        i < pin.length && (pinError ? styles.pinDotError : styles.pinDotFilled),
                      ]}
                    />
                  ))}
                </Animated.View>

                {pinError && (
                  <AlertBox variant="error" icon="xmark.circle.fill">
                    <Text style={styles.alertBold}>Incorrect PIN.</Text>
                    {' '}
                    {attemptsLeft > 0
                      ? `${attemptsLeft} attempt${attemptsLeft === 1 ? '' : 's'} left.`
                      : 'Transaction voided.'}
                  </AlertBox>
                )}

                {/* Numpad */}
                <Numpad onPress={handlePinDigit} onDelete={handlePinDelete} onFlag={handleVendorFlag} brand={brand} />

                <Text style={styles.footerHint}>
                  Your PIN is private. The student cannot see this screen.
                </Text>
              </>
            )}

            {/* ── STEP 3: Student sees what to pay ──────────────────────── */}
            {step === 'student-confirm' && (
              <>
                <Text style={styles.shopName}>Vendor approved — pay this amount</Text>
                <Text style={styles.promoTitle}>
                  Hand over exactly the amount shown below.
                </Text>

                {/* What student owes — prominent payable */}
                <View style={styles.payableHero}>
                  <Text style={styles.payableHeroLabel}>You pay</Text>
                  <Text style={styles.payableHeroAmount}>{fmt(payable)}</Text>
                  <Text style={styles.payableHeroSub}>Saved {fmt(saving)} with {discountPct}% discount</Text>
                </View>

                {/* Full breakdown so student can verify */}
                <View style={styles.breakdownCard}>
                  <BreakdownRow label="Original bill" value={fmt(parsedBill)} brand={brand} />
                  <View style={styles.breakdownDivider} />
                  <BreakdownRow label={`Discount (${discountPct}%)`} value={`−${fmt(saving)}`} saving brand={brand} />
                  <View style={styles.breakdownDivider} />
                  <BreakdownRow label="You pay" value={fmt(payable)} bold brand={brand} />
                </View>

                <Pressable
                  onPress={() => { setStep('done'); onConfirmed?.(parsedBill, payable); }}
                  style={({ pressed }) => [styles.primaryBtn, pressed && styles.primaryBtnPressed]}>
                  <Text style={styles.primaryBtnText}>Claim Points</Text>
                </Pressable>
              </>
            )}

            {/* ── STEP 4: Done ───────────────────────────────────────────── */}
            {step === 'done' && (
              <>
                <View style={styles.successRing}>
                  <AppIcon name="checkmark.circle.fill" size={44} tintColor={brand.purple} />
                </View>

                <View style={styles.doneHeader}>
                  <Text style={styles.shopName}>Points on their way!</Text>
                  <Text style={styles.promoTitle}>
                    Redemption at {shop.name} is complete. Your balance will update shortly.
                  </Text>
                </View>

                <View style={styles.checkList}>
                  <CheckRow
                    done
                    label={`${fmt(parsedBill)} bill verified by vendor`}
                    sub={`You paid ${fmt(payable)} — saved ${fmt(saving)}`}
                    brand={brand}
                  />
                  <View style={styles.checkDivider} />
                  <CheckRow
                    done
                    label="Promotion applied to your account"
                    sub={promotion.title}
                    brand={brand}
                  />
                  <View style={styles.checkDivider} />
                  <CheckRow
                    done={false}
                    label="Points credited to your balance"
                    sub="Activates when the vendor portal goes live"
                    brand={brand}
                  />
                </View>

                <AlertBox variant="neutral" icon="lock.fill">
                  Your redemption is recorded and points are reserved — they'll appear in your
                  balance automatically once the vendor portal is live.
                </AlertBox>

                <Pressable
                  onPress={resetAndClose}
                  style={({ pressed }) => [styles.primaryBtn, pressed && styles.primaryBtnPressed]}>
                  <Text style={styles.primaryBtnText}>Done</Text>
                </Pressable>
              </>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Transition loading screen — shown between steps while progress bar fills
// ─────────────────────────────────────────────────────────────────────────────

function TransitionScreen({
  message,
  sub,
  icon,
  progressAnim,
  pulseAnim,
  brand,
}: {
  message: string;
  sub: string;
  icon: string;
  progressAnim: Animated.Value;
  pulseAnim: Animated.Value;
  brand: BrandPalette;
}) {
  const barWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const dotOpacity1 = progressAnim.interpolate({ inputRange: [0, 0.33, 0.66, 1], outputRange: [0.3, 1, 1, 1] });
  const dotOpacity2 = progressAnim.interpolate({ inputRange: [0, 0.33, 0.66, 1], outputRange: [0.3, 0.3, 1, 1] });
  const dotOpacity3 = progressAnim.interpolate({ inputRange: [0, 0.33, 0.66, 1], outputRange: [0.3, 0.3, 0.3, 1] });

  return (
    <View style={transitionStyles.overlay(brand)}>
      <Animated.View style={[transitionStyles.iconRing(brand), { transform: [{ scale: pulseAnim }] }]}>
        <AppIcon name={icon} size={36} tintColor={brand.purple} />
      </Animated.View>

      <Text style={transitionStyles.message(brand)}>{message}</Text>
      <Text style={transitionStyles.sub(brand)}>{sub}</Text>

      <View style={transitionStyles.barTrack(brand)}>
        <Animated.View style={[transitionStyles.barFill(brand), { width: barWidth }]} />
      </View>

      <View style={transitionStyles.dotsRow}>
        {([dotOpacity1, dotOpacity2, dotOpacity3] as Animated.AnimatedInterpolation<string | number>[]).map((op, i) => (
          <Animated.View key={i} style={[transitionStyles.dot(brand), { opacity: op }]} />
        ))}
      </View>
    </View>
  );
}

const transitionStyles = {
  overlay: (brand: BrandPalette) => ({
    position: 'absolute' as const,
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: brand.white,
    zIndex: 20,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingHorizontal: 36,
    gap: 16,
  }),
  iconRing: (brand: BrandPalette) => ({
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: brand.purpleSoft,
    borderWidth: 1.5,
    borderColor: brand.purpleLight,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginBottom: 4,
  }),
  message: (brand: BrandPalette) => ({
    fontSize: 22,
    fontWeight: '800' as const,
    color: brand.gray900,
    letterSpacing: -0.4,
    textAlign: 'center' as const,
    lineHeight: 28,
  }),
  sub: (brand: BrandPalette) => ({
    fontSize: 14,
    fontWeight: '400' as const,
    color: brand.gray600,
    textAlign: 'center' as const,
    lineHeight: 20,
  }),
  barTrack: (brand: BrandPalette) => ({
    width: '100%' as const,
    height: 6,
    borderRadius: 3,
    backgroundColor: brand.gray100,
    overflow: 'hidden' as const,
    marginTop: 8,
  }),
  barFill: (brand: BrandPalette) => ({
    height: 6,
    borderRadius: 3,
    backgroundColor: brand.purple,
  }),
  dotsRow: {
    flexDirection: 'row' as const,
    gap: 8,
    marginTop: 4,
  },
  dot: (brand: BrandPalette) => ({
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: brand.purple,
  }),
};

// ─────────────────────────────────────────────────────────────────────────────
// Inline breakdown row — used in student-confirm breakdown card
// ─────────────────────────────────────────────────────────────────────────────

function BreakdownRow({
  label,
  value,
  saving = false,
  bold = false,
  brand,
}: {
  label: string;
  value: string;
  saving?: boolean;
  bold?: boolean;
  brand: BrandPalette;
}) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <Text style={{
        fontSize: 13,
        fontWeight: bold ? '700' : '500',
        color: bold ? brand.gray900 : brand.gray600,
      }}>
        {label}
      </Text>
      <Text style={{
        fontSize: bold ? 16 : 14,
        fontWeight: bold ? '800' : '600',
        color: saving ? '#22c793' : bold ? brand.purple : brand.gray900,
        letterSpacing: bold ? -0.3 : 0,
      }}>
        {value}
      </Text>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Alert box
// ─────────────────────────────────────────────────────────────────────────────

type AlertVariant = 'warning' | 'error' | 'info' | 'neutral';

const ALERT_TOKENS: Record<AlertVariant, {
  bg: string; border: string; leftAccent: string;
  iconBg: string; iconColor: string; textColor: string; subColor: string;
}> = {
  warning: {
    bg: '#FFF8EC', border: '#FFDFA0', leftAccent: '#C27A00',
    iconBg: '#FFDFA0', iconColor: '#7A4A00', textColor: '#7A4A00', subColor: '#C27A00',
  },
  error: {
    bg: '#FFF0F0', border: '#FFBFBF', leftAccent: '#CC2222',
    iconBg: '#FFBFBF', iconColor: '#7A1A1A', textColor: '#7A1A1A', subColor: '#A32D2D',
  },
  info: {
    bg: '#F2F0FF', border: '#C5BBF5', leftAccent: '#534AB7',
    iconBg: '#C5BBF5', iconColor: '#3A2FA0', textColor: '#3A2FA0', subColor: '#534AB7',
  },
  neutral: {
    bg: '#F5F4F2', border: '#DDDBD5', leftAccent: '#888780',
    iconBg: '#DDDBD5', iconColor: '#5F5E5A', textColor: '#444441', subColor: '#888780',
  },
};

function AlertBox({
  variant,
  icon,
  children,
}: {
  variant: AlertVariant;
  icon: string;
  children: React.ReactNode;
}) {
  const t = ALERT_TOKENS[variant];
  return (
    <View style={{
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 10,
      backgroundColor: t.bg,
      borderWidth: 1,
      borderColor: t.border,
      borderLeftWidth: 3,
      borderLeftColor: t.leftAccent,
      borderRadius: 14,
      padding: 12,
    }}>
      <View style={{
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: t.iconBg,
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        marginTop: 1,
      }}>
        <AppIcon name={icon} size={14} tintColor={t.iconColor} />
      </View>
      <Text style={{ flex: 1, fontSize: 13, fontWeight: '500', color: t.textColor, lineHeight: 19 }}>
        {children}
      </Text>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PIN numpad
// ─────────────────────────────────────────────────────────────────────────────

function Numpad({
  onPress,
  onDelete,
  onFlag,
  brand,
}: {
  onPress: (digit: string) => void;
  onDelete: () => void;
  onFlag?: () => void;
  brand: BrandPalette;
}) {
  const styles = useThemedStyles(createNumpadStyles);
  const keys: (string | null)[] = ['1','2','3','4','5','6','7','8','9', 'FLAG','0','DEL'];

  return (
    <View style={styles.grid}>
      {keys.map((k, i) => {
        if (k === 'FLAG') {
          return onFlag ? (
            <Pressable
              key={i}
              onPress={onFlag}
              style={({ pressed }) => [styles.key, styles.flagKey, pressed && styles.keyPressed]}>
              <AppIcon name="flag.fill" size={16} tintColor="#A32D2D" />
            </Pressable>
          ) : <View key={i} style={styles.empty} />;
        }
        if (k === 'DEL') {
          return (
            <Pressable
              key={i}
              onPress={onDelete}
              style={({ pressed }) => [styles.key, pressed && styles.keyPressed]}>
              <AppIcon name="delete.left" size={20} tintColor={brand.gray600} />
            </Pressable>
          );
        }
        return (
          <Pressable
            key={i}
            onPress={() => onPress(k!)}
            style={({ pressed }) => [styles.key, pressed && styles.keyPressed]}>
            <Text style={styles.keyText}>{k}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function createNumpadStyles(brand: BrandPalette) {
  return {
    grid: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: 8, justifyContent: 'center' as const },
    key: {
      width: 92, height: 52, borderRadius: 14,
      backgroundColor: brand.gray100,
      alignItems: 'center' as const, justifyContent: 'center' as const,
      borderWidth: 1, borderColor: brand.gray200,
    },
    keyPressed: { backgroundColor: brand.gray200, transform: [{ scale: 0.96 }] },
    empty: { width: 92, height: 52 },
    keyText: { fontSize: 22, fontWeight: '600' as const, color: brand.gray900 },
    flagKey: { backgroundColor: '#FFF0F0', borderColor: '#FFBFBF' },
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Done screen check row
// ─────────────────────────────────────────────────────────────────────────────

function CheckRow({
  done,
  label,
  sub,
  brand,
}: {
  done: boolean;
  label: string;
  sub: string;
  brand: BrandPalette;
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
      <View style={{
        width: 28, height: 28, borderRadius: 9,
        backgroundColor: done ? brand.purpleSoft : brand.gray100,
        alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, marginTop: 2,
      }}>
        <AppIcon
          name={done ? 'checkmark' : 'clock'}
          size={13}
          tintColor={done ? brand.purple : brand.gray400}
        />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 14, fontWeight: '600', color: done ? brand.gray900 : brand.gray400, lineHeight: 20 }}>
          {label}
        </Text>
        <Text style={{ fontSize: 12, color: '#ff009d', lineHeight: 18, marginTop: 1, fontWeight: '500' }}>
          {sub}
        </Text>
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

function createStyles(brand: BrandPalette) {
  return {
    backdrop: {
      flex: 1,
      justifyContent: 'flex-end' as const,
      backgroundColor: 'rgba(0,0,0,0.5)',
    },
    dismissArea: { flex: 1 },
    sheet: {
      backgroundColor: brand.white,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      paddingTop: 12,
      maxHeight: '92%' as any,
    },
    scrollContent: {
      paddingHorizontal: 24,
      paddingTop: 4,
      paddingBottom: 8,
      gap: 14,
    },

    closeBtn: {
      position: 'absolute' as const,
      top: 14, right: 18, zIndex: 10,
      width: 30, height: 30, borderRadius: 15,
      backgroundColor: brand.gray100,
      borderWidth: 1, borderColor: brand.gray200,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },

    progressRow: {
      flexDirection: 'row' as const,
      justifyContent: 'center' as const,
      gap: 5, marginBottom: 4, paddingHorizontal: 24,
    },
    progressDot: { height: 4, width: 20, borderRadius: 2, backgroundColor: brand.gray200 },
    progressDotActive: { backgroundColor: brand.purple, width: 32 },
    progressDotDone: { backgroundColor: brand.purpleLight },

    eyebrow: {
      fontSize: 11, fontWeight: '700' as const,
      color: brand.purple, textTransform: 'uppercase' as const, letterSpacing: 1,
    },
    shopName: {
      fontSize: 22, fontWeight: '800' as const,
      color: brand.gray900, letterSpacing: -0.4, lineHeight: 28,
    },
    promoTitle: { fontSize: 14, fontWeight: '500' as const, color: brand.gray600, lineHeight: 20 },
    alertBold: { fontWeight: '700' as const },

    billInputWrapper: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      backgroundColor: brand.gray50,
      borderRadius: 18, borderWidth: 1.5, borderColor: brand.gray200,
      paddingHorizontal: 18, paddingVertical: 14, gap: 4,
    },
    currencyGlyph: { fontSize: 28, fontWeight: '700' as const, color: brand.gray400, lineHeight: 38 },
    billInput: {
      flex: 1, fontSize: 36, fontWeight: '800' as const,
      color: brand.gray900, letterSpacing: -1, padding: 0,
    },

    // Vendor breakdown (compact)
    vendorBreakdown: {
      backgroundColor: brand.purpleSoft,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: brand.purpleLight,
      overflow: 'hidden' as const,
    },
    vendorBreakdownRow: {
      flexDirection: 'row' as const,
      justifyContent: 'space-between' as const,
      alignItems: 'center' as const,
      paddingHorizontal: 14,
      paddingVertical: 9,
    },
    vendorBreakdownLabel: { fontSize: 13, fontWeight: '500' as const, color: brand.gray600 },
    vendorBreakdownValue: { fontSize: 13, fontWeight: '600' as const, color: brand.gray900 },
    vendorBreakdownSaving: { color: '#1D9E75' },
    vendorBreakdownPayRow: {
      backgroundColor: brand.purple,
    },
    vendorBreakdownPayLabel: { fontSize: 13, fontWeight: '700' as const, color: 'rgba(255,255,255,0.85)' },
    vendorBreakdownPayValue: { fontSize: 18, fontWeight: '800' as const, color: '#FFFFFF', letterSpacing: -0.4 },

    // PIN dots
    pinDotsRow: {
      flexDirection: 'row' as const, justifyContent: 'center' as const,
      gap: 14, paddingVertical: 8,
    },
    pinDot: {
      width: 16, height: 16, borderRadius: 8,
      backgroundColor: brand.gray200, borderWidth: 1.5, borderColor: brand.gray300,
    },
    pinDotFilled: { backgroundColor: brand.purple, borderColor: brand.purple },
    pinDotError: {
      backgroundColor: brand.red ?? '#E24B4A',
      borderColor: brand.red ?? '#E24B4A',
    },

    // Gradient card (vendor-pin)
    gradientCard: { borderRadius: 20, padding: 20, gap: 10 },
    gradientRow: {
      flexDirection: 'row' as const,
      justifyContent: 'space-between' as const, alignItems: 'center' as const,
    },
    gradientRowLabel: {
      fontSize: 13, fontWeight: '500' as const, color: 'rgba(255,255,255,0.75)',
    },
    gradientRowValue: { fontSize: 16, fontWeight: '700' as const, color: '#FFFFFF' },
    gradientSavingValue: { color: '#A8F0D4' },
    gradientPayableLabel: { fontSize: 15, fontWeight: '700' as const, color: '#FFFFFF' },
    gradientPayableValue: { fontSize: 28, fontWeight: '800' as const, color: '#FFFFFF', letterSpacing: -0.8 },
    gradientDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.2)' },
    gradientCardSub: {
      fontSize: 12, fontWeight: '500' as const,
      color: 'rgba(255,255,255,0.6)', textAlign: 'center' as const, marginTop: 4,
    },

    // Payable hero (student-confirm)
    payableHero: {
      backgroundColor: brand.purpleSoft,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: brand.purpleLight,
      padding: 20,
      alignItems: 'center' as const,
      gap: 3,
    },
    payableHeroLabel: {
      fontSize: 11, fontWeight: '700' as const,
      color: brand.purple, textTransform: 'uppercase' as const, letterSpacing: 1,
    },
    payableHeroAmount: {
      fontSize: 44, fontWeight: '800' as const,
      color: brand.gray900, letterSpacing: -2,
    },
    payableHeroSub: { fontSize: 13, fontWeight: '500' as const, color: '#1D9E75' },

    // Breakdown card
    breakdownCard: {
      backgroundColor: brand.gray50,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: brand.gray200,
      paddingHorizontal: 16,
      paddingVertical: 12,
      gap: 10,
    },
    breakdownDivider: { height: 1, backgroundColor: brand.gray900 },

    // Buttons
    primaryBtn: {
      backgroundColor: brand.magenta,
      paddingVertical: 15, paddingHorizontal: 20,
      borderRadius: 16,
      flexDirection: 'row' as const,
      alignItems: 'center' as const, justifyContent: 'center' as const,
      gap: 8, marginTop: 2,
    },
    primaryBtnDisabled: { backgroundColor: brand.gray200 },
    primaryBtnPressed: { opacity: 0.88 },
    primaryBtnText: { fontSize: 16, fontWeight: '700' as const, color: '#FFFFFF' },
    primaryBtnTextDisabled: { color: brand.gray400 },

    flagBtn: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const, justifyContent: 'center' as const,
      gap: 7,
      paddingVertical: 12, paddingHorizontal: 16,
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: '#FFBFBF',
      backgroundColor: '#FFF0F0',
    },
    flagBtnText: { fontSize: 14, fontWeight: '600' as const, color: '#A32D2D' },

    footerHint: {
      fontSize: 12, fontWeight: '400' as const,
      color: brand.gray400, textAlign: 'center' as const, lineHeight: 17,
    },

    successRing: {
      alignSelf: 'center' as const,
      width: 72, height: 72, borderRadius: 24,
      backgroundColor: brand.purpleSoft,
      alignItems: 'center' as const, justifyContent: 'center' as const,
      borderWidth: 1, borderColor: brand.purpleLight,
    },
    doneHeader: { gap: 6 },
    checkList: {
      backgroundColor: brand.gray50, borderRadius: 18, padding: 16, gap: 12,
      borderWidth: 1, borderColor: brand.gray100,
    },
    checkDivider: { height: 1, backgroundColor: brand.gray100, marginHorizontal: 4 },
  };
}