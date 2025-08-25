// @ts-ignore
import { serve } from "https://deno.land/std@0.171.0/http/server.ts";
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabaseUrl = Deno.env.VITE_SUPABASE_URL
const supabaseAnonKey = Deno.env.VITE_SUPABASE_ANON

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

serve(async (req) => {
  try {
    const { user_id } = await req.json();

    if (!user_id) {
      return new Response(JSON.stringify({ error: "user_id missing" }), { status: 400 });
    }

    // Fetch the new user profile
    const { data: profile, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user_id)
      .single();

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }

    // Send email via Supabase Mailer or other provider
    const { error: mailError } = await supabase.functions.invoke("send-email", {
      body: {
        to: "will.p.schlach@gmail.com",
        subject: "New user requires approval",
        text: `A new user signed up:
        
Name: ${profile.full_name}
Email: ${profile.email}
Tier: ${profile.tier}

Please review and approve their account.`
      }
    });

    if (mailError) {
      return new Response(JSON.stringify({ error: mailError.message }), { status: 500 });
    }

    return new Response(JSON.stringify({ message: "CEO notified successfully" }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Internal server error" }), { status: 500 });
  }
});