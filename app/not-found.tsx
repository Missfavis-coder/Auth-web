"use client";

import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="relative">
        <div className="relative max-w-2xl mx-auto text-center">
          <h1 className="text-9xl font-bold mb-4">404</h1>
          <h2 className="text-3xl font-bold text-black mb-4">
            Oops! You seem to be lost
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-white rounded-xl transition-colors"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
            <button
              onClick={() =>
                typeof window !== "undefined" && window.history.back()
              }
              className="inline-flex items-center text-black justify-center gap-2 px-6 py-3 border border-black rounded-xl hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
