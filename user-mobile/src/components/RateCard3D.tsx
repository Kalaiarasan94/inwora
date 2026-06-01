import React from 'react';
import { StyleSheet, Text, View, Dimensions } from 'react-native';
const { width } = Dimensions.get('window');
interface RateCardProps { title: string; subtitle: string; rate: number; isPremium?: boolean; }
export const RateCard3D: React.FC<RateCardProps> = ({ title, subtitle, rate, isPremium = false }) => {
  return (
    <View style={[styles.card, isPremium ? styles.goldCard : styles.darkCard]}>
      <Text style={[styles.label, isPremium ? styles.goldLabel : styles.darkLabel]}>{subtitle}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.price, isPremium ? styles.goldPrice : styles.darkPrice]}>₹{rate.toLocaleString('en-IN')}<Text style={styles.unit}>/g</Text></Text>
      <View style={[styles.divider, isPremium ? styles.goldDivider : styles.darkDivider]} />
      <Text style={[styles.badge, isPremium ? styles.goldBadge : styles.darkBadge]}>✓ LIVE MARKET INDEX</Text>
    </View>
  );
};
const styles = StyleSheet.create({
  card: { width: (width - 52) / 2, borderRadius: 24, padding: 20, elevation: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 6 },
  goldCard: { backgroundColor: '#78350f', borderLeftWidth: 1, borderLeftColor: '#f59e0b', borderTopWidth: 1, borderTopColor: '#f59e0b' },
  darkCard: { backgroundColor: '#0f172a', borderWidth: 1, borderColor: '#1e293b' },
  label: { fontSize: 9, fontWeight: '800', letterSpacing: 1 }, goldLabel: { color: '#fef3c7' }, darkLabel: { color: '#94a3b8' },
  title: { fontSize: 18, fontWeight: '900', color: '#ffffff', marginTop: 2 },
  price: { fontSize: 24, fontWeight: '900', marginTop: 14 }, goldPrice: { color: '#fef3c7' }, darkPrice: { color: '#f1f5f9' },
  unit: { fontSize: 12, fontWeight: '500', color: '#94a3b8' }, divider: { height: 1, marginVertical: 12 }, goldDivider: { backgroundColor: '#b45309' }, darkDivider: { backgroundColor: '#334155' },
  badge: { fontSize: 9, fontWeight: '700' }, goldBadge: { color: '#fcd34d' }, darkBadge: { color: '#94a3b8' }
});
