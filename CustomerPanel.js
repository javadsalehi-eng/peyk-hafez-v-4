import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function CustomerPanel({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>پنل مشتری</Text>
      <Text style={styles.name}>جوادی</Text>
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.navigate("OrderScreen")}
      >
        <Text style={styles.buttonText}>ثبت سفارش</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>خروج</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121214", padding: 20, justifyContent: "center" },
  title: { fontSize: 24, color: "#FFC107", textAlign: "center", marginBottom: 10 },
  name: { fontSize: 20, color: "#fff", textAlign: "center", marginBottom: 30 },
  button: { backgroundColor: "#FFC107", padding: 15, borderRadius: 10, alignItems: "center", marginBottom: 20 },
  buttonText: { fontSize: 18, fontWeight: "bold", color: "#000" },
  logoutButton: { backgroundColor: "#d32f2f", padding: 15, borderRadius: 10, alignItems: "center" },
  logoutText: { color: "#fff", fontWeight: "bold" }
});
