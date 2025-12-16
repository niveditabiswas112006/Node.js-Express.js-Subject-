const {createClient}=require('@supabase/supabase-js');

const supabaseURL='https://lbzqevlbrmjptklxhrhs.supabase.co'

const supabaseAnonKey='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxienFldmxicm1qcHRrbHhocmhzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxNDM5MTIsImV4cCI6MjA3NzcxOTkxMn0.Cg_EA4lGVfV20WXoJhomNGSLX3GoO4nU9_PQl4UERy8'

const supabase=createClient(supabaseURL,supabaseAnonKey);

module.exports=supabase;