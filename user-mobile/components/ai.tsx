import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, ActivityIndicator, Alert, View, ScrollView } from 'react-native';

interface AIProps {
  userData: any;
  rates: any;
  onSuccess: (newPosterUrl: string) => void;
  disabled?: boolean;
}

const API_BASE = 'http://10.118.181.213:5000';

const THEMES = [
  'Gold Royal',
  'Black Luxury',
  'Wedding Collection',
  'Festival Offer',
  'Premium Diamond'
];

export function AIGenerator({ userData, rates, onSuccess, disabled }: AIProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState('Gold Royal');

  const handleGenerateAI = async () => {
    if (disabled) return;
    
    setIsGenerating(true);
    try {
      const response = await fetch(`${API_BASE}/api/ai/generate-poster`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userData.id,
          shopName: userData.company_name,
          tagline: userData.tagline,
          address: userData.address,
          phone: userData.phone,
          gold24: rates.gold_24k,
          gold22: rates.gold_22k,
          gold18: rates.gold_18k,
          silver: rates.silver,
          theme: selectedTheme,
          logoUrl: userData.logo_url,
        })
      });

      const data = await response.json();
      
      if (response.ok && data.success) {
        Alert.alert('AI Success', 'The AI has analyzed your branding and generated a new luxury poster!');
        // Update URL to use 10.0.2.2 if on Android emulator
        let finalUrl = data.posterUrl;
        if (require('react-native').Platform.OS === 'android' && finalUrl.includes('localhost')) {
          finalUrl = finalUrl.replace('localhost', '10.0.2.2');
        } else if (require('react-native').Platform.OS === 'android' && !finalUrl.startsWith('http')) {
          finalUrl = `${API_BASE}${finalUrl}`;
        }
        onSuccess(finalUrl);
      } else {
        Alert.alert('AI Error', data.error || 'Failed to generate poster.');
      }
    } catch (error) {
      console.error("AI Generation Error:", error);
      Alert.alert('Network Error', 'Could not connect to the AI engine.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.themeLabel}>Select Poster Theme:</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.themeScroll}>
        {THEMES.map(theme => (
          <TouchableOpacity 
            key={theme} 
            style={[styles.themeBtn, selectedTheme === theme && styles.activeThemeBtn]}
            onPress={() => setSelectedTheme(theme)}
          >
            <Text style={[styles.themeBtnText, selectedTheme === theme && styles.activeThemeBtnText]}>{theme}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity 
        style={[
          styles.aiBtn, 
          (isGenerating || disabled) && styles.disabledBtn
        ]} 
        onPress={handleGenerateAI}
        disabled={isGenerating || disabled}
      >
        {isGenerating ? (
          <View style={styles.loadingRow}>
            <ActivityIndicator color="#000" size="small" />
            <Text style={styles.aiBtnText}>AI ENGINE WORKING...</Text>
          </View>
        ) : (
          <Text style={styles.aiBtnText}>✨ Generate Branded AI Poster</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 20,
  },
  themeLabel: {
    color: '#94a3b8',
    fontSize: 10,
    fontWeight: '900',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  themeScroll: {
    marginBottom: 15,
  },
  themeBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  activeThemeBtn: {
    backgroundColor: '#8b5cf6',
    borderColor: '#a78bfa',
  },
  themeBtnText: {
    color: '#94a3b8',
    fontSize: 11,
    fontWeight: '700',
  },
  activeThemeBtnText: {
    color: '#ffffff',
  },
  aiBtn: {
    backgroundColor: '#8b5cf6', // Purple for AI
    width: '100%',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  disabledBtn: {
    backgroundColor: '#475569',
    shadowOpacity: 0,
  },
  aiBtnText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  }
});
