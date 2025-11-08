"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { toaster } from "@/lib/toaster";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Separator from "@/components/auth/separator";
import OAuthButtons from "@/components/auth/oauth-buttons";
import Image from "next/image";
//import api from "@/lib/api";
import { apiClient } from "@/lib/api";

type InputChangeEvent = React.ChangeEvent<HTMLInputElement>;


export default function SignupPage() {
  const router = useRouter();
  const [payload, setPayload] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { toastE, toastS } = toaster;
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
      if (!payload.firstName.trim()) {
        toastE("First name is required!");
        return;
      }

      if (!payload.lastName.trim()) {
        toastE("Last name is required!");
        return;
      }

      if (payload.firstName.trim().length < 2) {
        toastE("First name must be at least 2 characters long!");
        return;
      }

      if (payload.lastName.trim().length < 2) {
        toastE("Last name must be at least 2 characters long!");
        return;
      }

      if (payload.password !== payload.confirmPassword) {
        toastE("Passwords do not match!");
        return;
      }

      if (payload.password.length < 8) {
        toastE("Password must be at least 8 characters long!");
        return;
      }

      const res = await apiClient.post("/auth/register", {
        firstName: payload.firstName.trim(),
        lastName: payload.lastName.trim(),
        email: payload.email.trim(),
        password: payload.password,
      }) as any;

      toastS(res.message ||  "Registration successful! Please check your email to verify your account");
      router.replace("/signin");

    } catch (err: any) {
      const msg =  err.response?.data?.message || err.message  || "Check your internet connection and try again."

      if(msg === "Email already registered"){
        toastE("This email is already in use. Please sign in instead")
      }else{
        toastE(msg)
      }

    } finally {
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
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Get Started</h1>
            <p className="text-gray-600">Create your account to access all connected services.</p>
          </div>

          {/* Sign Up Form */}
          <form onSubmit={handleSubmit} className="space-y-6 mb-8" autoComplete="off">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative group">
                  <Input
                    type="text"
                    name="firstName"
                    value={payload.firstName}
                    onChange={handleOnChange}
                    placeholder="First name"
                    className="h-12 pl-12 pr-4 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
                    maxLength={30}
                    autoComplete="off"
                    required
                  />
                  <User className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
                </div>
                
                <div className="relative group">
                  <Input
                    type="text"
                    name="lastName"
                    value={payload.lastName}
                    onChange={handleOnChange}
                    placeholder="Last name"
                    className="h-12 pl-12 pr-4 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
                    maxLength={30}
                    autoComplete="off"
                    required
                  />
                  <User className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
                </div>
              </div>
                
              <div className="relative group">
                <Input
                  type="email"
                  name="email"
                  value={payload.email}
                  onChange={handleOnChange}
                  placeholder="Enter your email"
                  className="h-12 pl-12 pr-4 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
                  autoComplete="off"
                  required
                />
                <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
              </div>

              <div className="relative group">
                <Input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={payload.password}
                  onChange={handleOnChange}
                  placeholder="Create a password"
                  className="h-12 pl-12 pr-12 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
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

              <div className="relative group">
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={payload.confirmPassword}
                  onChange={handleOnChange}
                  placeholder="Confirm your password"
                  className="h-12 pl-12 pr-12 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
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

            <div className="flex items-start space-x-2 text-sm">
              <input type="checkbox" className="w-4 h-4 mt-0.5 text-blue-600 border-gray-300 rounded focus:ring-primary" required />
              <span className="text-gray-600">
                I agree to the{" "}
                <Link href="/terms" className="text-blue-600 hover:text-blue-700 font-medium">
                  Terms of Service
                </Link>
                {" "}and{" "}
                <Link href="https://tekcify.com/privacy" className="text-blue-600 hover:text-blue-700 font-medium">
                  Privacy Policy
                </Link>
              </span>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-[#38156b] to-[#6126b2] hover:opacity-90 text-white font-semibold rounded-full transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-1 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account...
                </div>
              ) : (
                "Create Account"
              )}
            </Button>
          </form>

          <Separator />
          <OAuthButtons />

          <div className="mt-4 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link href="/signin" className="text-primary hover:text-primary/80 font-semibold transition-colors">
                Sign in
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