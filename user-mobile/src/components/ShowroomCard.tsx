import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
interface ShopProps { name: string; owner: string; address: string; phone: string; tag: string; }
export const ShowroomCard: React.FC<ShopProps> = ({ name, owner, address, phone, tag }) => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.name}>{name}</Text>
        <View style={styles.badge}><Text style={styles.badgeText}>{tag}</Text></View>
      </View>
      <Text style={styles.owner}>Managing Director: {owner}</Text>
      <Text style={styles.address}>{address}</Text>
      <Text style={styles.phone}>📞 Connection Line: {phone}</Text>
    </View>
  );
};
const styles = StyleSheet.create({
  card: { backgroundColor: '#0b0f19', borderRadius: 24, padding: 20, borderWidth: 1, borderColor: '#1e293b', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 16, fontWeight: '800', color: '#ffffff' },
  badge: { backgroundColor: '#2f2214', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, borderWidth: 1, borderColor: '#78350f' },
  badgeText: { fontSize: 9, fontWeight: '800', color: '#fbbf24' },
  owner: { fontSize: 12, color: '#94a3b8', fontWeight: '500', marginTop: 4 },
  address: { fontSize: 13, color: '#6b7280', marginTop: 10, lineHeight: 18, fontWeight: '500' },
  phone: { fontSize: 12, fontWeight: '700', color: '#d97706', marginTop: 14 }
});
