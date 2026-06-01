import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import {
  BrandGradientLayout,
  BrandGradients,
  type BrandGradientKey,
} from '@/constants/brand';

type BrandGradientProps = {
  variant?: BrandGradientKey;
  colors?: readonly [string, string, ...string[]];
  style?: StyleProp<ViewStyle>;
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  children?: React.ReactNode;
};

export function BrandGradient({
  variant = 'card',
  colors,
  style,
  start,
  end,
  children,
}: BrandGradientProps) {
  const gradientColors = colors ?? BrandGradients[variant];
  const layout = BrandGradientLayout[variant];

  return (
    <LinearGradient
      colors={[...gradientColors]}
      start={start ?? layout.start}
      end={end ?? layout.end}
      style={[styles.fill, style]}>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
