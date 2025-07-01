"use client";

import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Button } from "./ui/button";

interface AnimationControlsProps {
  className?: string;
}

// 더미 애니메이션 데이터
const animations = [
  { id: "idle", name: "대기" },
  { id: "walk", name: "걷기" },
  { id: "run", name: "달리기" },
  { id: "attack1", name: "공격 1" },
  { id: "attack2", name: "공격 2" },
  { id: "skill1", name: "스킬 1" },
  { id: "skill2", name: "스킬 2" },
  { id: "jump", name: "점프" },
  { id: "victory", name: "승리" },
  { id: "defeat", name: "패배" },
];

export function AnimationControls({ className }: AnimationControlsProps) {
  const [selectedAnimation, setSelectedAnimation] = useState("idle");
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handlePrevious = () => {
    const currentIndex = animations.findIndex(
      (anim) => anim.id === selectedAnimation
    );
    const previousIndex =
      currentIndex > 0 ? currentIndex - 1 : animations.length - 1;
    setSelectedAnimation(animations[previousIndex].id);
  };

  const handleNext = () => {
    const currentIndex = animations.findIndex(
      (anim) => anim.id === selectedAnimation
    );
    const nextIndex =
      currentIndex < animations.length - 1 ? currentIndex + 1 : 0;
    setSelectedAnimation(animations[nextIndex].id);
  };

  const handleReset = () => {
    setIsPlaying(false);
  };

  const handleAnimationChange = (animationId: string) => {
    setSelectedAnimation(animationId);
    setIsPlaying(false);
  };

  return (
    <div
      className={`flex flex-col gap-2 sm:flex-row justify-between  ${className}`}
    >
      <div className="flex items-center justify-center gap-4">
        <span className="text-sm font-medium text-muted-foreground">모션:</span>
        <Select value={selectedAnimation} onValueChange={handleAnimationChange}>
          <SelectTrigger className="w-[140px] rounded-full bg-transparent">
            <SelectValue placeholder="모션 선택" />
          </SelectTrigger>
          <SelectContent>
            {animations.map((animation) => (
              <SelectItem key={animation.id} value={animation.id}>
                {animation.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-transparent"
          onClick={handlePrevious}
        >
          <SkipBack className="h-4 w-4" />
          <span className="sr-only">이전 모션</span>
        </Button>
        <Button
          variant="default"
          size="icon"
          className="rounded-full"
          onClick={handlePlayPause}
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4" />
          )}
          <span className="sr-only">{isPlaying ? "일시정지" : "재생"}</span>
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-transparent"
          onClick={handleNext}
        >
          <SkipForward className="h-4 w-4" />
          <span className="sr-only">다음 모션</span>
        </Button>
      </div>
    </div>
  );
}
