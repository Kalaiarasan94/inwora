import React, { useState } from 'react';
import { StyleSheet, StatusBar, View, ImageBackground, Alert, Platform } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AimStormHero } from '../components/AimStormHero';
import { LoginForm } from '../components/LoginForm';
import { RegisterForm } from '../components/RegisterForm';
import { DashboardView } from '../components/DashboardView';

const backgroundImage = require('../assets/images/bullion-bg.png');
const API_BASE = 'http://10.118.181.213:5000';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'register' | 'login' | 'dashboard'>('welcome');
  const [userData, setUserData] = useState<any>(null);

  // Interactive Form Inputs Shared State Hooks
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [tagline, setTagline] = useState('');

  const handleRegisterSubmit = async () => {
    if (!companyName || !email || !password || !phone) {
      Alert.alert('Missing Info', 'Please fill all required fields marked with *');
      return;
    }
    
    try {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company_name: companyName,
          email,
          password,
          phone,
          address,
          tagline
        })
      });
      const data = await res.json();
      if (res.ok) {
        Alert.alert('Success', 'Account created! You can now log in.');
        setCurrentScreen('login');
      } else {
        Alert.alert('Error', data.error || 'Registration failed');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Network Error', 'Could not reach registration server.');
    }
  };

  const handleLoginSubmit = async () => {
    if (!email || !password) return;
    
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        setUserData(data);
        setCurrentScreen('dashboard');
      } else {
        Alert.alert('Login Failed', data.error || 'Invalid credentials');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Network Error', 'Could not reach authentication server.');
    }
  };

  return (
    <SafeAreaProvider>
      <ImageBackground source={backgroundImage} style={styles.root} resizeMode="cover">
        <View style={styles.overlay}>
          <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
          
          <SafeAreaView style={styles.container}>
            <View style={styles.contentLayer}>
              {currentScreen === 'welcome' && (
                <AimStormHero onNavigate={setCurrentScreen} />
              )}

              {currentScreen === 'login' && (
                <LoginForm 
                  email={email} setEmail={setEmail} 
                  password={password} setPassword={setPassword} 
                  onSubmit={handleLoginSubmit} 
                  onCancel={() => setCurrentScreen('welcome')} 
                />
              )}

              {currentScreen === 'register' && (
                <RegisterForm 
                  companyName={companyName} setCompanyName={setCompanyName}
                  email={email} setEmail={setEmail}
                  password={password} setPassword={setPassword}
                  phone={phone} setPhone={setPhone}
                  address={address} setAddress={setAddress}
                  tagline={tagline} setTagline={setTagline}
                  onSubmit={handleRegisterSubmit} 
                  onCancel={() => setCurrentScreen('welcome')} 
                />
              )}

              {currentScreen === 'dashboard' && (
                <DashboardView 
                  userData={userData} 
                  setUserData={setUserData}
                  onDisconnect={() => {
                    setUserData(null);
                    setCurrentScreen('welcome');
                  }} 
                />
              )}
            </View>
          </SafeAreaView>
        </View>
      </ImageBackground>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { 
    flex: 1, 
    backgroundColor: '#05070e' 
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 7, 14, 0.8)'
  },
  container: { 
    flex: 1,
    backgroundColor: 'transparent',
  },
  contentLayer: {
    flex: 1,
    backgroundColor: 'transparent',
  }
});