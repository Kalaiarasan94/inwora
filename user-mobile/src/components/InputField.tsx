import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
interface InputProps { label: string; placeholder: string; value: string; onChangeText: (text: string) => void; }
export const InputField: React.FC<InputProps> = ({ label, placeholder, value, onChangeText }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} placeholder={placeholder} placeholderTextColor="#4b5563" keyboardType="numeric" value={value} onChangeText={onChangeText} />
    </View>
  );
};
const styles = StyleSheet.create({
  container: { marginTop: 20, marginBottom: 4 },
  label: { fontSize: 10, fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 },
  input: { backgroundColor: '#070a13', borderWidth: 1, borderColor: '#1e293b', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, color: '#ffffff', fontWeight: '700' }
});
