import React from 'react';
import { Button, Alert } from 'react-native';
import { supabase } from './supabaseClient';

export default function LogoutButton() {
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) Alert.alert('خطا', error.message);
  };

  return <Button title="خروج از حساب" onPress={handleLogout} color="red" />;
}
