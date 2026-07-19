import React,{useEffect,useState} from 'react';
import {
 View,
 Text,
 FlatList,
 TouchableOpacity,
 StyleSheet,
 Alert
} from 'react-native';

import {supabase} from './supabaseClient';
import LogoutButton from './LogoutButton';


export default function AdminDashboard(){

const [orders,setOrders]=useState([]);
const [drivers,setDrivers]=useState([]);


useEffect(()=>{

 loadData();

 const channel=supabase
 .channel('admin-live')
 .on(
  'postgres_changes',
  {
   event:'*',
   schema:'public',
   table:'orders'
  },
  ()=>{
   loadData();
  }
 )
 .subscribe();


 return()=>{
  supabase.removeChannel(channel);
 };

},[]);



async function loadData(){

 const {data:orderData}=await supabase
 .from('orders')
 .select('*')
 .order('created_at',{ascending:false});


 setOrders(orderData || []);



 const {data:driverData}=await supabase
 .from('profiles')
 .select('*')
 .eq('role','driver');


 setDrivers(driverData || []);

}



async function assignDriver(orderId,driverId){


 const {error}=await supabase
 .from('orders')
 .update({
  driver_id:driverId,
  status:'assigned'
 })
 .eq('id',orderId);



 if(error){

  Alert.alert('خطا',error.message);
  return;

 }


 loadData();

}




function driverStatus(id){

 const busy=orders.some(
  o=>o.driver_id===id &&
  ['assigned','accepted','in_progress'].includes(o.status)
 );


 return busy?'مشغول':'آزاد';

}




return(

<View style={styles.container}>


<View style={styles.header}>
<Text style={styles.title}>
پنل مدیریت
</Text>

<LogoutButton/>

</View>



<Text style={styles.section}>
سفارش‌ها
</Text>


<FlatList

data={orders}

keyExtractor={i=>i.id}

renderItem={({item})=>(

<View style={styles.card}>


<Text style={styles.bold}>
مقصد: {item.destination}
</Text>


<Text>
وضعیت: {item.status}
</Text>



{item.status==='pending' &&

<>

<Text style={styles.choose}>
انتخاب راننده:
</Text>


{drivers
.filter(d=>driverStatus(d.id)==='آزاد')
.map(d=>(

<TouchableOpacity

key={d.id}

style={styles.driverButton}

onPress={()=>assignDriver(item.id,d.id)}

>

<Text style={styles.white}>
اختصاص به راننده
</Text>

</TouchableOpacity>

))}

</>

}



</View>

)}

/>




<Text style={styles.section}>
راننده‌ها
</Text>



<FlatList

data={drivers}

keyExtractor={i=>i.id}

renderItem={({item})=>(

<View style={styles.driverCard}>

<Text>
راننده
</Text>

<Text>
وضعیت:
{' '}
{driverStatus(item.id)}
</Text>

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

section:{
fontSize:20,
fontWeight:'bold',
marginVertical:15
},

card:{
backgroundColor:'#fff',
padding:15,
borderRadius:15,
marginBottom:12
},

driverCard:{
backgroundColor:'#fff',
padding:12,
borderRadius:12,
marginBottom:8
},

bold:{
fontWeight:'bold'
},

choose:{
marginTop:10
},

driverButton:{
backgroundColor:'#0066ff',
padding:10,
borderRadius:10,
marginTop:8
},

white:{
color:'#fff',
textAlign:'center'
}

});
