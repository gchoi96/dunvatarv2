import { Metadata } from "next";

export const metadata: Metadata = {
  title: "증폭 시뮬레이터 | 던바타",
  description: "던전앤파이터 증폭 시뮬레이션",
};
export default function ReinforceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
