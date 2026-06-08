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

import type { BrandPalette } from '@/constants/brand';
import { Spacing } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import { useThemedStyles } from '@/hooks/use-themed-styles';

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(createStyles);
  const { signUp } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSignup() {
    setError(null);
    setLoading(true);
    const result = await signUp(email.trim(), password, fullName.trim());
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    router.push({ pathname: '/auth/verify', params: { email: email.trim() } });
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
        <Text style={styles.title}>Join Backbenchers</Text>
        <Text style={styles.subtitle}>Create your student account with campus email</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Full name</Text>
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            autoComplete="name"
            placeholder="Your name"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
          />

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
            autoComplete="new-password"
            placeholder="Min. 6 characters"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable
            onPress={handleSignup}
            disabled={loading}
            style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}>
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryBtnText}>Create account</Text>
            )}
          </Pressable>
        </View>

        <Text style={styles.footer}>
          Already have an account?{' '}
          <Link href="/auth/login" style={styles.link}>
            Sign in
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
