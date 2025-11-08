"use client";
import { useState, useEffect, Suspense } from "react";
import { Input } from "@/components/ui/input";
import { Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { toaster } from "@/lib/toaster";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { apiClient } from "@/lib/api";
import { validatePassword } from "@/lib/constant/constants";

type InputChangeEvent = React.ChangeEvent<HTMLInputElement>;


function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [payload, setPayload] = useState({
    password: "",
    confirmPassword: "",
  });

  const { toastE, toastS } = toaster;
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const resetToken = searchParams.get('token');
    if (!resetToken) {
      toastE("Invalid or missing reset token!");
      router.push("/forgot-password")
      return;
    }
    setToken(resetToken);
  }, [searchParams, router, toastE]);

  function handleOnChange(e: InputChangeEvent) {
    const { name, value } = e.target;
    setPayload(prev => ({
      ...prev,
      [name]: value,
    }));
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const validateError = validatePassword(payload.password);
      if(validateError){
        setError(validateError)
        return
      }
      setError(null)
      
      // Validate passwords match
      if (payload.password !== payload.confirmPassword) {
        toastE("Passwords do not match!");
        return;
      }

      // Validate password strength
      if (payload.password.length < 8) {
        toastE("Password must be at least 8 characters long!");
        return;
      }

      // Validate token exists
      if (!token) {
        toastE("Invalid reset token!");
        router.replace("/forgot-password")
        return;
      }

      const res = await apiClient.post("/auth/reset-password", {
        token,
        password: payload.password,
      });
     
      toastS("Password reset successful! Please login")
      
      // Redirect to signin after successful reset
      setTimeout(() => {
        router.replace("/signin");
      }, 2000);

    } 
    
    catch (err: any) {
      toastE(err.data?.message || "Invalid or expired reset token.");
      router.replace("/forgot-password")
    }

     finally {
      setIsLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Invalid Reset Link</h2>
          <p className="text-gray-600 mb-4">This password reset link is invalid or has expired.</p>
          <Link href="/signin" className="text-blue-600 hover:text-blue-700 font-semibold">
            Return to Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="w-full lg:w-2/5 xl:w-2/3 flex items-center justify-center p-6 lg:p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8">
            <Image 
              src="/assets/images/auth/logo.svg" 
              alt="Logo" 
              width={80} 
              height={28}
              className="w-20 h-7"
            />
          </div>

          {/* Back Button */}
          <Link 
            href="/signin" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Sign In
          </Link>

          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Set New Password</h1>
            <p className="text-gray-600">
              Enter your new password below. Make sure it's strong and secure.
            </p>
          </div>

          {/* Reset Password Form */}
          <form onSubmit={handleSubmit} className="space-y-6 mb-8" autoComplete="off">
            <div className="space-y-4">
              <div>
              <div className="relative group">
                <Input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={payload.password}
                  onChange={handleOnChange}
                  placeholder="Enter new password"
                  className="h-12 pl-12 pr-12 border border-gray-200 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
                  autoComplete="new-password"
                  required
                />
                <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                
              </div>
                 {error && (<p className="text-sm text-red-600">{error}</p>)}
              </div>

              <div className="relative group">
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={payload.confirmPassword}
                  onChange={handleOnChange}
                  placeholder="Confirm new password"
                  className="h-12 pl-12 pr-12 border border-gray-200 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
                  autoComplete="new-password"
                  required
                />
                <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="text-sm text-gray-600">
              <p className="mb-2">Password requirements:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>At least 8 characters long</li>
                <li>Include uppercase and lowercase letters</li>
                <li>Include at least one number</li>
                <li>Include at least one special character</li>
              </ul>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-[#38156b] to-[#6126b2] hover:opacity-90 text-white font-semibold rounded-full transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-1 border-white/30 border-t-white rounded-full animate-spin" />
                  Resetting password...
                </div>
              ) : (
                "Reset Password"
              )}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-gray-600">
              Remember your password?{" "}
              <Link href="/signin" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Background Image */}
      <div className="hidden lg:block lg:w-3/5 xl:w-3/5 p-4 pr-6">
        <div 
          className="h-full w-full rounded-2xl bg-cover bg-center bg-no-repeat relative overflow-hidden"
          style={{
            backgroundImage: 'url("/assets/images/auth/auth-bg.png")'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-transparent to-purple-900/10" />
        </div>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}