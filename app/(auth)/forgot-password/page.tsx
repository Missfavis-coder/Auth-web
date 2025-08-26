"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Mail, ArrowLeft } from "lucide-react";
import { ImageSlider } from "@/components/auth/image-slider";
import { useRouter } from "next/navigation";
import { toaster } from "@/lib/toaster";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { forgotPasswordContentData } from "../constants";

type InputChangeEvent = React.ChangeEvent<HTMLInputElement>;

const images = [
  { src: "/assets/images/auth/digital-girl.webp", alt: "Digital Girl" },
];

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const { toastE, toastS, toastI } = toaster;
  const [isLoading, setIsLoading] = useState(false);

  function handleOnChange(e: InputChangeEvent) {
    setEmail(e.target.value);
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        toastE("Please enter a valid email address!");
        return;
      }

      // Simulated password reset email sent
      toastS("Password reset link sent to your email!");
      
      // Redirect to confirmation page or back to signin
      setTimeout(() => {
        router.replace("/signin");
      }, 2000);
    } catch (err: any) {
      toastE(err.message || "An error occurred while sending reset email.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="w-full lg:w-2/5 xl:w-2/3 flex items-center justify-center p-6 lg:p-8">
        <div className="w-full max-w-md">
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Reset Password</h1>
            <p className="text-gray-600">
              Enter your email address and we'll send you a link to reset your password.
            </p>
          </div>

          {/* Reset Password Form */}
          <form onSubmit={handleSubmit} className="space-y-6 mb-8">
            <div className="relative group">
              <Input
                type="email"
                name="email"
                value={email}
                onChange={handleOnChange}
                placeholder="Enter your email address"
                className="h-12 pl-12 pr-4 border-1 border-gray-200 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
                required
              />
              <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-primary text-white font-semibold rounded-full   transition-all duration-200 transform    "
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-1 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending reset link...
                </div>
              ) : (
                "Send Reset Link"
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

      {/* Right Side - Image Slider */}
      <div className="hidden lg:block lg:w-3/5 xl:w-2/5 relative">
        <ImageSlider images={images} contentData={forgotPasswordContentData} />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/10" />
      </div>
    </div>
  );
}