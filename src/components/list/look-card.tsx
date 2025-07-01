"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart, Share2 } from "lucide-react";
import { LookSummary } from "@/types/api";

export default function LookCard({ data }: { data: LookSummary }) {
  const handleLike = (id: string) => {
    console.log(id);
  };

  return (
    <div key={data.id} className="space-y-6">
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm hover:shadow-md transition-shadow group">
        <Link href={`/detail/${data.id}`} className="block">
          <div className="aspect-[3/4] relative overflow-hidden">
            <Image
              src={`https://storage.googleapis.com/dfscouter-avatar/thumbnail/${data.id}.png`}
              alt={`${data.id} thumbnail`}
              fill
              className="object-cover transition-transform hover:scale-105 group-hover:hidden"
            />
            <Image
              src={`https://storage.googleapis.com/dfscouter-avatar/thumbnail/animation/2a41feb8-565f-4425-8102-d83c843c5c2a.gif`}
              alt={`${data.id} animation`}
              fill
              className="object-cover transition-transform hover:scale-105 hidden group-hover:block"
              priority
            />
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold line-clamp-1">{data.title}</h2>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={() => handleLike(data.id)}
              >
                <Heart
                  className={`h-4 w-4 ${data.liked ? "fill-primary text-primary" : ""}`}
                />
                <span className="sr-only">좋아요</span>
              </Button>
            </div>
            <div className="mt-1 flex items-center text-xs text-muted-foreground">
              <span>{data.createdAt}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <Heart className="h-3 w-3" />
                <span>{data.likeCount}</span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 rounded-full"
                >
                  <Share2 className="h-3 w-3" />
                  <span className="sr-only">공유하기</span>
                </Button>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
