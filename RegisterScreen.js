import React,{useState} from 'react';
import {View,Text,TextInput,TouchableOpacity,StyleSheet,Alert} from 'react-native';
import {supabase} from './supabaseClient';

export default function RegisterScreen({navigation}){

const [email,setEmail]=useState('');
const [password,setPassword]=useState('');
const [role,setRole]=useState('customer');

const handleRegister=async()=>{

const {data,error}=await supabase.auth.signUp({
email,
password
});

if(error){
Alert.alert('خطا',error.message);
return;
}

await supabase.from('profiles').insert({
id:data.user.id,
email,
role
});

Alert.alert('موفقیت','ثبت نام انجام شد');
navigation.replace('Login');

};

return(
<View style={styles.container}>

<Text style={styles.title}>ثبت نام پیک حافظ</Text>

<TextInput
style={styles.input}
placeholder="ایمیل"
value={email}
onChangeText={setEmail}
/>

<TextInput
style={styles.input}
placeholder="رمز عبور"
secureTextEntry
value={password}
onChangeText={setPassword}
/>

<TouchableOpacity onPress={()=>setRole('customer')}>
<Text>مشتری</Text>
</TouchableOpacity>

<TouchableOpacity onPress={()=>setRole('driver')}>
<Text>راننده</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.button} onPress={handleRegister}>
<Text>ثبت نام</Text>
</TouchableOpacity>

</View>
);
}

const styles=StyleSheet.create({
container:{flex:1,justifyContent:'center',padding:20},
title:{fontSize:24,textAlign:'center'},
input:{borderWidth:1,padding:12,margin:10},
button:{backgroundColor:'#FFC107',padding:15,alignItems:'center'}
});
