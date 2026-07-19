import {supabase} from './supabaseClient';

export async function login(email,password){
  return await supabase.auth.signInWithPassword({
    email,
    password
  });
}

export async function getUserRole(uid){
  try{
    const {data,error}=await supabase
      .from('profiles')
      .select('role')
      .eq('id',uid)
      .single();

    if(error) return 'customer';

    return data.role || 'customer';

  }catch(e){
    return 'customer';
  }
}

export async function logout(){
  return await supabase.auth.signOut();
}
