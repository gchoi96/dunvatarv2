"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { createCanvasFromFrame } from "@/lib/utils";
import { AnimationControls } from "@/app/_components/AnimationControls";
import useContainerSize from "@/app/_components/GifPlayer/_hooks/useContainerSize";
// import useGifFrames from "@/app/_components/GifPlayer/_hooks/useGifFrames";
import useGifAnimation from "@/app/_components/GifPlayer/_hooks/useGifAnimation";
import { ANIMATION } from "@/lib/enum";
import LoadingSpinner from "@/app/_components/LoadingSpinner";
import useGifFrames from "./_hooks/useGifFrames";
// import useGifFrames from "./_hooks/useGifFrames";

interface GifPlayerProps {
  urls: string[];
  selectedAnimation: ANIMATION;
  handleAnimationChange: (animation: ANIMATION) => void;
  isPending?: boolean;
}

export default function GifPlayer({
  urls,
  selectedAnimation,
  handleAnimationChange,
  isPending = false,
}: GifPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const containerSize = useContainerSize(containerRef);
  const { frames, isLoading } = useGifFrames(urls);
  const {
    isPlaying,
    frameIndex,
    togglePlay,
    handleNextFrame,
    handlePrevFrame,
  } = useGifAnimation(frames);

  const canvasProps = useMemo(() => {
    if (containerSize.width === 0 || frames.length === 0) {
      return {
        canvasWidth: 0,
        canvasHeight: 0,
        gifWidth: 0,
        gifHeight: 0,
        dx: 0,
        dy: 0,
      };
    }

    const { width: canvasWidth, height: canvasHeight } = containerSize;
    const originalWidth = 200;
    const originalHeight = 230;
    const scale = canvasHeight / originalHeight;
    const gifHeight = canvasHeight;
    const gifWidth = scale * originalWidth;
    const dx = (canvasWidth - gifWidth) / 2;
    const dy = 0;

    return { canvasWidth, canvasHeight, gifWidth, gifHeight, dx, dy };
  }, [containerSize, frames]);

  const draw = useCallback(
    async (index: number) => {
      const canvas = canvasRef.current;
      if (!canvas || frames.length === 0 || !containerRef.current) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const frame = frames[index];
      if (!frame) return;
      const tempCanvas = await createCanvasFromFrame(frame);
      if (!tempCanvas) return;

      const { canvasWidth, canvasHeight, gifWidth, gifHeight, dx, dy } =
        canvasProps;

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(tempCanvas, dx, dy, gifWidth, gifHeight);
    },
    [frames, canvasProps]
  );

  useEffect(() => {
    if (isLoading || !frames.length) {
      return;
    }
    draw(frameIndex);
  }, [frameIndex, draw, isLoading, frames.length]);

  return (
    <div className="twitter-card space-y-6 h-fit relative">
      {isPending && (
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center z-50 bg-background/50">
          <LoadingSpinner />
        </div>
      )}
      <div className="relative overflow-hidden rounded-xl border bg-muted/30">
        <div
          className="flex aspect-[4/3] items-center justify-center"
          ref={containerRef}
        >
          <canvas
            ref={canvasRef}
            width={canvasProps.canvasWidth}
            height={canvasProps.canvasHeight}
          />
        </div>
        <span className="sr-only">아바타 미리보기</span>
      </div>
      <div className="rounded-xl border bg-card p-4">
        <AnimationControls
          isPlaying={isPlaying}
          togglePlay={togglePlay}
          handlePrevFrame={handlePrevFrame}
          handleNextFrame={handleNextFrame}
          selectedAnimation={selectedAnimation}
          handleAnimationChange={handleAnimationChange}
        />
      </div>
    </div>
  );
}
