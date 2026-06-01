import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Animated, Platform, Image } from 'react-native';

interface HeroProps {
  onNavigate: (screen: 'register' | 'login') => void;
}

const logoImage = require('../assets/images/logo.png');

const AnimatedLetter = ({ letter, index, delay = 0 }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: 1,
      delay: delay + (index * 100),
      friction: 5,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, []);

  const animatedStyle = {
    opacity: animatedValue,
    transform: [
      {
        translateY: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [20, 0],
        }),
      },
    ],
  };

  return (
    <Animated.Text style={[styles.motionLetter, animatedStyle]}>
      {letter}
    </Animated.Text>
  );
};

const FeatureItem = ({ emoji, title, desc, delay = 0 }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 800,
      delay,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, []);

  const animatedStyle = {
    opacity: animatedValue,
    transform: [
      {
        translateY: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [30, 0],
        }),
      },
    ],
  };

  return (
    <Animated.View style={[styles.featureBoxItem, animatedStyle]}>
      <Text style={styles.featureEmojiIcon}>{emoji}</Text>
      <View style={styles.featureTextWrapper}>
        <Text style={styles.featureHeadline}>{title}</Text>
        <Text style={styles.featureDetailText}>{desc}</Text>
      </View>
    </Animated.View>
  );
};

export function AimStormHero({ onNavigate }: HeroProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(floatAnim, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: Platform.OS !== 'web',
          }),
          Animated.timing(floatAnim, {
            toValue: 0,
            duration: 3000,
            useNativeDriver: Platform.OS !== 'web',
          }),
        ])
      ),
    ]).start();
  }, []);

  const headerStyle = {
    opacity: fadeAnim,
    transform: [
      { scale: scaleAnim },
      {
        translateY: floatAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -10],
        }),
      },
      { perspective: 1000 },
      { rotateX: '2deg' }
    ],
  };

  return (
    <View style={styles.background}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.innerWrapper, headerStyle]}>
          
          {/* Branding Head */}
          <View style={styles.headerBadge}>
            <Text style={styles.badgeText}>INWORA PROFESSIONAL PLATFORM • EST 2026</Text>
          </View>
          
          <Image source={logoImage} style={styles.logoImageLarge} resizeMode="contain" />
          
          <View style={styles.motionTitleContainer}>
            {"INWORA".split("").map((letter, i) => (
              <AnimatedLetter key={i} letter={letter} index={i} delay={500} />
            ))}
          </View>

          <View style={styles.goldDivider} />
          
          {/* Pitch Statement */}
          <Text style={styles.taglineText}>
            Launched in 2026, Inwora is the next-generation digital ecosystem engineered to transform bullion trading and jewelry retail.
          </Text>

          {/* Primary Call to Actions */}
          <View style={styles.actionButtonGroup}>
            <TouchableOpacity style={styles.btnPrimary} onPress={() => onNavigate('register')}>
              <Text style={styles.btnPrimaryText}>Click to Sign in</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnSecondary} onPress={() => onNavigate('login')}>
              <Text style={styles.btnSecondaryText}>Login Access</Text>
            </TouchableOpacity>
          </View>

          {/* About Aim Storm Section */}
          <View style={styles.infoCardCard}>
            <Text style={styles.cardLabel}>OUR STORY & MISSION</Text>
            <Text style={styles.cardHeaderTitle}>Building Digital Empires Since 2018</Text>
            <Text style={styles.cardParagraphText}>
              Every brand has a story. Ours began on July 11, 2018, in Madurai. What started with one person has grown into a global powerhouse.
            </Text>

            <View style={styles.timelineContainer}>
              {[
                { year: '2018', title: 'The Beginning', desc: 'Founded in Madurai as a web design company.' },
                { year: '2020', title: 'Mobile App Dev', desc: 'Expanded into Android and iOS services across India.' },
                { year: '2023', title: 'Global Recognition', desc: 'Completed 100+ projects for clients in UAE and USA.' },
                { year: '2025', title: 'Digital Powerhouse', desc: 'Full-service agency for Web, SEO, and Custom Software.' },
                { year: '2026', title: 'Inwora Launch', desc: 'Revolutionizing bullion trading with next-gen layouts.' },
              ].map((item, idx) => (
                <View key={idx} style={styles.timelineItem}>
                  <View style={styles.timelineYearBox}>
                    <Text style={styles.timelineYearText}>{item.year}</Text>
                  </View>
                  <View style={styles.timelineContent}>
                    <Text style={styles.timelineTitle}>{item.title}</Text>
                    <Text style={styles.timelineDesc}>{item.desc}</Text>
                  </View>
                </View>
              ))}
            </View>

            <Text style={styles.cardParagraphText}>
              By 2030, Aim Storm aims to be among the Top 100 Global Digital Solutions Companies.
            </Text>
            
            <View style={styles.statsRowGrid}>
              <View style={styles.statUnit}>
                <Text style={styles.statNumber}>1000+</Text>
                <Text style={styles.statSubText}>Clients Served</Text>
              </View>
              <View style={styles.statDividerVertical} />
              <View style={styles.statUnit}>
                <Text style={styles.statNumber}>2026</Text>
                <Text style={styles.statSubText}>Inwora Launch</Text>
              </View>
            </View>
          </View>

          {/* System Capabilities Section */}
          <Text style={styles.sectionSectionTitle}>Why Inwora is Useful for You</Text>
          
          <FeatureItem 
            emoji="🚀" 
            title="Accelerated Growth" 
            desc="Launch your digital storefront faster with pixel-perfect design and data-backed performance."
            delay={200}
          />

          <FeatureItem 
            emoji="💎" 
            title="Industry Specific" 
            desc="Tailored exclusively for bullion traders with real-time market rate calculations."
            delay={400}
          />

          <FeatureItem 
            emoji="⚙️" 
            title="Cloud Automation" 
            desc="Say goodbye to manual labor. Everything from inventory to marketing status is automated."
            delay={600}
          />

          {/* Bottom Footer Corporate Stamp */}
          <Text style={styles.brandFooterStampText}>
            Aim Storm Systems © 2026 • Launch Edition
          </Text>

        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', backgroundColor: 'transparent' },
  scrollContainer: { paddingVertical: 40, paddingHorizontal: 24, alignItems: 'center' },
  innerWrapper: { width: '100%', maxWidth: 640, alignItems: 'center' },
  headerBadge: { backgroundColor: 'rgba(30, 27, 75, 0.7)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#4338ca', marginBottom: 20 },
  badgeText: { color: '#a5b4fc', fontSize: 10, fontWeight: '900', letterSpacing: 1.5 },
  logoImageLarge: { width: 320, height: 160, marginBottom: 10 },
  motionTitleContainer: { flexDirection: 'row', marginBottom: 10 },
  motionLetter: { 
    fontSize: 52, 
    fontWeight: '900', 
    color: '#ffffff', 
    letterSpacing: 2,
    ...Platform.select({
      web: { textShadow: '0 4px 10px rgba(251, 191, 36, 0.4)' },
      default: {
        textShadowColor: 'rgba(251, 191, 36, 0.4)',
        textShadowOffset: { width: 0, height: 4 },
        textShadowRadius: 10
      }
    })
  },
  goldDivider: { width: 120, height: 5, backgroundColor: '#fbbf24', marginVertical: 20, borderRadius: 2 },
  subTitle: { fontSize: 12, color: '#94a3b8', fontWeight: '800', letterSpacing: 3, marginBottom: 16 },
  taglineText: { color: '#f1f5f9', fontSize: 17, textAlign: 'center', lineHeight: 28, fontWeight: '600', marginBottom: 36, paddingHorizontal: 10 },
  actionButtonGroup: { width: '100%', gap: 14, marginBottom: 44 },
  btnPrimary: { 
    backgroundColor: '#fbbf24', 
    paddingVertical: 18, 
    borderRadius: 16, 
    alignItems: 'center',
    ...Platform.select({
      web: { boxShadow: '0 10px 20px rgba(251, 191, 36, 0.4)' },
      default: {
        shadowColor: '#fbbf24',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 8
      }
    })
  },
  btnPrimaryText: { color: '#000000', fontSize: 16, fontWeight: '900', letterSpacing: 0.5 },
  btnSecondary: { paddingVertical: 16, alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)' },
  btnSecondaryText: { color: '#f1f5f9', fontSize: 14, fontWeight: '700' },
  infoCardCard: { 
    backgroundColor: 'rgba(12, 16, 31, 0.88)', 
    width: '100%', 
    padding: 28, 
    borderRadius: 28, 
    borderWidth: 1, 
    borderColor: 'rgba(251, 191, 36, 0.3)', 
    marginBottom: 40,
    ...Platform.select({
      web: { boxShadow: '0 20px 30px rgba(0, 0, 0, 0.5)' },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.5,
        shadowRadius: 30
      }
    })
  },
  cardLabel: { fontSize: 10, fontWeight: '900', color: '#fbbf24', letterSpacing: 2, marginBottom: 12 },
  cardHeaderTitle: { fontSize: 24, fontWeight: '900', color: '#ffffff', marginBottom: 16 },
  cardParagraphText: { fontSize: 15, color: '#cbd5e1', lineHeight: 24, fontWeight: '500', marginBottom: 12 },
  timelineContainer: { marginVertical: 20 },
  timelineItem: { flexDirection: 'row', marginBottom: 16 },
  timelineYearBox: { 
    width: 60, 
    height: 30, 
    backgroundColor: 'rgba(251, 191, 36, 0.2)', 
    borderRadius: 8, 
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.4)'
  },
  timelineYearText: { color: '#fbbf24', fontSize: 12, fontWeight: '900' },
  timelineContent: { flex: 1, marginLeft: 16 },
  timelineTitle: { color: '#ffffff', fontSize: 16, fontWeight: '800', marginBottom: 2 },
  timelineDesc: { color: '#94a3b8', fontSize: 13, lineHeight: 18 },
  statsRowGrid: { flexDirection: 'row', marginTop: 12, paddingTop: 24, borderTopWidth: 1, borderTopColor: 'rgba(255, 255, 255, 0.1)', alignItems: 'center' },
  statUnit: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 28, fontWeight: '900', color: '#fbbf24' },
  statSubText: { fontSize: 10, color: '#94a3b8', fontWeight: '700', marginTop: 4, textAlign: 'center' },
  statDividerVertical: { width: 1, height: 40, backgroundColor: 'rgba(255, 255, 255, 0.1)' },
  sectionSectionTitle: { color: '#ffffff', fontSize: 22, fontWeight: '900', alignSelf: 'flex-start', marginBottom: 24, marginTop: 10 },
  featureBoxItem: { 
    backgroundColor: 'rgba(9, 13, 26, 0.85)', 
    width: '100%', 
    flexDirection: 'row', 
    padding: 22, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: 'rgba(255, 255, 255, 0.15)', 
    marginBottom: 16, 
    alignItems: 'center' 
  },
  featureEmojiIcon: { fontSize: 28, marginRight: 18 },
  featureTextWrapper: { flex: 1 },
  featureHeadline: { color: '#f8fafc', fontSize: 17, fontWeight: '800', marginBottom: 6 },
  featureDetailText: { color: '#94a3b8', fontSize: 14, lineHeight: 22, fontWeight: '500' },
  brandFooterStampText: { color: '#64748b', fontSize: 12, fontWeight: '700', marginTop: 40, marginBottom: 20 },
  downloadBtn: { 
    backgroundColor: '#fbbf24', 
    width: '100%', 
    paddingVertical: 14, 
    borderRadius: 10, 
    alignItems: 'center',
    ...Platform.select({
      web: { boxShadow: '0 4px 8px rgba(251, 191, 36, 0.3)' },
      default: {
        shadowColor: '#fbbf24',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8
      }
    })
  },
});