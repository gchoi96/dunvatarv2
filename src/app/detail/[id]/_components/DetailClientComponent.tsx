"use client";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/app/_components/ui/button";
import { useRouter } from "next/navigation";
import SelectedAvatarPartList from "@/app/detail/[id]/_components/SelectedAvatarPartList";
import LeftSection from "@/app/detail/[id]/_components/LeftSection";

import { QUERY_KEYS } from "@/lib/constants";
import { useQuery } from "@tanstack/react-query";
import { getLookDetail } from "@/lib/api";

interface Props {
  id: string;
}
export default function DetailClientComponent({ id }: Props) {
  const { data } = useQuery({
    queryKey: [QUERY_KEYS.LOOK_DETAIL, id],
    queryFn: async () => {
      const response = await getLookDetail(id);
      return response;
    },
  });
  const router = useRouter();
  const handleClickBack = () => {
    router.back();
  };

  return (
    <div className="space-y-6 py-4">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          onClick={handleClickBack}
        >
          <ChevronLeft className="h-5 w-5" />
          <span className="sr-only">뒤로 가기</span>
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
