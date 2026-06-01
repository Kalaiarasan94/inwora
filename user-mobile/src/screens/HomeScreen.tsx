import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { API_ENDPOINTS } from '../config/api';
import { RateCard3D } from '../components/RateCard3D';
import { InputField } from '../components/InputField';
import { ShowroomCard } from '../components/ShowroomCard';

export default function HomeScreen() {
  const [rates, setRates] = useState({ gold_22k: 5850, gold_18k: 4785, silver: 92, rate_date: 'LIVE NOW' });
  const [shops, setShops] = useState([]);
  const [weight, setWeight] = useState('');
  const [purity, setPurity] = useState<'22k' | '18k'>('22k');
  const [makingCharges, setMakingCharges] = useState('12');
  const [totalPrice, setTotalPrice] = useState<number | null>(null);

  useEffect(() => {
    fetch(API_ENDPOINTS.RATES)
      .then(res => res.json())
      .then(data => { if (data && data.length > 0) setRates(data[0]); })
      .catch(() => console.log("Using local backup simulation."));
    fetch(API_ENDPOINTS.SHOPS)
      .then(res => res.json())
      .then(data => setShops(data.filter((s: any) => s.is_active === 1)))
      .catch(() => console.log("Using local backup register."));
  }, []);

  const calculateInvoice = () => {
    const numWeight = parseFloat(weight);
    const numCharges = parseFloat(makingCharges);
    if (isNaN(numWeight) || numWeight <= 0) return;
    const ratePerGram = purity === '22k' ? rates.gold_22k : rates.gold_18k;
    const baseCost = numWeight * ratePerGram;
    const makingCost = baseCost * (numCharges / 100);
    const beforeTax = baseCost + makingCost;
    setTotalPrice(Math.round(beforeTax + (beforeTax * 0.03)));
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>Live Market Metrics</Text>
      <View style={styles.card3DContainer}>
        <RateCard3D title="22 KARAT" subtitle="FINE GOLD 916" rate={rates.gold_22k} isPremium={true} />
        <RateCard3D title="18 KARAT" subtitle="STANDARD GOLD 750" rate={rates.gold_18k} />
      </View>
      <View style={styles.interactivePanel}>
        <Text style={styles.panelHeading}>Valuation Computing Engine</Text>
        <InputField label="Gross Article Weight (Grams)" placeholder="0.000" value={weight} onChangeText={setWeight} />
        <Text style={styles.inlineLabel}>Target Purity Grade</Text>
        <View style={styles.tabSelectorRow}>
          <TouchableOpacity style={[styles.tabButton, purity === '22k' && styles.tabButtonActive]} onPress={() => setPurity('22k')}>
            <Text style={[styles.tabButtonText, purity === '22k' && styles.tabTextActive]}>22K Bullion</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tabButton, purity === '18k' && styles.tabButtonActive]} onPress={() => setPurity('18k')}>
            <Text style={[styles.tabButtonText, purity === '18k' && styles.tabTextActive]}>18K Ornament</Text>
          </TouchableOpacity>
        </View>
        <InputField label="Estimated Waste / Making Fees (%)" placeholder="e.g. 12" value={makingCharges} onChangeText={setMakingCharges} />
        <TouchableOpacity style={styles.actionButton} onPress={calculateInvoice}>
          <Text style={styles.actionButtonText}>Generate Valuation Matrix</Text>
        </TouchableOpacity>
        {totalPrice !== null && (
          <View style={styles.luxuryInvoiceBox}>
            <Text style={styles.invoiceMetaTitle}>COMPUTED CHECKOUT TOTAL</Text>
            <Text style={styles.invoiceGrandTotal}>₹{totalPrice.toLocaleString('en-IN')}</Text>
          </View>
        )}
      </View>
      <Text style={styles.sectionTitle}>Verified Partner Outlets</Text>
      {shops.length > 0 ? (
        shops.map((shop: any) => (
          <ShowroomCard key={shop.id} name={shop.shop_name} owner={shop.owner_name} address={shop.address} phone={shop.phone} tag="LICENSED" />
        ))
      ) : (
        <ShowroomCard name="Meenakshi Diamond Showroom" owner="Rajesh Kumar" address="No. 42, Cathedral Business Axis, Salem, Tamil Nadu, India" phone="+91 98765 43210" tag="PARTNER" />
      )}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  scrollContainer: { padding: 20 }, sectionTitle: { fontSize: 16, fontWeight: '900', color: '#ffffff', marginTop: 24, marginBottom: 12 },
  card3DContainer: { flexDirection: 'row', justifyContent: 'space-between' }, interactivePanel: { backgroundColor: '#0b0f19', borderRadius: 28, padding: 24, marginTop: 24, borderWidth: 1, borderColor: '#1e293b' },
  panelHeading: { fontSize: 18, fontWeight: '900', color: '#ffffff' }, inlineLabel: { fontSize: 10, fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1, marginTop: 20, marginBottom: 8 },
  tabSelectorRow: { flexDirection: 'row', backgroundColor: '#070a13', padding: 4, borderRadius: 16, borderColor: '#1e293b', borderWidth: 1 }, tabButton: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 12 },
  tabButtonActive: { backgroundColor: '#1e293b' }, tabButtonText: { fontSize: 13, fontWeight: '700', color: '#4b5563' }, tabTextActive: { color: '#ffffff' },
  actionButton: { backgroundColor: '#d97706', paddingVertical: 16, borderRadius: 16, alignItems: 'center', marginTop: 24 }, actionButtonText: { color: '#ffffff', fontSize: 15, fontWeight: '800' },
  luxuryInvoiceBox: { backgroundColor: '#1e1b4b', borderRadius: 20, padding: 20, marginTop: 20, borderWidth: 1, borderColor: '#312e81', alignItems: 'center' }, invoiceMetaTitle: { fontSize: 10, fontWeight: '800', color: '#c084fc', letterSpacing: 1 }, invoiceGrandTotal: { fontSize: 36, fontWeight: '900', color: '#e9d5ff', marginTop: 4 }
});
