import {supabase} from './supabaseClient';

export async function createOrder(title,userId){
  try{
    const {error}=await supabase
      .from('orders')
      .insert({
        customer_id:userId,
        status:'pending',
        admin_note:title
      });

    return !error;

  }catch(e){
    return false;
  }
}
