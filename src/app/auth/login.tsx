import { Link, router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrandGradient } from '@/components/ui/brand-gradient';
import type { BrandPalette } from '@/constants/brand';
import { Spacing } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import { useThemedStyles } from '@/hooks/use-themed-styles';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(createStyles);
  const { signIn } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setError(null);
    setLoading(true);
    const result = await signIn(email.trim(), password);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    router.replace('/');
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
        <BrandGradient variant="hero" style={styles.logo}>
          <Text style={styles.logoText}>BB</Text>
        </BrandGradient>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to hunt deals and earn BP</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
            placeholder="you@campus.edu"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="password"
            placeholder="••••••••"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable
            onPress={handleLogin}
            disabled={loading}
            style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}>
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryBtnText}>Sign in</Text>
            )}
          </Pressable>
        </View>

        <Text style={styles.footer}>
          New here?{' '}
          <Link href="/auth/signup" style={styles.link}>
            Create account
          </Link>
        </Text>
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
    logo: {
      width: 64,
      height: 64,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 8,
    },
    logoText: {
      fontSize: 24,
      fontWeight: '800',
      color: '#FFFFFF',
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
      marginBottom: 12,
    },
    form: {
      gap: 10,
    },
    label: {
      fontSize: 13,
      fontWeight: '600',
      color: brand.gray600,
      marginTop: 4,
    },
    input: {
      backgroundColor: brand.white,
      borderWidth: 1,
      borderColor: brand.gray200,
      borderRadius: 14,
      paddingHorizontal: 16,
      paddingVertical: 14,
      fontSize: 16,
      color: brand.gray900,
    },
    error: {
      fontSize: 13,
      fontWeight: '600',
      color: '#DC2626',
      marginTop: 4,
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
    footer: {
      textAlign: 'center',
      fontSize: 14,
      fontWeight: '500',
      color: brand.gray400,
      marginTop: 16,
    },
    link: {
      color: brand.purple,
      fontWeight: '700',
    },
  };
}
