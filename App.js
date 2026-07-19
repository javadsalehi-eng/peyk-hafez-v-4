import React, {useState, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {supabase} from './supabaseClient';
import {getUserRole} from './AuthService';

import AuthScreen from './AuthScreen';
import CustomerDashboard from './CustomerDashboard';
import AdminDashboard from './AdminDashboard';
import DriverDashboard from './DriverDashboard';

const Stack = createStackNavigator();

export default function App(){

  const [session,setSession] = useState(null);
  const [role,setRole] = useState(null);

  async function loadRole(currentSession){
    if(!currentSession){
      setRole(null);
      return;
    }

    const userRole = await getUserRole(currentSession.user.id);
    setRole(userRole);
  }

  useEffect(()=>{

    supabase.auth.getSession().then(({data:{session}})=>{
      setSession(session);
      loadRole(session);
    });

    const {data:{subscription}} =
      supabase.auth.onAuthStateChange((_event,session)=>{
        setSession(session);
        loadRole(session);
      });

    return ()=>subscription.unsubscribe();

  },[]);





  return(
    <NavigationContainer>
      <Stack.Navigator>

        {!session ? (
          <Stack.Screen 
            name="Auth"
            component={AuthScreen}
            options={{headerShown:false}}
          />
        ) : role === 'admin' ? (
          <Stack.Screen name="AdminDashboard" component={AdminDashboard}/>
        ) : role === 'driver' ? (
          <Stack.Screen name="DriverDashboard" component={DriverDashboard}/>
        ) : (
          <Stack.Screen name="CustomerDashboard" component={CustomerDashboard}/>
        )}

      </Stack.Navigator>
    </NavigationContainer>
  );
}
