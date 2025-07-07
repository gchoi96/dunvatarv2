import { getFramesFromGif } from "@/lib/utils";
import { ParsedFrame } from "gifuct-js";
import { useEffect, useState } from "react";

export default function useGifFrames(src: string) {
  const [frames, setFrames] = useState<ParsedFrame[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    const loadFrames = async () => {
      try {
        setIsLoading(true);
        const loadedFrames = await getFramesFromGif(src);
        if (!isCancelled) {
          setFrames(loadedFrames);
        }
      } catch (error) {
        console.error("Failed to load GIF frames:", error);
        if (!isCancelled) {
          setFrames([]);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    loadFrames();

    return () => {
      isCancelled = true;
    };
  }, [src]);

  return { frames, isLoading };
}
