import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "쇼룸 | 던바타",
  description: "던전앤파이터 룩 시뮬레이션",
};

export default function CreateLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
