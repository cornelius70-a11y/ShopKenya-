
const SUPABASE_URL =
  "https://ensoktwnuwdfdfrzmnjg.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "YOUR_PUBLISHABLE_KEY";

const shopSupabase = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

console.log("ShopKenya Supabase connection initialized!");
