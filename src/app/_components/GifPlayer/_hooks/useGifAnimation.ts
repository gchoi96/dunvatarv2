// import { ParsedFrame } from "gifuct-js";
import { useCallback, useEffect, useRef, useState } from "react";

// export default function useGifAnimation(frames: ParsedFrame[]) {
export default function useGifAnimation(frames: HTMLImageElement[]) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [frameIndex, setFrameIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const play = useCallback(() => {
    if (frames.length === 0) return;

    const loop = () => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
      // const delay = frames[0]?.delay ?? 100;
      const delay = 100;
      timerRef.current = setTimeout(loop, delay);
    };
    loop();
  }, [frames]);

  const stop = useCallback(() => {
    clearTimer();
  }, [clearTimer]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      stop();
      setFrameIndex(0);
    } else {
      play();
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying, play, stop]);

  const handleNextFrame = useCallback(() => {
    stop();
    setIsPlaying(false);
    if (frames.length > 0) {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }
  }, [frames.length, stop]);

  const handlePrevFrame = useCallback(() => {
    stop();
    setIsPlaying(false);
    if (frames.length > 0) {
      setFrameIndex((prev) => (prev - 1 + frames.length) % frames.length);
    }
  }, [frames.length, stop]);

  useEffect(() => {
    setFrameIndex(0);
    setIsPlaying(false);
    clearTimer();
  }, [frames, clearTimer]);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  return {
    isPlaying,
    frameIndex,
    togglePlay,
    handleNextFrame,
    handlePrevFrame,
  };
}
