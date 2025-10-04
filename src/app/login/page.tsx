"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import { useWixClient } from "@/hooks/useWixClientContext";

enum MODE {
  LOGIN = "LOGIN",
  RESET_PASSWORD = "RESET_PASSWORD",
  CONFIRM_EMAIL = "CONFIRM_EMAIL",
  VERIFY_EMAIL = "VERIFY_EMAIL",
}

function LoginForm() {
  const [mode, setMode] = useState(MODE.LOGIN);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailCode, setEmailCode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get('returnUrl');
  const { isLoggedIn, login, sendPasswordResetEmail, verifyEmail, resendVerificationEmail } = useWixClient();

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn) {
      // Redirect to return URL if provided, otherwise go to home
      const redirectUrl = returnUrl || "/";
      router.replace(redirectUrl);
    }
  }, [isLoggedIn, router, returnUrl]);

  const FormTitle =
    mode === MODE.LOGIN
      ? "Welcome Back"
      : mode === MODE.RESET_PASSWORD
      ? "Reset Password"
      : mode === MODE.CONFIRM_EMAIL
      ? "Confirm Email"
      : mode === MODE.VERIFY_EMAIL
      ? "Verify Email"
      : "Welcome Back";

  const buttonTitle =
    mode === MODE.LOGIN
      ? "Sign In"
      : mode === MODE.RESET_PASSWORD
      ? "Send Reset Link"
      : mode === MODE.CONFIRM_EMAIL
      ? "Confirm Email"
      : mode === MODE.VERIFY_EMAIL
      ? "Verify Email"
      : "Sign In";


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      switch (mode) {
        case MODE.LOGIN:
          const loginResult = await login(email, password);
          if (loginResult.success) {
            setSuccess("Login successful! Redirecting...");
            setEmail("");
            setPassword("");
            // Redirect to return URL if provided, otherwise go to home
            const redirectUrl = returnUrl || "/";
            setTimeout(() => router.push(redirectUrl), 1000);
          } else if (loginResult.requiresVerification) {
            handleModeChange(MODE.VERIFY_EMAIL);
            setError(loginResult.error || "Email verification required");
          } else {
            setError(loginResult.error || "Login failed");
          }
          break;
          
        case MODE.RESET_PASSWORD:
          const resetResult = await sendPasswordResetEmail(email);
          if (resetResult.success) {
            setSuccess("Password reset email sent! Please check your inbox and follow the instructions.");
            setMode(MODE.LOGIN);
            setTimeout(() => setSuccess(""), 5000);
          } else {
            setError(resetResult.error || "Failed to send reset email");
          }
          break;
          
        case MODE.CONFIRM_EMAIL:
        case MODE.VERIFY_EMAIL:
          const verifyResult = await verifyEmail(emailCode);
          if (verifyResult.success) {
            setSuccess("Email verified successfully! Redirecting...");
            // Redirect to return URL if provided, otherwise go to home
            const redirectUrl = returnUrl || "/";
            setTimeout(() => router.push(redirectUrl), 1000);
          } else {
            setError(verifyResult.error || "Verification failed");
          }
          break;
          
        default:
          setError("Invalid mode");
      }
    } catch (error: unknown) {
      console.error("Form submission error:", error);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleModeChange = (newMode: MODE) => {
    setMode(newMode);
    setError("");
    setSuccess("");
  };

  const handleResendVerification = async () => {
    if (!email) {
      setError("Please enter your email address first");
      return;
    }
    
    setIsLoading(true);
    try {
      const result = await resendVerificationEmail(email);
      if (result.success) {
        setSuccess("Verification email sent! Please check your inbox.");
        setTimeout(() => setSuccess(""), 5000);
      } else {
        setError(result.error || "Failed to resend verification email");
      }
    } catch {
      setError("Failed to resend verification email");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-14 sm:pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">
          {/* Left: Hero Section with Banner */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              {/* Banner Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/nxt_vertical_banner.jpg"
                  alt="NXTKIND - Be the Next You"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

            </div>
          </div>

          {/* Right: Auth Form */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="w-full max-w-md">
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 lg:p-10">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#7ED957] to-green-600 rounded-2xl mb-6 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                    {FormTitle}
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    {mode === MODE.LOGIN 
                      ? "Sign in to your account to continue"
                      : mode === MODE.RESET_PASSWORD
                      ? "Enter your email to receive a reset link"
                      : mode === MODE.VERIFY_EMAIL
                      ? "Enter the verification code sent to your email"
                      : "Enter the verification code sent to your email"
                    }
                  </p>
                </div>

                {mode === MODE.LOGIN && (
                  <>

                    {/* Divider */}
                    <div className="relative mb-6">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200" />
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-white text-gray-500">Or continue with email</span>
                      </div>
                    </div>
                  </>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-3">
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#7ED957]/20 focus:border-[#7ED957] transition-all duration-300 bg-white hover:border-gray-300"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {mode === MODE.CONFIRM_EMAIL || mode === MODE.VERIFY_EMAIL ? (
                    <div>
                      <label htmlFor="emailCode" className="block text-sm font-semibold text-gray-700 mb-3">
                        Verification Code
                      </label>
                      <div className="relative">
                        <input
                          id="emailCode"
                          type="text"
                          name="emailCode"
                          placeholder="Enter 6-digit code"
                          className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#7ED957]/20 focus:border-[#7ED957] transition-all duration-300 bg-white hover:border-gray-300 text-center text-lg tracking-widest"
                          value={emailCode}
                          onChange={(e) => setEmailCode(e.target.value)}
                          maxLength={6}
                          required
                        />
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                          <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                      {mode === MODE.VERIFY_EMAIL && (
                        <div className="mt-3 text-center">
                          <button
                            type="button"
                            onClick={handleResendVerification}
                            disabled={isLoading}
                            className="text-sm text-[#7ED957] hover:text-green-600 font-semibold disabled:opacity-50 transition-colors duration-200"
                          >
                            Didn&apos;t receive the code? Resend
                          </button>
                        </div>
                      )}
                    </div>
                  ) : mode === MODE.LOGIN ? (
                    <div>
                      <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-3">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          name="password"
                          placeholder="Enter your password"
                          className="w-full px-4 py-4 pr-12 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#7ED957]/20 focus:border-[#7ED957] transition-all duration-300 bg-white hover:border-gray-300"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          className="absolute inset-y-0 right-0 pr-4 flex items-center hover:bg-gray-50 rounded-r-xl transition-colors duration-200"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <svg className="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                            </svg>
                          ) : (
                            <svg className="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                  ) : null}

                  <button
                    className="w-full bg-gradient-to-r from-[#7ED957] to-green-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center text-lg"
                    type="submit"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      buttonTitle
                    )}
                  </button>

                  {mode === MODE.LOGIN && (
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
                      <button
                        type="button"
                        className="text-[#7ED957] hover:text-green-600 font-semibold transition-colors duration-200 hover:underline"
                        onClick={() => router.push('/signup')}
                      >
                        Don&apos;t have an account? Sign up
                      </button>
                      <button
                        type="button"
                        className="text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200 hover:underline"
                        onClick={() => handleModeChange(MODE.RESET_PASSWORD)}
                      >
                        Forgot Password?
                      </button>
                    </div>
                  )}

                  {(mode === MODE.RESET_PASSWORD || mode === MODE.CONFIRM_EMAIL || mode === MODE.VERIFY_EMAIL) && (
                    <div className="text-center">
                      <button
                        type="button"
                        className="text-[#7ED957] hover:text-green-600 font-semibold transition-colors duration-200 flex items-center justify-center mx-auto hover:underline"
                        onClick={() => handleModeChange(MODE.LOGIN)}
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Sign In
                      </button>
                    </div>
                  )}

                  {error && (
                    <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-4 rounded-xl shadow-sm" role="alert">
                      <div className="flex items-start">
                        <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                          <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-sm font-medium">{error}</span>
                      </div>
                    </div>
                  )}

                  {success && (
                    <div className="bg-green-50 border-2 border-green-200 text-green-700 px-4 py-4 rounded-xl shadow-sm" role="alert">
                      <div className="flex items-start">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                          <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-sm font-medium">{success}</span>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 pt-14 sm:pt-16 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-[#7ED957] rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}