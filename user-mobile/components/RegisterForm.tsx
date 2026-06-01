import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';

interface RegisterProps {
  companyName: string; setCompanyName: (v: string) => void;
  email: string; setEmail: (v: string) => void;
  password: string; setPassword: (v: string) => void;
  phone: string; setPhone: (v: string) => void;
  address: string; setAddress: (v: string) => void;
  tagline: string; setTagline: (v: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
}

export function RegisterForm({
  companyName, setCompanyName, email, setEmail, password, setPassword,
  phone, setPhone, address, setAddress, tagline, setTagline, onSubmit, onCancel
}: RegisterProps) {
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
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <Animated.View style={[styles.innerCard, animatedStyle]}>
        <Text style={styles.heading}>Register Branded Showroom</Text>
        <Text style={styles.subheading}>Set up localized styling parameters to power automated asset compilations.</Text>

        <Text style={styles.label}>JEWELRY COMPANY BRAND NAME *</Text>
        <TextInput style={styles.input} placeholder="e.g. Kavitha Gold Palace" placeholderTextColor="#475569" value={companyName} onChangeText={setCompanyName} />

        <Text style={styles.label}>CORRESPONDENCE EMAIL ADDRESS *</Text>
        <TextInput style={styles.input} placeholder="management@brand.com" placeholderTextColor="#475569" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />

        <Text style={styles.label}>SECURE AUTHENTICATION PASSCODE *</Text>
        <TextInput style={styles.input} placeholder="••••••••" placeholderTextColor="#475569" secureTextEntry value={password} onChangeText={setPassword} />

        <Text style={styles.label}>OFFICIAL BUSINESS HELPLINE PHONE *</Text>
        <TextInput style={styles.input} placeholder="+91 94421 00027" placeholderTextColor="#475569" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />

        <Text style={styles.label}>OUTLET GEOLOCATION ADDRESS</Text>
        <TextInput style={[styles.input, { height: 60 }]} placeholder="Madurai, Tamil Nadu, India" placeholderTextColor="#475569" multiline value={address} onChangeText={setAddress} />

        <Text style={styles.label}>BRAND STRATEGY TAGLINE / SLOGAN</Text>
        <TextInput style={styles.input} placeholder="e.g. Elegance in Every Carat" placeholderTextColor="#475569" value={tagline} onChangeText={setTagline} />

        <TouchableOpacity style={styles.btnPrimary} onPress={onSubmit}>
          <Text style={styles.btnText}>Deploy Showroom Console Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnSecondary} onPress={onCancel}>
          <Text style={styles.btnSecondaryText}>← Back to Corporate Overview</Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 30, paddingBottom: 60, alignItems: 'center' },
  innerCard: { width: '100%', maxWidth: 520, backgroundColor: 'rgba(12, 16, 31, 0.75)', padding: 28, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(30, 41, 59, 0.8)', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20 },
  heading: { fontSize: 26, fontWeight: '900', color: '#ffffff', letterSpacing: -0.5 },
  subheading: { fontSize: 13, color: '#94a3b8', marginTop: 6, marginBottom: 20, lineHeight: 18 },
  label: { fontSize: 9, fontWeight: '900', color: '#64748b', letterSpacing: 1, marginBottom: 8, marginTop: 14 },
  input: { backgroundColor: 'rgba(5, 7, 14, 0.5)', borderWidth: 1, borderColor: 'rgba(30, 41, 59, 0.5)', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, color: '#ffffff', fontWeight: '600' },
  btnPrimary: { backgroundColor: '#fbbf24', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 28, shadowColor: '#fbbf24', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  btnText: { color: '#000000', fontSize: 14, fontWeight: '900' },
  btnSecondary: { alignItems: 'center', marginTop: 20, paddingVertical: 8 },
  btnSecondaryText: { color: '#94a3b8', fontSize: 13, fontWeight: '700' }
});