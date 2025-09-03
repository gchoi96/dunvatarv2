import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { formatDate } from "@/lib/utils";
import useIsHovered from "@/hooks/useIsHovered";
import { LookSummary } from "@/types/LookSummary";

export default function LookCard({ data }: { data: LookSummary }) {
  const { isHovered, handleMouseEnter, handleMouseLeave } = useIsHovered();

  return (
    <div key={data.id} className="space-y-6">
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm hover:shadow-md transition-shadow group">
        <Link href={`/detail/${data.id}`} className="block">
          <div
            className="aspect-[3/4] relative overflow-hidden"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Image
              src={
                isHovered
                  ? `${process.env.NEXT_PUBLIC_ANIMATION_URL}/${data.id}.gif`
                  : `${process.env.NEXT_PUBLIC_THUMBNAIL_URL}/${data.id}.png`
              }
              alt={`${data.id} thumbnail`}
              fill
              sizes="(max-width: 768px) 100%, (max-width: 1200px) 100%, 100%"
              className="object-cover transition-transform hover:scale-105 "
            />
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold line-clamp-1">{data.title}</h2>
              <div className="flex items-center gap-1">
                <Heart className="h-4 w-4 fill-primary text-primary" />
                <span className="text-sm">{data.likeCount}</span>
              </div>
            </div>
            <div className="mt-1 flex items-center text-xs text-muted-foreground">
              <span>{formatDate(data.createdAt)}</span>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
