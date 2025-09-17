// @ts-ignore
import { serve } from "https://deno.land/std@0.171.0/http/server.ts";

serve(async (req) => {
  try {
    const { message, type = "info" } = await req.json();

    if (!message) {
      return new Response(
        JSON.stringify({ error: "Message is required" }), 
        { status: 400 }
      );
    }

    // Log the notification (in production, you might send to Slack, email, etc.)
    console.log(`CEO Notification [${type.toUpperCase()}]: ${message}`);

    return new Response(
      JSON.stringify({ 
        message: "CEO notification sent successfully",
        type,
        content: message
      }), 
      { status: 200 }
    );
  } catch (err) {
    console.error("CEO notification error:", err);
    return new Response(
      JSON.stringify({ error: "Failed to send CEO notification" }), 
      { status: 500 }
    );
  }
});
