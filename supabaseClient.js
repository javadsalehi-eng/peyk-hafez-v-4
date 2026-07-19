import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://rczscossftongexqvloh.supabase.co';
const supabaseAnonKey = 'sb_publishable_cwxqDz3YMwedtD9jOX86HQ_AvjDvaFg';
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
