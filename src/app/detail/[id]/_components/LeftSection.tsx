"use client";

import GifPlayer from "@/app/_components/GifPlayer";
import { Button } from "@/app/_components/ui/button";
import { formatDate } from "@/lib/utils";
import { Copy, Edit, Heart, Link } from "lucide-react";
import { useDetailStore } from "@/stores";
import { useRouter } from "next/navigation";

import { Toaster, toast } from "sonner";
import { GetLookDetailResponseDto } from "@/types/api";
import { useLookAnimation, useLookLike } from "@/hooks/api";

interface LeftSectionProps {
  data: GetLookDetailResponseDto;
}
export default function LeftSection({ data }: LeftSectionProps) {
  const { animation, setAnimation } = useDetailStore();
  const { url, isPending } = useLookAnimation(data.id, animation);
  const router = useRouter();
  const lookLike = useLookLike(data.id);

  const handleLike = () => {
    lookLike.mutate();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(
      `${window.location.origin}/detail/${data.id}`
    );
    toast.success("클립보드에 주소가 복사되었습니다.");
  };
  return (
    <div className="twitter-card">
      <Toaster position="top-center" />
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold">{data?.title}</h2>
          <div className="mt-1 text-sm text-muted-foreground">
            {formatDate(data?.createdAt ?? new Date().toISOString())} • 조회{" "}
            {data?.viewCount}회
          </div>
        </div>
        <GifPlayer
          src={url}
          selectedAnimation={animation}
          handleAnimationChange={setAnimation}
          isPending={isPending}
        />

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-6">
            <button
              className={`flex items-center gap-1 text-muted-foreground hover:text-primary ${
                data?.liked ? "" : "cursor-pointer"
              }`}
            >
              <Heart
                className={`h-5 w-5 ${data?.liked ? "fill-primary text-primary" : ""}`}
                onClick={handleLike}
              />
              <span>{data?.likeCount || 0}</span>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={handleCopy}
            >
              <Copy className="h-5 w-5" />
              <span className="sr-only">복사하기</span>
            </Button>
          </div>
        </div>

        <div className="flex justify-between">
          <Button
            variant="outline"
            className="twitter-button bg-transparent"
            onClick={() => router.back()}
          >
            목록으로
          </Button>
          <Button asChild className="twitter-button">
            <Link href={`/create?template=${data.id}`}>
              <Edit className="mr-2 h-4 w-4" />이 룩 수정하기
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
