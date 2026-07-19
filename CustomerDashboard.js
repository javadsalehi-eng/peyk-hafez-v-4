import React,{useEffect,useState} from 'react';
import {
 View,
 Text,
 TextInput,
 TouchableOpacity,
 StyleSheet
} from 'react-native';

import MapView, {Marker} from 'react-native-maps';

import {supabase} from './supabaseClient';
import LogoutButton from './LogoutButton';


export default function CustomerDashboard(){

const [destination,setDestination]=useState('');
const [order,setOrder]=useState(null);
const [driverLocation,setDriverLocation]=useState(null);



useEffect(()=>{

loadOrder();

const timer=setInterval(loadOrder,10000);

return()=>clearInterval(timer);

},[]);



async function loadOrder(){

const {data:{user}}=
await supabase.auth.getUser();


const {data}=await supabase
.from('orders')
.select('*')
.eq('customer_id',user.id)
.order('created_at',{ascending:false})
.limit(1)
.single();


if(data){

setOrder(data);


if(data.driver_id){

const {data:loc}=await supabase
.from('driver_locations')
.select('*')
.eq('driver_id',data.driver_id)
.single();


if(loc){

setDriverLocation({
latitude:loc.latitude,
longitude:loc.longitude
});

}

}

}


}



async function submitOrder(){

const {data:{user}}=
await supabase.auth.getUser();


await supabase
.from('orders')
.insert([{
customer_id:user.id,
destination,
status:'pending'
}]);


setDestination('');

loadOrder();

}



return(

<View style={styles.container}>


<LogoutButton/>


<Text style={styles.title}>
ثبت و پیگیری سفارش
</Text>


<TextInput
placeholder="آدرس مقصد"
value={destination}
onChangeText={setDestination}
style={styles.input}
/>


<TouchableOpacity
style={styles.button}
onPress={submitOrder}
>

<Text style={styles.white}>
ثبت سفارش
</Text>

</TouchableOpacity>



{order &&

<View style={styles.card}>

<Text>
وضعیت سفارش: {order.status}
</Text>

<Text>
مقصد: {order.destination}
</Text>

</View>

}



<MapView

style={styles.map}

initialRegion={{
latitude:35.6892,
longitude:51.3890,
latitudeDelta:0.05,
longitudeDelta:0.05
}}

>

{driverLocation &&

<Marker

coordinate={driverLocation}

title="راننده"

/>

}


</MapView>



</View>

);

}



const styles=StyleSheet.create({

container:{
flex:1,
padding:15
},

title:{
fontSize:22,
fontWeight:'bold'
},

input:{
borderWidth:1,
padding:12,
marginVertical:10,
borderRadius:10
},

button:{
backgroundColor:'#0066ff',
padding:12,
borderRadius:10
},

white:{
color:'#fff',
textAlign:'center'
},

card:{
padding:15,
marginVertical:15,
backgroundColor:'#eee',
borderRadius:15
},

map:{
flex:1,
marginTop:10,
borderRadius:15
}

});
