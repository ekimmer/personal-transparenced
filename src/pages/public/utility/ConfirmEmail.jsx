// ConfirmEmail.jsx
import { useState, useEffect } from "react";
import { supabase } from '../../../supabase/client'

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
        setLoading(false);
        return;
      }

      if (!accessToken) {
        setLoading(false);
        return;
      }

      // Add a small delay to ensure the page is fully loaded
      await new Promise(resolve => setTimeout(resolve, 500));

      // Retry logic for session establishment
      let retryCount = 0;
      const maxRetries = 3;
      let sessionEstablished = false;

      while (retryCount < maxRetries && !sessionEstablished) {
        try {
          const { data, error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken
          });
          
          if (error) {
            console.error(`Error setting session (attempt ${retryCount + 1}):`, error);
            retryCount++;
            if (retryCount < maxRetries) {
              await new Promise(resolve => setTimeout(resolve, 1000));
              continue;
            } else {
              setUsed(true);
              setLoading(false);
              return;
            }
          }

          // Now the user is logged in
          const user = data.user;
          console.log("User confirmed:", user);

          // Wait a bit more to ensure the session is fully established
          await new Promise(resolve => setTimeout(resolve, 1000));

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
          sessionEstablished = true;
        } catch (err) {
          console.error(`Confirmation error (attempt ${retryCount + 1}):`, err);
          retryCount++;
          if (retryCount < maxRetries) {
            await new Promise(resolve => setTimeout(resolve, 1000));
          } else {
            setUsed(true);
            setLoading(false);
          }
        }
      }
    };

    confirmUser();
  }, []);

  if(loading) return (
    <div className="font-sans min-h-screen select-none">
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden" 
           style={{ background: 'var(--theme-hero-background)' }}>
        
        <div className="relative z-10 w-full max-w-lg px-6">
          <div className="p-10 text-center rounded-xl shadow-xl" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: 'var(--theme-section-background)' }}>
              <svg className="w-10 h-10 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--theme-primary)' }}>
              Verifying Email...
            </h2>
            <p className="text-lg" style={{ color: 'var(--theme-text-dark)' }}>
              Please wait while we confirm your email address.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  if(!confirmed || used) return (
    <div className="font-sans min-h-screen select-none">
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden" 
           style={{ background: 'var(--theme-hero-background)' }}>
        
        <div className="relative z-10 w-full max-w-lg px-6">
          <div className="p-10 text-center rounded-xl shadow-xl" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--theme-primary)' }}>
              Email Confirmation Error
            </h2>
            <h3 className="text-xl font-semibold mb-6" style={{ color: 'var(--theme-primary)' }}>
              {used ? "Email Confirmation Expired" : "No Confirmation Email Found"}
            </h3>
            <p className="text-lg" style={{ color: 'var(--theme-text-dark)' }}>
              Please try signing up again or contact support if the problem persists.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="font-sans min-h-screen select-none">
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden" 
           style={{ background: 'var(--theme-hero-background)' }}>
        
        <div className="relative z-10 w-full max-w-2xl px-6">
          <div className="p-10 text-center rounded-xl shadow-xl" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
          <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8" style={{ backgroundColor: 'var(--theme-section-background)' }}>
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h2 className="text-4xl font-bold mb-6" style={{ color: 'var(--theme-primary)' }}>
            Email Confirmed! 🎉
          </h2>
          
          <div className="rounded-xl p-6 mb-8" style={{ backgroundColor: 'var(--theme-section-background)', border: '1px solid var(--theme-border)' }}>
            <p className="text-lg mb-2" style={{ color: 'var(--theme-text-dark)' }}>
              <strong style={{ color: 'var(--theme-primary)' }}>{email}</strong> has been successfully verified!
            </p>
            <p style={{ color: 'var(--theme-text-dark)' }}>
              You will be notified when your account is approved by an administrator.
            </p>
          </div>
          
          <div className="rounded-xl p-6 mb-6" style={{ backgroundColor: 'var(--theme-section-background)', border: '1px solid var(--theme-border)' }}>
            <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--theme-primary)' }}>
              What's Next?
            </h3>
            <ul className="text-left space-y-2" style={{ color: 'var(--theme-text-dark)' }}>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: 'var(--theme-primary)' }}></span>
                Set up two-factor authentication for security
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: 'var(--theme-primary)' }}></span>
                Wait for administrator approval
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: 'var(--theme-primary)' }}></span>
                You'll receive an email when approved
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: 'var(--theme-primary)' }}></span>
                Start using TransparencEd features
              </li>
            </ul>
          </div>

          <div className="text-center">
            <a
              href="/setup-2fa"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-lg transition hover:opacity-90"
              style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}
            >
              Set Up 2FA Security
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}