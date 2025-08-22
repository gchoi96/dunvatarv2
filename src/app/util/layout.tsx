import type React from "react";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "유틸 | 던바타",
  description: "던전앤파이터 증폭 시뮬레이션",
};

export default function EtcLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="container mx-auto px-4 py-6">{children}</div>;
}
