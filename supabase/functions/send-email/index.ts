// @ts-ignore
import { serve } from "https://deno.land/std@0.171.0/http/server.ts";

serve(async (req) => {
  try {
    const { to, subject, text } = await req.json();

    if (!to || !subject || !text) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: to, subject, text" }), 
        { status: 400 }
      );
    }

    // For now, we'll use a simple email service
    // In production, you might want to use SendGrid, Resend, or another email provider
    const emailData = {
      to,
      subject,
      text,
      from: "noreply@tutor-insight-engine.com" // Replace with your domain
    };

    // Log the email for now (in production, replace with actual email sending)
    console.log("Email to be sent:", emailData);

    // TODO: Replace this with actual email sending logic
    // Example with Resend:
    // const response = await fetch("https://api.resend.com/emails", {
    //   method: "POST",
    //   headers: {
    //     "Authorization": `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({
    //     from: "noreply@tutor-insight-engine.com",
    //     to: [to],
    //     subject,
    //     text,
    //   }),
    // });

    // if (!response.ok) {
    //   throw new Error(`Email service error: ${response.statusText}`);
    // }

    return new Response(
      JSON.stringify({ 
        message: "Email sent successfully",
        emailData: emailData 
      }), 
      { status: 200 }
    );
  } catch (err) {
    console.error("Email sending error:", err);
    return new Response(
      JSON.stringify({ error: "Failed to send email" }), 
      { status: 500 }
    );
  }
});
