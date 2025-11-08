import "./globals.css";
import { Toaster } from "sonner";
import { Viewport } from "next";
import NextTopLoader from "nextjs-toploader";
import { Instrument_Sans } from "next/font/google";
import { defaultMetadata as metadata, viewport as defaultViewport } from "@/lib/metadata";
import { AppQueryProvider } from "@/components/providers/query-client-provider";
import { MotionProvider } from "@/components/providers/motion-provider";


const instrumentSans = Instrument_Sans({ subsets: ["latin"] });

export const viewport: Viewport = defaultViewport as Viewport;
export { metadata };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
      </head>
      <body className={instrumentSans.className}>
        <AppQueryProvider>
          <MotionProvider>
          <NextTopLoader
            color="#8437D5"
            initialPosition={0.08}
            crawlSpeed={200}
            height={3}
            crawl={true}
            showSpinner={false}
            easing="ease"
            speed={200}
          />
          <Toaster position="top-right" richColors />
          <div className="min-h-screen bg-gray-50/50">{children}</div>
          </MotionProvider>
        </AppQueryProvider>
      </body>
    </html>
  );
}
