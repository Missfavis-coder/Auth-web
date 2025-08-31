"use client";

import { useRouter } from "nextjs-toploader/app";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push("/signin");
  }, [router]);

  return (
    <main className="min-h-screen bg-[#F8F9FF] relative overflow-hidden">
    </main>
  );
}
