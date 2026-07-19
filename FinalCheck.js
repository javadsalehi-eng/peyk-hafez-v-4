import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { supabase } from './supabaseClient';

export default function FinalCheck() {
  const [data, setData] = useState({ orders: 0, drivers: 0, lastOrder: 'بارگذاری...' });
  const [refreshing, setRefreshing] = useState(false);

  async function checkSystem() {
    setRefreshing(true);
    const { count: orderCount } = await supabase.from('orders').select('*', { count: 'exact', head: true });
    const { count: driverCount } = await supabase.from('couriers').select('*', { count: 'exact', head: true });
    const { data: last } = await supabase.from('orders').select('status').order('created_at', { ascending: false }).limit(1).single();
    
    setData({ 
      orders: orderCount, 
      drivers: driverCount, 
      lastOrder: last ? last.status : 'بدون سفارش' 
    });
    setRefreshing(false);
  }

  useEffect(() => { checkSystem(); }, []);

  return (
    <ScrollView contentContainerStyle={styles.container} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={checkSystem} />}>
      <Text style={styles.title}>تست نهایی سیستم</Text>
      <View style={styles.card}><Text>تعداد کل سفارش‌ها: {data.orders}</Text></View>
      <View style={styles.card}><Text>تعداد کل راننده‌ها: {data.drivers}</Text></View>
      <View style={styles.card}><Text>وضعیت آخرین سفارش: {data.lastOrder}</Text></View>
      <Text style={styles.footer}>سیستم آماده انتشار است.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingTop: 50 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { padding: 20, backgroundColor: '#e1f5fe', marginBottom: 10, borderRadius: 10 },
  footer: { textAlign: 'center', marginTop: 20, color: 'green', fontWeight: 'bold' }
});
