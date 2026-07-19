import React from 'react'; import { View, ActivityIndicator, StyleSheet } from 'react-native';
export default function LoadingScreen() { return (<View style={styles.container}><ActivityIndicator size="large" color="#FFC107" /></View>); }
const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#121214', justifyContent: 'center' } });
