import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet, Alert} from 'react-native';
import {supabase} from './supabaseClient';

export default function LoginScreen(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  const handleLogin=async()=>{
    const {error}=await supabase.auth.signInWithPassword({
      email,
      password
    });

    if(error){
      Alert.alert('خطا','اطلاعات ورود صحیح نیست');
    }
  };

  return(
    <View style={styles.container}>
      <Text style={styles.title}>پیک حافظ - ورود</Text>

      <TextInput
        style={styles.input}
        placeholder="ایمیل"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="رمز عبور"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text>ورود</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles=StyleSheet.create({
container:{flex:1,justifyContent:'center',padding:20},
title:{fontSize:24,textAlign:'center',marginBottom:20},
input:{borderWidth:1,padding:12,marginBottom:15},
button:{padding:15,backgroundColor:'#FFC107',alignItems:'center'}
});
