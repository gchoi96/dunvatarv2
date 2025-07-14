"use client";
import Link from "next/link";
import { Heart, Share2, Download, Copy, ChevronLeft, Edit } from "lucide-react";
import { Button } from "@/app/_components/ui/button";
import { useParams, useRouter } from "next/navigation";
import useLookDetail from "./_hooks/useLookDetail";
import GifPlayer from "@/app/_components/GifPlayer";
import { useDetailStore } from "@/stores";
import useLookAnimation from "./_hooks/useLookAnimation";
import SelectedAvatarCard from "@/app/_components/SelectedAvatarCard";
import { SLOT_MAP } from "@/lib/constants";
import { SLOT } from "@/lib/enum";
import { formatDate } from "@/lib/utils";
import useLookLike from "./_hooks/useLookLike";
import { toast, Toaster } from "sonner";

export default function DetailPage() {
  const { id } = useParams();
  const { data } = useLookDetail(id as string);
  const { animation, setAnimation } = useDetailStore();
  const { url, isPending } = useLookAnimation(id as string);
  const router = useRouter();
  const lookLike = useLookLike(id as string);

  const handleLike = () => {
    lookLike.mutate();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`${window.location.origin}/detail/${id}`);
    toast.success("클립보드에 주소가 복사되었습니다.");
  };

  return (
    <div className="space-y-6 py-4">
      <Toaster position="top-center" />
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
        <div className="twitter-card">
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
                <Link href={`/create?template=${id}`}>
                  <Edit className="mr-2 h-4 w-4" />이 룩 수정하기
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="twitter-card">
          <div className="w-full">
            <div className="space-y-3">
              {data?.lookAvatarParts.map((item) => (
                <div key={item.slot}>
                  <div className="text-sm font-medium text-muted-foreground mb-2 flex items-center justify-between">
                    {SLOT_MAP[item.slot as SLOT].display}
                  </div>
                  <SelectedAvatarCard
                    key={item.avatarPart.id}
                    slot={SLOT_MAP[item.slot as SLOT]}
                    selectedItem={item}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
