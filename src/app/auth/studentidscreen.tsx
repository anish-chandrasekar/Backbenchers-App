import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { BrandPalette } from '@/constants/brand';
import { Spacing } from '@/constants/theme';
import { useThemedStyles } from '@/hooks/use-themed-styles';

export default function StudentIdScreen() {
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(createStyles);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + 20,
          paddingBottom: insets.bottom + 24,
        },
      ]}>
      <Image
        source={require('@/assets/verify.png')}
        contentFit="contain"
        style={styles.backy}
      />

      <Text style={styles.title}>
        Verify you're a student 🎓
      </Text>

      <Text style={styles.subtitle}>
        Upload your student ID to unlock exclusive discounts and rewards.
      </Text>

      <Pressable style={styles.uploadCard}>
        <Text style={styles.uploadIcon}>📷</Text>
        <Text style={styles.uploadTitle}>
          Front of Student ID
        </Text>
        <Text style={styles.uploadSubtitle}>
          Tap to upload photo
        </Text>
      </Pressable>

      <Pressable style={styles.uploadCard}>
        <Text style={styles.uploadIcon}>📷</Text>
        <Text style={styles.uploadTitle}>
          Back of Student ID
        </Text>
        <Text style={styles.uploadSubtitle}>
          Tap to upload photo
        </Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/auth/pending')}>
        <Text style={styles.buttonText}>
          Continue
        </Text>
      </Pressable>

      <Text style={styles.note}>
        Your ID is used only for verification and is never shared publicly.
      </Text>
    </ScrollView>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    screen: {
      flex: 1,
      backgroundColor: brand.screen,
    },

    content: {
      paddingHorizontal: Spacing.three,
      alignItems: 'center',
    },

    backy: {
      width: 220,
      height: 220,
      marginBottom: 10,
    },

    title: {
      fontSize: 28,
      fontWeight: '800',
      color: brand.gray900,
      textAlign: 'center',
    },

    subtitle: {
      marginTop: 10,
      marginBottom: 28,
      textAlign: 'center',
      fontSize: 15,
      lineHeight: 22,
      color: brand.gray400,
      maxWidth: 300,
    },

    uploadCard: {
      width: '100%',
      backgroundColor: brand.white,
      borderRadius: 20,
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: brand.purple,
      paddingVertical: 28,
      alignItems: 'center',
      marginBottom: 16,
    },

    uploadIcon: {
      fontSize: 34,
      marginBottom: 8,
    },

    uploadTitle: {
      fontSize: 17,
      fontWeight: '700',
      color: brand.gray900,
    },

    uploadSubtitle: {
      marginTop: 4,
      color: brand.gray400,
    },

    button: {
      width: '100%',
      backgroundColor: brand.magenta,
      paddingVertical: 18,
      borderRadius: 18,
      alignItems: 'center',
      marginTop: 10,
    },

    buttonText: {
      color: '#fff',
      fontSize: 17,
      fontWeight: '800',
    },

    note: {
      marginTop: 18,
      textAlign: 'center',
      color: brand.gray400,
      fontSize: 13,
      lineHeight: 18,
    },
  };
}