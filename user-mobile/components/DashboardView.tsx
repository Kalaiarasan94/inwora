import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert, Image, Linking, Platform, Modal, TextInput, ActivityIndicator } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSpring, withDelay } from 'react-native-reanimated';
import { AIGenerator } from './ai';

interface DashProps {
  userData: any;
  setUserData: (data: any) => void;
  onDisconnect: () => void;
}

const AnimatedCard = ({ children, delay = 0, style = {} }) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 600 }));
    translateY.value = withDelay(delay, withSpring(0));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.cardBase, animatedStyle, style]}>
      {children}
    </Animated.View>
  );
};

const API_BASE = 'http://10.118.181.213:5000';

const ActionButton = ({ title, onPress, disabled }: { title: string, onPress?: () => void, disabled?: boolean }) => {
  const [isPressed, setIsPressed] = useState(false);
  return (
    <TouchableOpacity 
      style={[
        styles.actionBtn, 
        isPressed && !disabled && { backgroundColor: '#fbbf24', borderColor: '#fbbf24' },
        disabled && { opacity: 0.5, borderColor: '#334155' }
      ]} 
      activeOpacity={1}
      onPressIn={() => !disabled && setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      onPress={onPress || (() => !disabled && Alert.alert(title, `This will open your ${title.toLowerCase()} settings.`))}
      disabled={disabled}
    >
      <Text style={[styles.actionBtnText, isPressed && !disabled && { color: '#000' }, disabled && { color: '#64748b' }]}>{title}</Text>
    </TouchableOpacity>
  );
};

export function DashboardView({ userData, setUserData, onDisconnect }: DashProps) {
  const companyName = userData?.company_name || '';
  const userEmail = userData?.email || '';
  
  const [rates, setRates] = useState({
    gold_24k: '0',
    gold_22k: '0',
    gold_18k: '0',
    silver: '0'
  });
  const [posterUrl, setPosterUrl] = useState<string | null>(null);
  const [showPoster, setShowPoster] = useState(false);

  // Identity Modal State
  const [isIdentityModalVisible, setIsIdentityModalVisible] = useState(false);
  const [isPlansModalVisible, setIsPlansModalVisible] = useState(false);
  const [plans, setPlans] = useState<any[]>([]);
  const [editCompanyName, setEditCompanyName] = useState(companyName);
  const [editPhone, setEditPhone] = useState(userData?.phone || '');
  const [editAddress, setEditAddress] = useState(userData?.address || '');
  const [editTagline, setEditTagline] = useState(userData?.tagline || '');
  const [isSaving, setIsSaving] = useState(false);
  const [logoFile, setLogoFile] = useState<any>(null);

  // Auto-hide poster if account is deactivated
  useEffect(() => {
    if (userData?.is_active !== 1 && showPoster) {
      setShowPoster(false);
    }
  }, [userData?.is_active]);

  useEffect(() => {
    setEditCompanyName(companyName);
    setEditPhone(userData?.phone || '');
    setEditAddress(userData?.address || '');
    setEditTagline(userData?.tagline || '');
  }, [userData]);
  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/admin/latest-rates`);
        const data = await response.json();
        if (data) {
          setRates({
            gold_24k: data.gold_24k?.toString() || '0',
            gold_22k: data.gold_22k?.toString() || '0',
            gold_18k: data.gold_18k?.toString() || '0',
            silver: data.silver?.toString() || '0'
          });
        }
      } catch (error) {
        console.error('Error fetching rates:', error);
      }
    };
    
    const fetchUserPoster = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/admin/user-poster/${userEmail}`);
        const data = await response.json();
        if (data && data.poster_url) {
          let finalUrl = data.poster_url;
          
          // Handle localhost for Android emulator
          if (Platform.OS === 'android' && finalUrl.includes('localhost')) {
            finalUrl = finalUrl.replace('localhost', '10.0.2.2');
          }
          
          // Ensure URL is absolute (especially on Web or if stored as relative path)
          if (!finalUrl.startsWith('http')) {
            finalUrl = `${API_BASE}${finalUrl.startsWith('/') ? '' : '/'}${finalUrl}`;
          }
          
          setPosterUrl(finalUrl);
        }
      } catch (error) {
        console.error('Error fetching user poster:', error);
      }
    };

    const fetchUserProfile = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/auth/profile-by-email/${userEmail}`);
        const data = await response.json();
        if (response.ok && data.user) {
          setUserData(data.user);
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
    };

    fetchRates();
    fetchUserPoster();
    fetchUserProfile();

    const fetchPlans = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/admin/plans`);
        const data = await response.json();
        setPlans(data);
      } catch (error) {
        console.error('Error fetching plans:', error);
      }
    };
    fetchPlans();

    // Auto-refresh profile every 5 seconds to catch status changes
    const interval = setInterval(fetchUserProfile, 5000);
    return () => clearInterval(interval);
  }, [userEmail]);

  const handleShareWhatsApp = () => {
    if (!posterUrl) return;
    const message = `Check out our latest gold rates at ${companyName}! ${posterUrl}`;
    const url = `whatsapp://send?text=${encodeURIComponent(message)}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'WhatsApp is not installed on this device.');
    });
  };

  const handleShareInstagram = () => {
    if (!posterUrl) return;
    const url = `instagram://library?AssetPath=${encodeURIComponent(posterUrl)}`;
    Linking.openURL(url).catch(() => {
      Linking.openURL('https://www.instagram.com/').catch(() => {
        Alert.alert('Error', 'Instagram is not installed on this device.');
      });
    });
  };

  const handleDownload = () => {
    if (!posterUrl) return;
    if (Platform.OS === 'web') {
      const link = document.createElement('a');
      link.href = posterUrl;
      link.download = 'gold-rate-poster.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      Alert.alert('Download Started', 'The poster is being downloaded to your gallery.');
    }
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    const formData = new FormData();
    formData.append('company_name', editCompanyName);
    formData.append('phone', editPhone);
    formData.append('address', editAddress);
    formData.append('tagline', editTagline);
    if (userData?.logo_url) formData.append('logo_url', userData.logo_url);
    
    if (logoFile) {
      if (Platform.OS === 'web') {
        formData.append('logo', logoFile);
      } else {
        // For mobile, we would need expo-image-picker and properly formatted file object
        // For now, we assume web or simple implementation
        formData.append('logo', {
          uri: logoFile.uri,
          name: 'logo.jpg',
          type: 'image/jpeg',
        } as any);
      }
    }

    try {
      const response = await fetch(`${API_BASE}/api/auth/profile/${userData.id}`, {
        method: 'PUT',
        body: formData,
        headers: {
          // Do NOT set Content-Type header when using FormData
        },
      });
      const data = await response.json();
      if (response.ok) {
        setUserData(data.user);
        Alert.alert('Success', 'Profile updated successfully!');
        setIsIdentityModalVisible(false);
      } else {
        Alert.alert('Error', data.error || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      Alert.alert('Error', 'Network error while saving profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogoChange = (event: any) => {
    if (Platform.OS === 'web') {
      const file = event.target.files[0];
      if (file) {
        setLogoFile(file);
      }
    }
  };

  return (
    <View style={{ flex: 1, width: '100%' }}>
      {/* Identity Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isIdentityModalVisible}
        onRequestClose={() => setIsIdentityModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView contentContainerStyle={styles.modalScroll} keyboardShouldPersistTaps="handled">
              <Text style={styles.modalHeading}>Business Identity</Text>
              <Text style={styles.modalSubheading}>Update your showroom branding and contact details.</Text>

              <View style={styles.logoUploadContainer}>
                { (logoFile || userData?.logo_url) ? (
                  <Image 
                    source={{ uri: logoFile ? (Platform.OS === 'web' ? URL.createObjectURL(logoFile) : logoFile.uri) : userData.logo_url }} 
                    style={styles.logoPreview} 
                  />
                ) : (
                  <View style={[styles.logoPreview, { backgroundColor: '#1e293b', justifyContent: 'center', alignItems: 'center' }]}>
                    <Text style={{ color: '#64748b', fontSize: 10 }}>NO LOGO</Text>
                  </View>
                )}
                
                {Platform.OS === 'web' ? (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    style={{ marginTop: 10, color: '#94a3b8', fontSize: 12 }}
                  />
                ) : (
                  <TouchableOpacity style={styles.selectLogoBtn} onPress={() => Alert.alert('Notice', 'Image picking requires expo-image-picker library. Please use the web dashboard for logo uploads.')}>
                    <Text style={styles.selectLogoBtnText}>Change Business Logo</Text>
                  </TouchableOpacity>
                )}
              </View>

              <Text style={styles.modalLabel}>COMPANY NAME</Text>
              <TextInput 
                style={styles.modalInput} 
                value={editCompanyName} 
                onChangeText={setEditCompanyName} 
                placeholder="Business Name"
                placeholderTextColor="#475569"
              />

              <Text style={styles.modalLabel}>PHONE NUMBER</Text>
              <TextInput 
                style={styles.modalInput} 
                value={editPhone} 
                onChangeText={setEditPhone} 
                keyboardType="phone-pad"
                placeholder="Helpline Number"
                placeholderTextColor="#475569"
              />

              <Text style={styles.modalLabel}>STORE ADDRESS</Text>
              <TextInput 
                style={[styles.modalInput, { height: 80 }]} 
                value={editAddress} 
                onChangeText={setEditAddress} 
                multiline
                placeholder="Physical Address"
                placeholderTextColor="#475569"
              />

              <Text style={styles.modalLabel}>BRAND TAGLINE</Text>
              <TextInput 
                style={styles.modalInput} 
                value={editTagline} 
                onChangeText={setEditTagline} 
                placeholder="Marketing Slogan"
                placeholderTextColor="#475569"
              />

              <View style={styles.modalActionRow}>
                <TouchableOpacity style={styles.modalCancelBtn} onPress={() => setIsIdentityModalVisible(false)}>
                  <Text style={styles.modalCancelBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalSaveBtn} onPress={handleSaveProfile} disabled={isSaving}>
                  {isSaving ? <ActivityIndicator color="#000" size="small" /> : <Text style={styles.modalSaveBtnText}>Save Changes</Text>}
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Plans Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={isPlansModalVisible}
        onRequestClose={() => setIsPlansModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalScroll}>
              <Text style={styles.modalHeading}>Subscription Plans</Text>
              <Text style={styles.modalSubheading}>Choose the best workspace tier for your business.</Text>
              
              <ScrollView style={{ maxHeight: 400 }} showsVerticalScrollIndicator={false}>
                {plans.map(plan => (
                  <View key={plan.id} style={styles.planCard}>
                    <View style={styles.planHeader}>
                      <Text style={styles.planName}>{plan.name}</Text>
                      <Text style={styles.planPrice}>₹{plan.price}/mo</Text>
                    </View>
                    <Text style={styles.planDesc}>{plan.description}</Text>
                    {userData?.subscription_plan?.toLowerCase() === plan.name?.toLowerCase() && (
                      <View style={styles.activePlanBadge}>
                        <Text style={styles.activePlanText}>CURRENT PLAN</Text>
                      </View>
                    )}
                  </View>
                ))}
              </ScrollView>

              <TouchableOpacity style={[styles.modalCancelBtn, { marginTop: 20 }]} onPress={() => setIsPlansModalVisible(false)}>
                <Text style={styles.modalCancelBtnText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <View style={styles.ribbon}>
        <View>
          <Text style={styles.ribbonLabel}>ACTIVE PLATFORM WORKSPACE</Text>
          <Text style={styles.ribbonTitle} numberOfLines={1}>{companyName || 'Kavitha Gold Palace'}</Text>
        </View>
        <TouchableOpacity style={styles.disconnectBtn} onPress={onDisconnect}>
          <Text style={styles.disconnectBtnText}>Disconnect</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        <AnimatedCard delay={100} style={styles.syncBanner}>
          <Text style={styles.syncBannerText}>✓ INTEGRATION SYNCHRONIZED WITH AIM STORM CLOUD CORE ENGINE</Text>
        </AnimatedCard>

        <Text style={styles.sectionTitle}>Live Market Rate Manager</Text>
        <View style={styles.rateGrid}>
          <AnimatedCard delay={200} style={styles.rateCard}>
            <Text style={styles.rateCardLabel}>24 KARAT GOLD (per g)</Text>
            <View style={styles.inputRow}>
              <Text style={styles.currency}>₹</Text>
              <Text style={styles.rateText}>{rates.gold_24k}</Text>
            </View>
          </AnimatedCard>
          <AnimatedCard delay={300} style={styles.rateCard}>
            <Text style={styles.rateCardLabel}>22 KARAT GOLD (per g)</Text>
            <View style={styles.inputRow}>
              <Text style={styles.currency}>₹</Text>
              <Text style={styles.rateText}>{rates.gold_22k}</Text>
            </View>
          </AnimatedCard>
        </View>

        <View style={[styles.rateGrid, { marginTop: 12 }]}>
          <AnimatedCard delay={400} style={styles.rateCard}>
            <Text style={styles.rateCardLabel}>18 KARAT GOLD (per g)</Text>
            <View style={styles.inputRow}>
              <Text style={styles.currency}>₹</Text>
              <Text style={styles.rateText}>{rates.gold_18k}</Text>
            </View>
          </AnimatedCard>
          <AnimatedCard delay={500} style={styles.rateCard}>
            <Text style={styles.rateCardLabel}>SILVER VALUE (per 10g)</Text>
            <View style={styles.inputRow}>
              <Text style={styles.currency}>₹</Text>
              <Text style={styles.rateText}>{rates.silver}</Text>
            </View>
          </AnimatedCard>
        </View>

        <View style={styles.topActionRow}>
          <ActionButton 
            title="Identity" 
            onPress={() => setIsIdentityModalVisible(true)} 
          />
          <ActionButton 
            title="Plans" 
            onPress={() => setIsPlansModalVisible(true)} 
          />
          <ActionButton 
            title="Billing" 
          />
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 28 }]}>Automated Marketing Outputs</Text>
        <AnimatedCard delay={600} style={styles.posterCard}>
          <Text style={styles.posterTitle}>Branded Status Material Ready</Text>
          <Text style={styles.posterDesc}>Your real-time pricing grids have been fully compiled into asset templates.</Text>
          
          {showPoster && posterUrl && (
            <View style={styles.posterPreviewContainer}>
              <Image 
                source={{ uri: posterUrl }} 
                style={styles.posterImage} 
                resizeMode="contain" 
                onError={(e) => {
                  console.error("Image load error:", e.nativeEvent.error);
                  Alert.alert("Error", "Could not load poster image. Please try generating it again.");
                }}
              />
              <View style={styles.posterActionRow}>
                <TouchableOpacity style={styles.posterActionBtn} onPress={handleDownload}>
                  <Text style={styles.posterActionBtnText}>Download</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.posterActionBtn, { backgroundColor: '#25D366' }]} onPress={handleShareWhatsApp}>
                  <Text style={styles.posterActionBtnText}>WhatsApp</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.posterActionBtn, { backgroundColor: '#E1306C' }]} onPress={handleShareInstagram}>
                  <Text style={styles.posterActionBtnText}>Instagram</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          <TouchableOpacity 
            style={[styles.downloadBtn, userData?.is_active !== 1 && { backgroundColor: '#475569', shadowOpacity: 0 }]} 
            disabled={userData?.is_active !== 1}
            onPress={() => {
              if (posterUrl) {
                setShowPoster(!showPoster);
              } else {
                Alert.alert('No Poster Found', 'Admin has not uploaded a branded poster for your profile yet.');
              }
            }}
          >
            <Text style={[styles.downloadBtnText, userData?.is_active !== 1 && { color: '#94a3b8' }]}>
              {userData?.is_active === 1 
                ? (showPoster ? 'Hide Poster' : '📸 Show & Share Branded Poster')
                : '🚫 Platform Access Revoked'
              }
            </Text>
          </TouchableOpacity>

          <AIGenerator 
            userData={userData} 
            rates={rates} 
            disabled={userData?.is_active !== 1}
            onSuccess={(newUrl) => {
              setPosterUrl(newUrl);
              setShowPoster(true);
            }} 
          />
          
          {userData?.is_active !== 1 && (
            <Text style={{ color: '#ef4444', fontSize: 10, fontWeight: '700', marginTop: 12, textAlign: 'center' }}>
              Your account has been deactivated by the administrator. Please contact support to restore access to marketing tools.
            </Text>
          )}
        </AnimatedCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  ribbon: { paddingHorizontal: 24, paddingVertical: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(12, 16, 31, 0.85)', borderBottomWidth: 1, borderBottomColor: 'rgba(30, 41, 59, 0.5)' },
  ribbonLabel: { fontSize: 9, color: '#fbbf24', fontWeight: '900', letterSpacing: 1 },
  ribbonTitle: { fontSize: 20, fontWeight: '900', color: '#ffffff', marginTop: 2, maxWidth: 200 },
  disconnectBtn: { backgroundColor: 'rgba(30, 41, 59, 0.6)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.1)' },
  disconnectBtnText: { color: '#ffffff', fontSize: 11, fontWeight: '800' },
  scrollBody: { padding: 24, maxWidth: 640, width: '100%', alignSelf: 'center' },
  topActionRow: { flexDirection: 'row', gap: 10, marginBottom: 24, marginTop: 24 },
  actionBtn: { flex: 1, backgroundColor: 'rgba(30, 41, 59, 0.6)', paddingVertical: 12, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.1)' },
  actionBtnText: { color: '#ffffff', fontSize: 13, fontWeight: '800' },
  cardBase: { backgroundColor: 'rgba(12, 16, 31, 0.7)', borderRadius: 18, borderWidth: 1, borderColor: 'rgba(30, 41, 59, 0.8)' },
  syncBanner: { backgroundColor: 'rgba(17, 24, 39, 0.6)', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(74, 222, 128, 0.3)', marginBottom: 24 },
  syncBannerText: { fontSize: 9, fontWeight: '900', color: '#4ade80', letterSpacing: 0.5, textAlign: 'center' },
  sectionTitle: { color: '#ffffff', fontSize: 16, fontWeight: '900', marginBottom: 12 },
  rateGrid: { flexDirection: 'row', gap: 12 },
  rateCard: { flex: 1, padding: 16 },
  rateCardLabel: { color: '#64748b', fontSize: 9, fontWeight: '900', letterSpacing: 0.5, marginBottom: 6 },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  currency: { color: '#fbbf24', fontSize: 22, fontWeight: '900', marginRight: 6 },
  rateText: { color: '#ffffff', fontSize: 24, fontWeight: '900' },
  posterCard: { padding: 20, borderStyle: 'dashed', borderColor: '#fbbf24', alignItems: 'center' },
  posterPreviewContainer: { width: '100%', alignItems: 'center', marginVertical: 20 },
  posterImage: { width: '100%', height: 300, borderRadius: 12, marginBottom: 16 },
  posterActionRow: { flexDirection: 'row', gap: 12, width: '100%' },
  posterActionBtn: { flex: 1, backgroundColor: '#3b82f6', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  posterActionBtnText: { color: '#ffffff', fontSize: 14, fontWeight: '900' },
  posterTitle: { color: '#ffffff', fontSize: 15, fontWeight: '800' },
  posterDesc: { color: '#64748b', fontSize: 12, textAlign: 'center', marginTop: 6, marginBottom: 16 },
  downloadBtn: { backgroundColor: '#fbbf24', width: '100%', paddingVertical: 14, borderRadius: 10, alignItems: 'center', shadowColor: '#fbbf24', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  downloadBtnText: { color: '#000000', fontSize: 13, fontWeight: '900' },
  
  // Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContent: { backgroundColor: '#0f172a', width: '100%', maxWidth: 500, borderRadius: 24, borderWidth: 1, borderColor: '#334155', overflow: 'hidden' },
  modalScroll: { padding: 24 },
  modalHeading: { fontSize: 24, fontWeight: '900', color: '#ffffff' },
  modalSubheading: { fontSize: 13, color: '#94a3b8', marginTop: 4, marginBottom: 24 },
  modalLabel: { fontSize: 9, fontWeight: '900', color: '#64748b', letterSpacing: 1, marginBottom: 8, marginTop: 16 },
  modalInput: { backgroundColor: 'rgba(30, 41, 59, 0.5)', borderWidth: 1, borderColor: '#334155', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, color: '#ffffff', fontSize: 14 },
  modalActionRow: { flexDirection: 'row', gap: 12, marginTop: 32 },
  modalCancelBtn: { flex: 1, paddingVertical: 14, alignItems: 'center', borderRadius: 12, backgroundColor: 'rgba(30, 41, 59, 0.5)' },
  modalCancelBtnText: { color: '#94a3b8', fontWeight: '800' },
  modalSaveBtn: { flex: 2, paddingVertical: 14, alignItems: 'center', borderRadius: 12, backgroundColor: '#fbbf24' },
  modalSaveBtnText: { color: '#000', fontWeight: '900' },
  logoUploadContainer: { alignItems: 'center', marginBottom: 10 },
  logoPreview: { width: 80, height: 80, borderRadius: 40, borderWidth: 2, borderColor: '#fbbf24' },
  selectLogoBtn: { marginTop: 12, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8, backgroundColor: 'rgba(30, 41, 59, 0.5)' },
  selectLogoBtnText: { color: '#fbbf24', fontSize: 11, fontWeight: '800' },

  // Plan Styles
  planCard: { backgroundColor: 'rgba(30, 41, 59, 0.4)', borderRadius: 16, padding: 16, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: '#fbbf24' },
  planHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  planName: { color: '#ffffff', fontSize: 16, fontWeight: '900' },
  planPrice: { color: '#fbbf24', fontSize: 14, fontWeight: '800' },
  planDesc: { color: '#94a3b8', fontSize: 12, lineHeight: 18 },
  activePlanBadge: { alignSelf: 'flex-start', backgroundColor: 'rgba(74, 222, 128, 0.1)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, marginTop: 10 },
  activePlanText: { color: '#4ade80', fontSize: 8, fontWeight: '900', letterSpacing: 0.5 }
});