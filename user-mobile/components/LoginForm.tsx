import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, withDelay } from 'react-native-reanimated';

interface LoginProps {
  email: string; setEmail: (v: string) => void;
  password: string; setPassword: (v: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
}

export function LoginForm({ email, setEmail, password, setPassword, onSubmit, onCancel }: LoginProps) {
  const scale = useSharedValue(0.9);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 600 });
    scale.value = withSpring(1);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Animated.View style={[styles.innerCard, animatedStyle]}>
        <Text style={styles.heading}>Operator Vault Access</Text>
        <Text style={styles.subheading}>Connect secure session link keys to synchronize metadata feeds.</Text>

        <Text style={styles.label}>STORE TERMINAL EMAIL</Text>
        <TextInput style={styles.input} placeholder="operator@showroom.com" placeholderTextColor="#475569" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />

        <Text style={styles.label}>VAULT SECURITY KEY PASS</Text>
        <TextInput style={styles.input} placeholder="••••••••" placeholderTextColor="#475569" secureTextEntry value={password} onChangeText={setPassword} />

        <TouchableOpacity style={styles.btnPrimary} onPress={onSubmit}>
          <Text style={styles.btnText}>Initialize Workspace Session</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnSecondary} onPress={onCancel}>
          <Text style={styles.btnSecondaryText}>← Back to Corporate Overview</Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, justifyContent: 'center', flexGrow: 1, alignItems: 'center' },
  innerCard: { width: '100%', maxWidth: 460, backgroundColor: 'rgba(12, 16, 31, 0.75)', padding: 28, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(30, 41, 59, 0.8)', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20 },
  heading: { fontSize: 26, fontWeight: '900', color: '#ffffff', letterSpacing: -0.5 },
  subheading: { fontSize: 13, color: '#94a3b8', marginTop: 6, marginBottom: 24, lineHeight: 18 },
  label: { fontSize: 9, fontWeight: '900', color: '#64748b', letterSpacing: 1, marginBottom: 8, marginTop: 14 },
  input: { backgroundColor: 'rgba(5, 7, 14, 0.5)', borderWidth: 1, borderColor: 'rgba(30, 41, 59, 0.5)', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, color: '#ffffff', fontWeight: '600' },
  btnPrimary: { backgroundColor: '#fbbf24', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 24, shadowColor: '#fbbf24', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  btnText: { color: '#000000', fontSize: 14, fontWeight: '900' },
  btnSecondary: { alignItems: 'center', marginTop: 20, paddingVertical: 8 },
  btnSecondaryText: { color: '#94a3b8', fontSize: 13, fontWeight: '700' }
});