// import create client and 
import { createClient } from "@supabase/supabase-js";
// pass the url and key to create client (we use import.meta.env to access the environment variables & the variable must have VITE_ prefix to be accessed in the code)
export const supabase = createClient(import.meta.env.VITE_supabase_url, import.meta.env.VITE_supabase_key)
