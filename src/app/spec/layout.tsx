import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "캐릭터 스펙 | 던바타",
  description: "던전앤파이터 캐릭터 스펙",
};

export default async function SpecLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
