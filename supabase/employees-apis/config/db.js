const {createClient} =require('@supabase/supabase-js');
require('dotenv').config();

const supabaseAnonKey=process.env.SUPABASE_ANON_KEY;
const supabaseURL=process.env.SUPABASE_URL;

const supabase=createClient(supabaseURL, supabaseAnonKey);

module.exports=supabase;