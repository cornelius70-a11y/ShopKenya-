
const SUPABASE_URL =
  "https://ensoktwnuwdfdfrzmnjg.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_gQ30I_barcPeTLKxQkA9Dw_Bnc4rlGt";

const shopSupabase = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

console.log("ShopKenya Supabase connection initialized!");
