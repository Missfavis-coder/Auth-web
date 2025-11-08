// app/(auth)/verify-email/page.tsx
import { Suspense } from "react";
import VerifyEmailPageClient from "./page.client";

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<p className="text-center mt-20">Loading...</p>}>
      <VerifyEmailPageClient />
    </Suspense>
  );
}
