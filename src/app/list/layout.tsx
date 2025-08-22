import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "룩 목록 | 던바타",
  description: "던전앤파이터 룩 목록",
};

export default function ListLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
