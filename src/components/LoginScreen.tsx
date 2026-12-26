import React, { useState } from 'react';
import { Building2, ShieldCheck, Lock, Smartphone, AlertCircle, Loader2 } from 'lucide-react';
import { loginWithGoogle, loginWithMeta, loginWithApple } from '../firebase';

function describeLoginError(error: unknown): string {
  const code = (error as { code?: string } | null)?.code;
  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Sign-in was cancelled. Please try again.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled. Please use another one.';
    case 'auth/unauthorized-domain':
      return 'Sign-in is not enabled for this web address yet.';
    default:
      return 'Sign-in failed. Please try again.';
  }
}

export const LoginScreen: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // On success, App receives the user from Firebase and replaces this screen.
  const signIn = async (login: () => Promise<unknown>) => {
    setIsSubmitting(true);
    setAuthError(null);
    try {
      await login();
    } catch (error) {
      console.error('Sign-in failed:', error);
      setAuthError(describeLoginError(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        {/* Brand Header */}
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-xl shadow-blue-500/20 mb-2 border border-blue-400/20">
            <Building2 className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white font-display">
            RentReconcile EU
          </h1>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            PSD2 Property &amp; Utility Split Platform for ING &amp; Revolut
          </p>
        </div>

        {/* Card */}
        <div className="bg-slate-800/90 backdrop-blur-xl border border-slate-700/80 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6">
          {/* Privacy Notice Banner */}
          <div className="p-3.5 bg-blue-950/40 border border-blue-500/30 rounded-xl flex items-start gap-3 text-xs">
            <div className="w-7 h-7 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-blue-200">
                Landlord Authentication Required
              </div>
              <div className="text-slate-400 text-[11px] mt-0.5 leading-relaxed">
                Financial records, tenant leases, and connected bank account details are locked and only visible to the property owner.
              </div>
            </div>
          </div>

          {authError && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-center gap-2 text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{authError}</span>
            </div>
          )}

          {/* Sign-In Methods */}
          <div className="space-y-3.5">
            {/* Apple Button (Top recommended for iPhone users) */}
            <button
              type="button"
              onClick={() => signIn(loginWithApple)}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-black hover:bg-neutral-900 border border-neutral-700 text-white rounded-xl font-semibold text-xs transition-all shadow-md active:scale-[0.99] disabled:opacity-50"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin text-white" />
              ) : (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 170 170">
                  <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.58-7.79-11.67-14.24-5.99-9.46-10.77-20.59-14.34-33.39-3.58-12.8-5.37-24.97-5.37-36.51 0-16.52 4.35-29.98 13.06-40.38 8.7-10.4 19.37-15.69 32.02-15.87 5.02 0 10.55 1.25 16.59 3.75 6.04 2.5 10.05 3.81 12.04 3.93 1.63 0 5.86-1.39 12.7-4.17 6.83-2.77 12.74-4.04 17.72-3.8 13.48.65 24.16 5.56 32.02 14.73-11.75 7.17-17.51 16.96-17.29 29.36.22 10.22 4.13 18.7 11.74 25.44 7.61 6.74 16.63 10.54 27.07 11.41-2.39 7.4-5.11 14.57-8.16 21.51zM119.22 31.86c0-7.39 2.61-14.24 7.83-20.54 5.22-6.3 11.74-10.33 19.57-12.09.22 1.3.33 2.39.33 3.26 0 7.39-2.72 14.35-8.16 20.87-5.44 6.52-12.07 10.43-19.89 11.73-.11-1.08-.17-2.17-.17-3.23z"/>
                </svg>
              )}
              <span>Sign in with Apple (iPhone &amp; iPad)</span>
            </button>

            {/* Google Button */}
            <button
              type="button"
              onClick={() => signIn(loginWithGoogle)}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white hover:bg-slate-100 text-slate-800 rounded-xl font-semibold text-xs transition-all shadow-md active:scale-[0.99] disabled:opacity-50"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              )}
              <span>Continue with Google Account</span>
            </button>

            {/* Meta Button */}
            <button
              type="button"
              onClick={() => signIn(loginWithMeta)}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#0866FF] hover:bg-[#0756d6] text-white rounded-xl font-semibold text-xs transition-all shadow-md active:scale-[0.99] disabled:opacity-50"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin text-white" />
              ) : (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              )}
              <span>Continue with Meta (Facebook)</span>
            </button>
          </div>

          {/* Privacy Guarantees */}
          <div className="pt-2 border-t border-slate-700/60 grid grid-cols-2 gap-3 text-[10px] text-slate-400">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>PSD2 Bank Encrypted</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>Saved to iPhone PWA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
