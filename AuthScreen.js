import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet, Text } from 'react-native';
import { supabase } from './supabaseClient';

export default function AuthScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleAuth(type) {
    const { error } = type === 'login' 
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });

    if (error) Alert.alert('خطا', error.message);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>پیک حافظ</Text>
      <TextInput placeholder="ایمیل" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />
      <TextInput placeholder="رمز عبور" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
      <Button title="ورود" onPress={() => handleAuth('login')} />
      <View style={{height: 10}} />
      <Button title="ثبت‌نام" onPress={() => handleAuth('signup')} color="green" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 30, fontWeight: 'bold', textAlign: 'center', marginBottom: 30 },
  input: { borderWidth: 1, padding: 10, marginBottom: 15, borderRadius: 5 }
});
