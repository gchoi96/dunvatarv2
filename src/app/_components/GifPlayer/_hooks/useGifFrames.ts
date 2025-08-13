import { useEffect, useState } from "react";

export default function useGifFrames(urls: string[]) {
  const [frames, setFrames] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadFrames = async () => {
      try {
        setIsLoading(true);
        const frames = await Promise.all(
          urls.map(
            (url) =>
              new Promise<HTMLImageElement>((resolve) => {
                const frame = new Image();
                frame.onload = () => resolve(frame);
                frame.src = url;
              })
          )
        );

        setFrames(frames);
      } catch {
        setFrames([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadFrames();
  }, [urls]);

  return { frames, isLoading };
}
