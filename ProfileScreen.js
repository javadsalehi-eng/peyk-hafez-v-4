import React,{useEffect,useState} from 'react';
import {View,Text,StyleSheet,TouchableOpacity} from 'react-native';
import {supabase} from './supabaseClient';

export default function ProfileScreen({navigation}){

  const [email,setEmail]=useState('');

  useEffect(()=>{
    loadUser();
  },[]);

  async function loadUser(){
    const {data:{user}}=await supabase.auth.getUser();
    setEmail(user?.email || '');
  }

  async function logout(){
    await supabase.auth.signOut();
    navigation.replace('Login');
  }

  return(
    <View style={styles.container}>
      <Text style={styles.title}>حساب کاربری</Text>
      <Text style={styles.text}>ایمیل: {email}</Text>

      <TouchableOpacity style={styles.btn} onPress={logout}>
        <Text style={styles.btnText}>خروج از حساب</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles=StyleSheet.create({
container:{flex:1,backgroundColor:'#121214',justifyContent:'center',alignItems:'center',padding:20},
title:{color:'#FFC107',fontSize:24,fontWeight:'bold',marginBottom:20},
text:{color:'#fff',fontSize:16,marginBottom:30},
btn:{backgroundColor:'#FF5252',padding:15,borderRadius:10,width:'100%',alignItems:'center'},
btnText:{color:'#fff',fontWeight:'bold'}
});
