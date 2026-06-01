import React from 'react';
import { StyleSheet, Text, ScrollView, TextInput, TouchableOpacity, Animated } from 'react-native';

interface AuthProps {
  type: 'login' | 'register';
  companyName: string;
  setCompanyName: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  address: string;
  setAddress: (v: string) => void;
  tagline: string;
  setTagline: (v: string) => void;
  onSubmit: () => void;
  onSwitchScreen: (screen: 'welcome' | 'register' | 'login' | 'dashboard') => void;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
}

export function InworaAuth({
  type,
  companyName,
  setCompanyName,
  email,
  setEmail,
  password,
  setPassword,
  phone,
  setPhone,
  address,
  setAddress,
  tagline,
  setTagline,
  onSubmit,
  onSwitchScreen,
  fadeAnim,
  slideAnim,
}: AuthProps) {
  if (type === 'register') {
    return (
      <ScrollView contentContainerStyle={styles.formScroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <Text style={styles.formMainHeading}>Create your Account</Text>
          <Text style={styles.formSubHeading}>Setup your business profile to get started with automated branding.</Text>

          <Text style={styles.fieldLabelLabel}>COMPANY NAME *</Text>
          <TextInput style={styles.glassInputField} placeholder="e.g. Meenaksi Jewellers" placeholderTextColor="#475569" value={companyName} onChangeText={setCompanyName} />

          <Text style={styles.fieldLabelLabel}>EMAIL *</Text>
          <TextInput style={styles.glassInputField} placeholder="name@company.com" placeholderTextColor="#475569" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />

          <Text style={styles.fieldLabelLabel}>PASSWORD *</Text>
          <TextInput style={styles.glassInputField} placeholder="••••••••" placeholderTextColor="#475569" secureTextEntry value={password} onChangeText={setPassword} />

          <Text style={styles.fieldLabelLabel}>PHONE *</Text>
          <TextInput style={styles.glassInputField} placeholder="+91 94431 23456" placeholderTextColor="#475569" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />

          <Text style={styles.fieldLabelLabel}>ADDRESS</Text>
          <TextInput style={[styles.glassInputField, { height: 60 }]} placeholder="Madurai, Tamil Nadu" placeholderTextColor="#475569" multiline value={address} onChangeText={setAddress} />

          <Text style={styles.fieldLabelLabel}>BRAND CAPTION / TAGLINE</Text>
          <TextInput style={styles.glassInputField} placeholder="e.g. Purity is our priority" placeholderTextColor="#475569" value={tagline} onChangeText={setTagline} />

          <TouchableOpacity style={styles.luxuryButtonPrimary} onPress={onSubmit}>
            <Text style={styles.luxuryButtonText}>Securely Create Account</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkUnderlineBtn} onPress={() => onSwitchScreen('login')}>
            <Text style={styles.linkUnderlineText}>Already have an account? Log in</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.centerScroll} keyboardShouldPersistTaps="handled">
      <Animated.View style={{ opacity: fadeAnim, width: '100%', transform: [{ translateY: slideAnim }] }}>
        <Text style={styles.formMainHeading}>Welcome Back</Text>
        <Text style={styles.formSubHeading}>Sign in to access your live jewelry marketing vault.</Text>

        <Text style={styles.fieldLabelLabel}>EMAIL ADDRESS</Text>
        <TextInput style={styles.glassInputField} placeholder="name@company.com" placeholderTextColor="#475569" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />

        <Text style={styles.fieldLabelLabel}>PASSWORD</Text>
        <TextInput style={styles.glassInputField} placeholder="••••••••" placeholderTextColor="#475569" secureTextEntry value={password} onChangeText={setPassword} />

        <TouchableOpacity style={styles.luxuryButtonPrimary} onPress={onSubmit}>
          <Text style={styles.luxuryButtonText}>Sign In to Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkUnderlineBtn} onPress={() => onSwitchScreen('register')}>
          <Text style={styles.linkUnderlineText}>Don&apos;t have an account? Create one</Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centerScroll: { padding: 24, justifyContent: 'center', flexGrow: 1 },
  formScroll: { padding: 24, paddingTop: 30, paddingBottom: 60 },
  formMainHeading: { fontSize: 28, fontWeight: '900', color: '#ffffff', letterSpacing: -0.5 },
  formSubHeading: { fontSize: 14, color: '#94a3b8', marginTop: 6, marginBottom: 20, lineHeight: 20 },
  fieldLabelLabel: { fontSize: 10, fontWeight: '900', color: '#94a3b8', letterSpacing: 1, marginBottom: 8, marginTop: 16 },
  glassInputField: { backgroundColor: '#0f172a', borderWidth: 1, borderColor: '#334155', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, color: '#ffffff' },
  luxuryButtonPrimary: { backgroundColor: '#e2ba5e', paddingVertical: 16, borderRadius: 14, alignItems: 'center', marginTop: 28 },
  luxuryButtonText: { color: '#000000', fontSize: 15, fontWeight: '900', letterSpacing: 0.3 },
  linkUnderlineBtn: { alignItems: 'center', marginTop: 24, paddingVertical: 10 },
  linkUnderlineText: { color: '#e2ba5e', fontSize: 13, fontWeight: '700' }
});