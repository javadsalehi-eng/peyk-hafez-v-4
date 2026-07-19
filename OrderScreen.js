import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from "react-native";
import { createClient } from '@supabase/supabase-js';

// مقادیر جایگذاری شده از اطلاعات پروژه شما
const supabaseUrl = 'https://sajakqfihhkvnuxueqiy.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNhamFrcWZpaGhrdm51eHVlcWl5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMwNDAzNTYsImV4cCI6MjA2ODU5NjM1Nn0.VbS4lZ9gM_z_1d91R8S17W7B4jX2Fv5yPzD2pT5e5f8';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function OrderScreen({ navigation }) {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");

  const handleOrder = async () => {
    if (!pickup || !destination) return Alert.alert("خطا", "لطفاً مبدا و مقصد را وارد کنید");

    const { error } = await supabase
      .from('orders')
      .insert([{ pickup_address: pickup, destination_address: destination }]);

    if (error) {
      Alert.alert("خطا در ثبت", error.message);
    } else {
      Alert.alert("موفقیت", "سفارش با موفقیت ثبت شد");
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ثبت سفارش</Text>
      <TextInput style={styles.input} placeholder="آدرس مبدا" placeholderTextColor="#aaa" value={pickup} onChangeText={setPickup} />
      <TextInput style={styles.input} placeholder="آدرس مقصد" placeholderTextColor="#aaa" value={destination} onChangeText={setDestination} />
      <TouchableOpacity style={styles.button} onPress={handleOrder}>
        <Text style={styles.buttonText}>ثبت سفارش</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121214", padding: 20, justifyContent: "center" },
  title: { fontSize: 24, color: "#FFC107", textAlign: "center", marginBottom: 20 },
  input: { backgroundColor: "#1e1e20", color: "#fff", padding: 15, borderRadius: 10, marginBottom: 15, textAlign: "right" },
  button: { backgroundColor: "#FFC107", padding: 15, borderRadius: 10, alignItems: "center" },
  buttonText: { fontSize: 18, fontWeight: "bold", color: "#000" }
});
