"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { apiClient } from "@/lib/api";
import { CheckCircle2, Loader2 } from "lucide-react";
import Image from "next/image";
import { toaster } from "@/lib/toaster";
import NotFound from "@/app/not-found";
import { Input } from "@/components/ui/input";

export default function VerifyEmailPageClient() {

  const { toastE, toastS } = toaster;
  const [isLoading, setIsLoading] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);
  const [email, setEmail] = useState(""); // For resending verification
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const router = useRouter();

  useEffect(() => {
    setIsLoading(true);
    const verifyEmail = async () => {
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await apiClient.get(`/auth/verify-email?token=${token}`) as any;
        setIsSuccess(true);
        toastS(res.data?.message || "Your email has been verified successfully!");
      } catch (err: any) {
        toastE(err?.response?.data?.message || err.message || "Invalid or expired link");
        setIsSuccess(false);
      } finally {
        setIsLoading(false);
      }
    };

    verifyEmail();
  }, [router, token, toastE, toastS]);

  const handleResendLink = async () => {
    if (!email) {
      toastE("Please enter your email to resend verification link");
      return;
    }

    setIsLoading(true);

    try {
      const res = await apiClient.post("/auth/resend-verification", { email }) as any;
      toastS(res.data?.message || "Verification link resent successfully!");
    } 
    catch (err: any) {
      toastE(err?.response?.data?.message || err.message || "Something went wrong");
    } 
    finally {
      setIsLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 px-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-screen">
            <Loader2 className="w-12 h-12 text-[#F12E7C] animate-spin-smooth" strokeWidth={2.5} />
          </div>
        ) : (
        <div className="flex flex-col justify-center items-center h-screen">
        <div className="flex flex-col justify-center space-y-6 bg-white shadow-xl p-6 rounded-md ">
          <div className="flex items-center justify-center">
            <Image
              src="/assets/images/auth/logo.svg"
              alt="Logo"
              width={80}
              height={28}
              className="w-20 h-7 mb-8"
            />
          </div>

          <p className="text-lg font-semibold text-gray-800 text-center">Invalid or expired Link</p>

          {/* Email */}
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 pl-4 pr-4 border-gray-200 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
          />

          <button
            onClick={handleResendLink}
            disabled={isLoading}
            className="bg-gradient-to-r from-[#38156b] to-[#6126b2] hover:opacity-90 text-white px-8 py-2 rounded-md"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-1 border-white/30 border-t-white rounded-full animate-spin" />
                Resending Link...
              </div>
            ) : (
              "Resend Link"
            )}
          </button>

          <div className="text-sm text-gray-500 mt-10 text-center">
            <span className="font-bold text-[#8437D5]">Tekcify</span> - Modern tools for managing your products.
          </div>
        </div>
            </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen space-y-4 bg-gradient-to-br from-slate-50 via-white to-blue-50 px-4">
      {isLoading ? (
        <Loader2 className="w-12 h-12 text-[#F12E7C] animate-spin-smooth" strokeWidth={2.5} />
      ) :!isSuccess ? (
        <div className="flex flex-col justify-center space-y-6 bg-white shadow-xl p-6 rounded-md ">
          <div className="flex items-center justify-center">
            <Image
              src="/assets/images/auth/logo.svg"
              alt="Logo"
              width={80}
              height={28}
              className="w-20 h-7 mb-8"
            />
          </div>

          <p className="text-lg font-semibold text-gray-800 text-center">Invalid or expired Link</p>

          {/* Email */}
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 pl-4 pr-4 border-gray-200 rounded-xl focus:border-primary focus:ring-0 transition-all duration-200 bg-white/50 backdrop-blur-sm"
          />

          <button
            onClick={handleResendLink}
            disabled={isLoading}
            className="bg-gradient-to-r from-[#38156b] to-[#6126b2] hover:opacity-90 text-white px-8 py-2 rounded-md"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-1 border-white/30 border-t-white rounded-full animate-spin" />
                Resending Link...
              </div>
            ) : (
              "Resend Link"
            )}
          </button>

          <div className="text-sm text-gray-500 mt-10 text-center">
            <span className="font-bold text-[#8437D5]">Tekcify</span> - Modern tools for managing your products.
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center bg-white shadow-xl p-6 rounded-md">
          <div className="flex items-center justify-center">
            <Image
              src="/assets/images/auth/logo.svg"
              alt="Logo"
              width={80}
              height={28}
              className="w-20 h-7 mb-8"
            />
          </div>

          <h2 className="md:text-2xl text-xl font-semibold text-center text-gray-800 mb-2">
            Email verified successfully!
          </h2>
          <p className="text-gray-500 mb-8 text-center max-w-md">
            Your email address has been confirmed. You can now sign in to your account and start using our services.
          </p>

          <button
            onClick={() => router.replace("/signin")}
            className="bg-gradient-to-r from-[#38156b] to-[#6126b2] hover:opacity-90 text-white px-6 py-2 rounded-md font-medium transition-all duration-200"
          >
            Go to Sign In
          </button>

          <div className="text-sm text-gray-500 mt-10 text-center">
            <span className="font-bold text-[#8437D5]">Tekcify</span> - Modern tools for managing your products.
          </div>
        </div>
      )}
    </div>
  );
}
