"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Mail, Lock, Github, Twitter } from "lucide-react";
import { ImageSlider } from "@/components/auth/image-slider";
import { useRouter } from "next/navigation";
import { toaster } from "@/lib/toaster";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { signinContentData } from "../constants";
import Separator from "@/components/auth/separator";
import OAuthButtons from "@/components/auth/oauth-buttons";

type InputChangeEvent = React.ChangeEvent<HTMLInputElement>;

const images = [
  { src: "/assets/images/auth/digital-girl.webp", alt: "Digital Girl" },
];

export default function SigninPage() {
  const router = useRouter();
  const [payload, setPayload] = useState({
    email: "",
    password: "",
  });

  const { toastE, toastS, toastI } = toaster;
  const [isLoading, setIsLoading] = useState(false);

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
      //TODO : Add sign in logic
      // Simulated login success
      toastS("Sign in successful!");
      router.replace("/home");
    } catch (err: any) {
      toastE(err.message || "An error occurred during sign in.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuthSignIn = (provider: string) => {
    toastI(`Signing in with ${provider}...`);
    // Add OAuth implementation here
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">

      
      <div className="w-full lg:w-2/5 xl:w-2/3 flex items-center justify-center p-6 lg:p-8">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className=" mb-10">
          
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Sign In</h1>
            <p className="text-gray-600">Welcome back! Please sign in to your account to continue.</p>
          </div>

               {/* Sign In Form */}
          <form onSubmit={handleSubmit} className="space-y-6 mb-8">
            <div className="space-y-4">
              <div className="relative group">
                <Input
                  type="email"
                  name="email"
                  value={payload.email}
                  onChange={handleOnChange}
                  placeholder="Enter your email"
                  className="h-12 pl-12 pr-4 caret-primary border-1 border-gray-200 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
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
                  className="h-12 pl-12 pr-4 border-1 caret-primary border-gray-200 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
                />
                <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-primary border-primary rounded focus:ring-primary" />
                <span className="text-gray-600">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-blue-600 hover:text-blue-700 font-medium">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-primary text-white font-semibold rounded-full   transition-all duration-200 transform"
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


          {/* Separator */}
        <Separator/>

          {/* OAuth Buttons */}
        <OAuthButtons/>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link href="/signup" className="text-primary hover:text-primary/80 font-semibold transition-colors">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Left Side - Image Slider */}
      <div className="hidden lg:block lg:w-3/5 xl:w-2/5 relative">
        <ImageSlider images={images} contentData={signinContentData} />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/10" />
      </div>
    </div>
  );
}