"use client";

import { Play, SkipBack, SkipForward, Square } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";
import { Button } from "@/app/_components/ui/button";
import { ANIMATION } from "@/lib/enum";
import { ANIMATION_MAP } from "@/lib/constants";

interface AnimationControlsProps {
  className?: string;
}

interface AnimationControlsProps {
  className?: string;
  isPlaying: boolean;
  togglePlay: () => void;
  handlePrevFrame: () => void;
  handleNextFrame: () => void;
  selectedAnimation: ANIMATION;
  handleAnimationChange: (animation: ANIMATION) => void;
}

export function AnimationControls({
  className,
  isPlaying,
  togglePlay,
  handlePrevFrame,
  handleNextFrame,
  selectedAnimation,
  handleAnimationChange,
}: AnimationControlsProps) {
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
            {Object.values(ANIMATION).map((animation) => (
              <SelectItem key={animation} value={animation}>
                {ANIMATION_MAP[animation].display}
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
          onClick={handlePrevFrame}
        >
          <SkipBack className="h-4 w-4" />
          <span className="sr-only">이전 모션</span>
        </Button>
        <Button
          variant="default"
          size="icon"
          className="rounded-full"
          onClick={togglePlay}
        >
          {isPlaying ? (
            <Square className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4" />
          )}
          <span className="sr-only">{isPlaying ? "일시정지" : "재생"}</span>
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-transparent"
          onClick={handleNextFrame}
        >
          <SkipForward className="h-4 w-4" />
          <span className="sr-only">다음 모션</span>
        </Button>
      </div>
    </div>
  );
}
