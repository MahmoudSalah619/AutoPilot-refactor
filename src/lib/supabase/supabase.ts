import { cookies } from "next/headers"; // if server component
import { createClient } from "@/lib/supabase/server";
const cookieStore = cookies();
const supabase = createClient(cookieStore);

export default supabase;
