"use client";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/app/_components/ui/button";
import { useParams } from "next/navigation";
import SelectedAvatarPartList from "@/app/detail/[id]/_components/SelectedAvatarPartList";
import LeftSection from "@/app/detail/[id]/_components/LeftSection";
import { useLookDetail } from "@/hooks/api";

export default function DetailPage() {
  const { id } = useParams();
  const { data } = useLookDetail(id as string);
  return (
    <div className="space-y-6 py-4">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" asChild className="rounded-full">
          <Link href="/list">
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">뒤로 가기</span>
          </Link>
        </Button>
        <h1 className="text-xl font-bold md:text-2xl">룩 상세</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        {data && <LeftSection data={data} />}
        {data && <SelectedAvatarPartList data={data} />}
      </div>
    </div>
  );
}
