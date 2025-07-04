"use client";
import { AnimationControls } from "@/app/_components/animation-control";
import Image from "next/image";

export default function LookPreview() {
  return (
    <div className="twitter-card space-y-6">
      <div className="relative overflow-hidden rounded-xl border bg-muted/30">
        <div className="flex aspect-[4/3] items-center justify-center">
          <Image
            src="https://storage.googleapis.com/dfscouter-avatar/thumbnail/02129c1b-f91e-4faf-9924-ee02459cc7e3.png"
            alt="아바타 미리보기"
            fill
            className="object-contain"
          />
          <span className="sr-only">아바타 미리보기</span>
        </div>
      </div>

      {/* 애니메이션 컨트롤 */}
      <div className="rounded-xl border bg-card p-4">
        <AnimationControls />
      </div>
    </div>
  );
}
