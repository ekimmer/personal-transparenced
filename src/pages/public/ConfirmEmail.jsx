// ConfirmEmail.jsx or ConfirmEmail.tsx
import { useState, useEffect } from "react";
import { supabase } from '../../supabase/client'

export default function ConfirmEmail() {
  const [confirmed, setConfirmed] = useState(null);
  const [email, setEmail] = useState(null);
  const [used, setUsed] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const confirmUser = async () => {
      const hashParams = new URLSearchParams(window.location.hash.substring(1))
      const accessToken = hashParams.get("access_token");
      const refreshToken = hashParams.get("refresh_token");

      const paramerror = hashParams.get("error");
      const paramerrorCode = hashParams.get("error_code");
      const paramerrorDescription = hashParams.get("error_description");

      if (paramerror || paramerrorCode || paramerrorDescription) {
        setUsed(true)
      }

      if (!accessToken) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken
      });
      if (error) {
        console.error("Error setting session:", error);
        return;
      }

      // Now the user is logged in
      const user = data.user;
      console.log("User confirmed:", user);

      // Profile should already exist from database trigger, no need to upsert
      // Notify CEO about new user signup
      try {
        await fetch("/functions/v1/notify-ceo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user_id: user.id })
        });
      } catch (error) {
        console.error("Failed to notify CEO:", error);
        // Don't fail the email confirmation if CEO notification fails
      }

      setEmail(user.email)
      setConfirmed(true);
      setLoading(false);
    };

    confirmUser();
  }, []);

  if(loading) return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-br from-teal-700 to-indigo-800 px-4 pt-64 select-none">
        <div className="bg-white bg-opacity-90 rounded-xl shadow-xl p-8 w-full max-w-md text-center">
            <h2 className="text-2xl font-bold text-orange-400">
                Loading...
            </h2>
        </div>
    </div>
  );

  if(!confirmed || used) return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-br from-teal-700 to-indigo-800 px-4 pt-64 select-none">
        <div className="bg-white bg-opacity-90 rounded-xl shadow-xl p-8 w-full max-w-md text-center">
            <h2 className="text-2xl font-bold text-orange-400">
                Error
            </h2>
            <h3 className="text-xl font-bold text-orange-400 pt-6">
                {used ? "Email Confirmation Expired" : "No Confirmation Email Found"}
            </h3>
        </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-br from-teal-700 to-indigo-800 px-4 pt-64 select-none">
        <div className="bg-white bg-opacity-90 rounded-xl shadow-xl p-8 w-full max-w-xl text-center">
            <h2 className="text-2xl font-bold text-orange-400">
                Email {email} Confirmed!
            </h2>
            <h3 className="text-xl font-bold text-orange-400 pt-8">
                You will be notified when your account is approved.
            </h3>
        </div>
    </div>
  );
}
