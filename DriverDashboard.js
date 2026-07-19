import React,{useEffect,useState} from 'react';
import {
 View,
 Text,
 FlatList,
 TouchableOpacity,
 StyleSheet
} from 'react-native';

import {supabase} from './supabaseClient';
import * as Location from 'expo-location';
import LogoutButton from './LogoutButton';


export default function DriverDashboard(){

const [orders,setOrders]=useState([]);
const [userId,setUserId]=useState(null);


useEffect(()=>{

init();

},[]);


useEffect(()=>{

if(!userId) return;

let timer=setInterval(()=>{

sendLocation();

},10000);

return()=>clearInterval(timer);

},[userId]);



async function init(){

const {data:{user}}=
await supabase.auth.getUser();

if(user){

setUserId(user.id);

loadOrders(user.id);

}


}





async function sendLocation(){

const {status}=await Location.requestForegroundPermissionsAsync();

if(status!=='granted') return;


const loc=await Location.getCurrentPositionAsync({});


await supabase
.from('driver_locations')
.upsert({
 driver_id:userId,
 latitude:loc.coords.latitude,
 longitude:loc.coords.longitude,
 updated_at:new Date()
});


}


async function loadOrders(id){


const {data}=await supabase
.from('orders')
.select('*')
.eq('driver_id',id)
.order('created_at',{ascending:false});


setOrders(data || []);

}



async function updateStatus(id,status){

await supabase
.from('orders')
.update({status})
.eq('id',id);


loadOrders(userId);

}




return(

<View style={styles.container}>


<View style={styles.header}>

<Text style={styles.title}>
پنل راننده
</Text>

<LogoutButton/>

</View>



<FlatList

data={orders}

keyExtractor={item=>item.id}

renderItem={({item})=>(


<View style={styles.card}>


<Text style={styles.destination}>
مقصد: {item.destination}
</Text>


<Text>
وضعیت: {item.status}
</Text>



{item.status==='assigned' &&

<TouchableOpacity
style={styles.button}
onPress={()=>updateStatus(item.id,'accepted')}
>

<Text style={styles.white}>
قبول سفارش
</Text>

</TouchableOpacity>

}



{item.status==='accepted' &&

<TouchableOpacity
style={styles.button}
onPress={()=>updateStatus(item.id,'in_progress')}
>

<Text style={styles.white}>
شروع حرکت
</Text>

</TouchableOpacity>

}



{item.status==='in_progress' &&

<TouchableOpacity
style={styles.button}
onPress={()=>updateStatus(item.id,'delivered')}
>

<Text style={styles.white}>
تحویل سفارش
</Text>

</TouchableOpacity>

}



</View>


)}

/>



</View>

);

}



const styles=StyleSheet.create({

container:{
flex:1,
padding:20,
backgroundColor:'#f5f5f5'
},

header:{
flexDirection:'row',
justifyContent:'space-between',
alignItems:'center'
},

title:{
fontSize:25,
fontWeight:'bold'
},

card:{
backgroundColor:'#fff',
padding:15,
borderRadius:15,
marginBottom:12
},

destination:{
fontSize:17,
fontWeight:'bold'
},

button:{
backgroundColor:'#0066ff',
padding:12,
borderRadius:10,
marginTop:12
},

white:{
color:'#fff',
textAlign:'center'
}

});
