import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { BrandPalette } from '@/constants/brand';
import { Spacing } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import { useThemedStyles } from '@/hooks/use-themed-styles';

export default function VerifyScreen() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(createStyles);
  const { verifyOtp, resendOtp } = useAuth();

  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  async function handleVerify() {
    if (!email) return;
    setError(null);
    setLoading(true);
    const result = await verifyOtp(email, code.trim());
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    router.replace('/auth/studentidscreen');;
  }

  async function handleResend() {
    if (!email) return;
    setResending(true);
    const result = await resendOtp(email);
    setResending(false);
    if (result.error) {
      setError(result.error);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + Spacing.four, paddingBottom: insets.bottom + Spacing.four },
        ]}
        keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Verify your email</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code sent to{'\n'}
          <Text style={styles.email}>{email}</Text>
        </Text>

        <TextInput
          value={code}
          onChangeText={setCode}
          keyboardType="number-pad"
          maxLength={6}
          placeholder="000000"
          placeholderTextColor="#9CA3AF"
          style={styles.codeInput}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable
          onPress={handleVerify}
          disabled={loading || code.length < 6}
          style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}>
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.primaryBtnText}>Verify & continue</Text>
          )}
        </Pressable>

        <Pressable onPress={handleResend} disabled={resending} style={styles.resendBtn}>
          <Text style={styles.resendText}>
            {resending ? 'Sending…' : "Didn't get a code? Resend"}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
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
      gap: 12,
    },
    title: {
      fontSize: 28,
      fontWeight: '800',
      color: brand.gray900,
      letterSpacing: -0.5,
    },
    subtitle: {
      fontSize: 15,
      fontWeight: '500',
      color: brand.gray400,
      lineHeight: 22,
      marginBottom: 12,
    },
    email: {
      fontWeight: '700',
      color: brand.purple,
    },
    codeInput: {
      backgroundColor: brand.white,
      borderWidth: 1,
      borderColor: brand.gray200,
      borderRadius: 14,
      paddingHorizontal: 16,
      paddingVertical: 18,
      fontSize: 28,
      fontWeight: '800',
      color: brand.gray900,
      textAlign: 'center',
      letterSpacing: 8,
    },
    error: {
      fontSize: 13,
      fontWeight: '600',
      color: '#DC2626',
    },
    primaryBtn: {
      backgroundColor: brand.magenta,
      paddingVertical: 16,
      borderRadius: 14,
      alignItems: 'center',
      marginTop: 8,
    },
    pressed: {
      opacity: 0.9,
    },
    primaryBtnText: {
      fontSize: 16,
      fontWeight: '700',
      color: '#FFFFFF',
    },
    resendBtn: {
      alignItems: 'center',
      paddingVertical: 12,
    },
    resendText: {
      fontSize: 14,
      fontWeight: '600',
      color: brand.purple,
    },
  };
}
