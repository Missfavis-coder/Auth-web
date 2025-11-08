"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Mail, Lock, Github, Twitter } from "lucide-react";
import { useRouter } from "next/navigation";
import { toaster } from "@/lib/toaster";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Separator from "@/components/auth/separator";
import OAuthButtons from "@/components/auth/oauth-buttons";
import Image from "next/image";
import { apiClient } from "@/lib/api";

type InputChangeEvent = React.ChangeEvent<HTMLInputElement>;

interface SignInResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
  };
  message: string
}
export default function SigninPage() {
  const router = useRouter();
  const [payload, setPayload] = useState({
    email: "",
    password: "",
  });

  const { toastE, toastS } = toaster;
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  function handleOnChange(e: InputChangeEvent) {
    const { name, value } = e.target;
    setPayload(prev => ({
      ...prev,
      [name]: value,
    }));
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setIsLoading(true);

      const res = await apiClient.post<SignInResponse>("/auth/login", {
        email: payload.email.trim(),
        password: payload.password,
        rememberMe
      });

      localStorage.setItem("accessToken", res.accessToken)
      localStorage.setItem("refreshToken", res.refreshToken)

      toastS(res.message ||  "Sign in successfully!");
      router.replace("/home");
      
    } catch (err: any) {

      const msg = err.response?.data?.message || err.message || "Check your internet connection and try again later.";
      
      if (msg === "Email not verified") {
        toastE("Please verify your email before logging in. Check your inbox.");
        router.replace("/verify-email")
      } else {
        toastE(msg);
      }

    }finally {
      setIsLoading(false);
    }
  };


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

          {/* Header */}
          <div className=" mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to access your account and connected services.</p>
          </div>

               {/* Sign In Form */}
          <form onSubmit={handleSubmit} className="space-y-6 mb-6" autoComplete="off">
            <div className="space-y-4">
              <div className="relative group">
                <Input
                  type="email"
                  name="email"
                  value={payload.email}
                  onChange={handleOnChange}
                  placeholder="Enter your email"
                  className="h-12 pl-12 pr-4 caret-primary rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
                  autoComplete="off"
                />
                <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
              </div>

              <div className="relative group">
                <Input
                  type="password"
                  name="password"
                  value={payload.password}
                  onChange={handleOnChange}
                  placeholder="Enter your password"
                  className="h-12 pl-12 pr-4 caret-primary  rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
                  autoComplete="current-password"
                />
                <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                 type="checkbox"
                 checked={rememberMe}
                 onChange={(e) => setRememberMe(e.target.checked)}
                 className="w-4 h-4 text-primary border-primary rounded focus:ring-primary" autoComplete="off" />
                <span className="text-gray-600">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-primary-500 hover:text-secondary font-medium">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-[#38156b] to-[#6126b2] hover:opacity-90 text-white font-semibold rounded-full transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-1 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </div>
              ) : (
                "Sign in"
              )}
            </Button>
          </form>

        <Separator/>

        <OAuthButtons/>
          <div className="mt-4 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link href="/signup" className="text-primary hover:text-primary/80 font-semibold transition-colors">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>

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