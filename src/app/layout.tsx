import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Navigation from "@/app/_components/Navigation";
import { QueryProvider } from "@/app/_components/providers/QueryProvider";
import { ThemeProvider } from "@/app/_components/providers/ThemeProvider";
import Footer from "@/app/_components/Footer";
import { Suspense } from "react";
import { Toaster } from "sonner";
import GoogleAnalytics from "./_components/providers/GoogleAnalytics";
import { MSWProvider } from "./_components/providers/MSWProvider";

if (
  process.env.NEXT_RUNTIME === "nodejs" &&
  process.env.NODE_ENV !== "production"
) {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { server } = require("@/mocks/http");
  server.listen();
}

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  title: "던바타 - DNF 룩 시뮬레이터",
  description: "던바타 - 던전앤파이터 룩 시뮬레이터",
  applicationName: "던바타",
  keywords: [
    "던전앤파이터",
    "DNF",
    "룩",
    "시뮬레이터",
    "아바타",
    "커스터마이징",
    "쇼룸",
    "커마",
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${notoSansKr.variable} antialiased`}>
        <MSWProvider>
          {process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS ? (
            <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS} />
          ) : null}
          <Toaster position="top-center" />
          <QueryProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              <Navigation />
              <main className="flex-1 container mx-auto px-4 py-4">
                <Suspense>{children}</Suspense>
              </main>
              <Footer />
            </ThemeProvider>
          </QueryProvider>
        </MSWProvider>
      </body>
    </html>
  );
}
