"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { ImageSlider } from "@/components/auth/image-slider";
import { useRouter } from "next/navigation";
import { toaster } from "@/lib/toaster";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { signupContentData } from "../constants";
import Separator from "@/components/auth/separator";
import OAuthButtons from "@/components/auth/oauth-buttons";

type InputChangeEvent = React.ChangeEvent<HTMLInputElement>;

const images = [
  { src: "/assets/images/auth/digital-girl.webp", alt: "Digital Girl" },
];

export default function SignupPage() {
  const router = useRouter();
  const [payload, setPayload] = useState({
    // name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { toastE, toastS, toastI } = toaster;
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

      // Simulated signup success
      toastS("Account created successfully!");
      router.replace("/signin");
    } catch (err: any) {
      toastE(err.message || "An error occurred during sign up.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuthSignUp = (provider: string) => {
    toastI(`Signing up with ${provider}...`);
    // Add OAuth implementation here
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="w-full lg:w-2/5 xl:w-2/3 flex items-center justify-center p-6 lg:p-8">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
            <p className="text-gray-600">Join us today! Create your account to get started with our platform.</p>
          </div>

          {/* Sign Up Form */}
          <form onSubmit={handleSubmit} className="space-y-6 mb-8">
            <div className="space-y-4">
                
              {/* <div className="relative group">
                <Input
                  type="text"
                  name="name"
                  value={payload.name}
                  onChange={handleOnChange}
                  placeholder="Enter your full name"
                  className="h-12 pl-12 pr-4 border-1 border-gray-200 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
                  required
                />
                <User className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
              </div> */}

              <div className="relative group">
                <Input
                  type="email"
                  name="email"
                  value={payload.email}
                  onChange={handleOnChange}
                  placeholder="Enter your email"
                  className="h-12 pl-12 pr-4 border-1 border-gray-200 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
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
                  className="h-12 pl-12 pr-12 border-1 border-gray-200 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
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
                  className="h-12 pl-12 pr-12 border-1 border-gray-200 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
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
                <Link href="/privacy" className="text-blue-600 hover:text-blue-700 font-medium">
                  Privacy Policy
                </Link>
              </span>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-primary text-white font-semibold rounded-full   transition-all duration-200 transform    "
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

          {/* Separator */}
          <Separator />

          {/* OAuth Buttons */}
          <OAuthButtons />

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link href="/signin" className="text-primary hover:text-primary/80 font-semibold transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Image Slider */}
      <div className="hidden lg:block lg:w-3/5 xl:w-2/5 relative">
        <ImageSlider images={images} contentData={signupContentData} />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/10" />
      </div>
    </div>
  );
}