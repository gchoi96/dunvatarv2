import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Share2,
  Download,
  Copy,
  ChevronLeft,
  ChevronRight,
  Edit,
} from "lucide-react";
import { AnimationControls } from "@/app/_components/animation-control";
import { Look } from "@/types/api";
import AvatarPartCard from "@/app/_components/avatar-part-card";
import { Button } from "@/app/_components/ui/button";

const avatarDetail: Look = {
  job: "b9cb48777665de22c006fabaf9a560b3",
  id: "3d30db17-7ad4-4b17-bccf-2b33a5cc10b6",
  title: "아처 #1",
  likeCount: 128,
  viewCount: 1024,
  createdAt: "2023-05-15",

  lookAvatarParts: [
    {
      slot: "HEADGEAR",
      dyeColor: null,
      avatarPart: {
        id: "0a117803bd2cbcbb61de915a78b71cc8",
        name: "화이트 저지먼트 볼티",
        job: "b9cb48777665de22c006fabaf9a560b3",
        slot: "HEADGEAR",
        recentPrice: null,
        lowestPrice: null,
        averagePrice: null,
        createdAt: "2023-05-15",
        updatedAt: "2023-05-15",
      },
    },
    {
      slot: "HAIR",
      dyeColor: 3,
      avatarPart: {
        id: "0a117803bd2cbcbb61de915a78b71cc8",
        name: "화이트 저지먼트 볼티",
        job: "b9cb48777665de22c006fabaf9a560b3",
        slot: "HEADGEAR",
        recentPrice: null,
        lowestPrice: null,
        averagePrice: null,
        createdAt: "2023-05-15",
        updatedAt: "2023-05-15",
      },
    },
    {
      slot: "COAT",
      dyeColor: null,
      avatarPart: {
        id: "0a117803bd2cbcbb61de915a78b71cc8",
        name: "화이트 저지먼트 볼티",
        job: "b9cb48777665de22c006fabaf9a560b3",
        slot: "HEADGEAR",
        recentPrice: null,
        lowestPrice: null,
        averagePrice: null,
        createdAt: "2023-05-15",
        updatedAt: "2023-05-15",
      },
    },
  ],
};

export default async function DetailPage({
  params,
}: {
  params: { id: string };
}) {
  console.log(await params);
  return (
    <div className="space-y-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild className="rounded-full">
            <Link href="/list">
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">뒤로 가기</span>
            </Link>
          </Button>
          <h1 className="text-xl font-bold md:text-2xl">룩 상세</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">이전 룩</span>
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <ChevronRight className="h-5 w-5" />
            <span className="sr-only">다음 룩</span>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        <div className="twitter-card">
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-bold">{avatarDetail.title}</h2>
              <div className="mt-1 text-sm text-muted-foreground">
                {avatarDetail.createdAt} • 조회 {avatarDetail.viewCount}회
              </div>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
              <Image
                src={`https://storage.googleapis.com/dfscouter-avatar/thumbnail/${avatarDetail.id}.png`}
                alt={avatarDetail.title}
                width={200}
                height={230}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="rounded-xl border bg-muted/10 p-4">
              <AnimationControls />
            </div>
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-6">
                <button className="flex items-center gap-1 text-muted-foreground hover:text-primary">
                  <Heart className="h-5 w-5" />
                  <span>{avatarDetail.likeCount}</span>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Share2 className="h-5 w-5" />
                  <span className="sr-only">공유하기</span>
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Download className="h-5 w-5" />
                  <span className="sr-only">다운로드</span>
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Copy className="h-5 w-5" />
                  <span className="sr-only">복사하기</span>
                </Button>
              </div>
            </div>

            <div className="flex justify-between">
              <Button
                variant="outline"
                asChild
                className="twitter-button bg-transparent"
              >
                <Link href="/list">목록으로</Link>
              </Button>
              <Button asChild className="twitter-button">
                <Link href={`/create?template=${avatarDetail.id}`}>
                  <Edit className="mr-2 h-4 w-4" />이 룩 수정하기
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="twitter-card">
          <div className="w-full">
            <div className="space-y-3">
              {avatarDetail.lookAvatarParts.map((item) => (
                <AvatarPartCard key={item.avatarPart.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
