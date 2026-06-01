import { Text, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';

import { BrandGradient } from '@/components/ui/brand-gradient';
import type { BrandGradientKey } from '@/constants/brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';

type GradientPillProps = {
  label: string;
  variant?: BrandGradientKey;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export function GradientPill({ label, variant = 'card', style, textStyle }: GradientPillProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <BrandGradient variant={variant} style={[styles.pill, style]}>
      <Text style={[styles.text, textStyle]}>{label}</Text>
    </BrandGradient>
  );
}

function createStyles() {
  return {
    pill: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 10,
      alignSelf: 'flex-start',
    },
    text: {
      fontSize: 14,
      fontWeight: '800',
      color: '#FFFFFF',
    },
  };
}
