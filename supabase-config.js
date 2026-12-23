
const SUPABASE_URL = "https://esiamcpwzszgchhnseoq.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_kc-_tcZlJvQkAVWPKdWRaA_GQO4isQd";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
